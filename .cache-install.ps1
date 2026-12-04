$ErrorActionPreference = 'Stop'

$cache = 'C:\Users\user\AppData\Local\npm-cache\_cacache'
$contentRoot = Join-Path $cache 'content-v2\sha512'
$indexRoot = Join-Path $cache 'index-v5'
$nodeModules = Join-Path (Get-Location) 'node_modules'
$cacheEntries = @{}
$manifestCache = @{}
$installed = @{}
$missing = [System.Collections.Generic.List[string]]::new()

function Get-VersionParts([string]$Version) {
  $match = [regex]::Match($Version, '^(\d+)\.(\d+)\.(\d+)')
  if (-not $match.Success) { return @(0, 0, 0) }
  return @([int]$match.Groups[1].Value, [int]$match.Groups[2].Value, [int]$match.Groups[3].Value)
}

function Compare-Version([string]$Left, [string]$Right) {
  $a = Get-VersionParts $Left; $b = Get-VersionParts $Right
  for ($i = 0; $i -lt 3; $i++) { if ($a[$i] -ne $b[$i]) { return $a[$i].CompareTo($b[$i]) } }
  return [string]::Compare($Left, $Right, [System.StringComparison]::Ordinal)
}

function Test-Version([string]$Version, [string]$Range) {
  if ([string]::IsNullOrWhiteSpace($Range) -or $Range -eq '*' -or $Range -eq 'latest') { return $true }
  if ($Range.Contains('||')) { return (($Range -split '\|\|') | Where-Object { Test-Version $Version $_.Trim() }).Count -gt 0 }
  if ($Range.StartsWith('workspace:')) { $Range = $Range.Substring(10) }
  if ($Range.StartsWith('npm:')) { $Range = $Range.Substring($Range.LastIndexOf('@') + 1) }
  if ($Range -eq '*' -or $Range -eq '') { return $true }
  $current = Get-VersionParts $Version
  if ($Range.StartsWith('^')) {
    $base = Get-VersionParts $Range.Substring(1)
    if ($base[0] -eq 0) { return $current[0] -eq 0 -and $current[1] -eq $base[1] -and $current[2] -ge $base[2] }
    return $current[0] -eq $base[0] -and (Compare-Version $Version ($base -join '.')) -ge 0
  }
  if ($Range.StartsWith('~')) { $base = Get-VersionParts $Range.Substring(1); return $current[0] -eq $base[0] -and $current[1] -eq $base[1] -and $current[2] -ge $base[2] }
  if ($Range -match '\s') {
    foreach ($part in ($Range -split '\s+' | Where-Object { $_ })) { if (-not (Test-Version $Version $part)) { return $false } }
    return $true
  }
  if ($Range.StartsWith('>=')) { return (Compare-Version $Version $Range.Substring(2)) -ge 0 }
  if ($Range.StartsWith('>')) { return (Compare-Version $Version $Range.Substring(1)) -gt 0 }
  if ($Range.StartsWith('<=')) { return (Compare-Version $Version $Range.Substring(2)) -le 0 }
  if ($Range.StartsWith('<')) { return (Compare-Version $Version $Range.Substring(1)) -lt 0 }
  if ($Range.EndsWith('.x') -or $Range.EndsWith('.*')) {
    $wanted = $Range.Substring(0, $Range.Length - 2).Split('.')
    for ($i = 0; $i -lt $wanted.Length; $i++) { if ($current[$i] -ne [int]$wanted[$i]) { return $false } }
    return $true
  }
  return $Version -eq $Range -or $Version.StartsWith("$Range.")
}

function Get-Manifest([string]$Archive) {
  if ($manifestCache.ContainsKey($Archive)) { return $manifestCache[$Archive] }
  $json = & tar -xOf $Archive 'package/package.json' 2>$null | Out-String
  if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($json)) { throw "Cannot read package manifest from cached archive." }
  $manifest = $json | ConvertFrom-Json
  $null = $manifestCache[$Archive] = $manifest
  return $manifest
}

function Get-Target([string]$Modules, [string]$Name) {
  return Join-Path $Modules ($Name -replace '/', '\\')
}

function Select-Archive([string]$Name, [string]$Range) {
  if ($Name -eq 'next') { Write-Warning "next cache lookup: [$Name] / keys contain: $($cacheEntries.Keys -contains 'next')" }
  if (-not $cacheEntries.ContainsKey($Name)) { return $null }
  $options = foreach ($option in $cacheEntries[$Name]) {
    try { [PSCustomObject]@{ Archive = $option.Archive; Time = $option.Time; Manifest = Get-Manifest $option.Archive } } catch { if ($Name -eq 'next') { Write-Warning "next manifest read failed: $($_.Exception.Message)" } }
  }
  if ($Name -eq 'next') { Write-Warning "next option count: $(@($options).Count)" }
  $matching = @($options | Where-Object { Test-Version $_.Manifest.version $Range })
  $pool = if ($matching.Count) { $matching } else { @($options) }
  return $pool | Sort-Object @{ Expression = { Get-VersionParts $_.Manifest.version | ForEach-Object { $_.ToString('D8') } -join '.' }; Descending = $true }, @{ Expression = 'Time'; Descending = $true } | Select-Object -First 1
}

function Install-Package([string]$Name, [string]$Range, [string]$Modules, [bool]$Optional = $false) {
  $target = Get-Target $Modules $Name
  if (Test-Path -LiteralPath (Join-Path $target 'package.json')) { return }
  $choice = Select-Archive $Name $Range
  if ($null -eq $choice) { if (-not $Optional) { $missing.Add("$Name@$Range") }; return }
  New-Item -ItemType Directory -Path $target -Force | Out-Null
  & tar -xf $choice.Archive -C $target --strip-components=1 2>$null
  if ($LASTEXITCODE -ne 0) { throw "Could not extract $Name." }
  $dependencies = @{}
  if ($null -ne $choice.Manifest.dependencies) { $choice.Manifest.dependencies.psobject.Properties | ForEach-Object { $dependencies[$_.Name] = [PSCustomObject]@{ Range = [string]$_.Value; Optional = $false } } }
  if ($null -ne $choice.Manifest.optionalDependencies) { $choice.Manifest.optionalDependencies.psobject.Properties | ForEach-Object { $dependencies[$_.Name] = [PSCustomObject]@{ Range = [string]$_.Value; Optional = $true } } }
  foreach ($dependency in $dependencies.GetEnumerator()) {
    if (($dependency.Key -like '@next/swc-*' -or $dependency.Key -like '@tailwindcss/oxide-*') -and $dependency.Key -notlike '*win32-x64-msvc') { continue }
    Install-Package $dependency.Key $dependency.Value.Range (Join-Path $target 'node_modules') $dependency.Value.Optional
  }
}

foreach ($indexFile in (Get-ChildItem -LiteralPath $indexRoot -File -Recurse)) {
  foreach ($line in (Get-Content -LiteralPath $indexFile.FullName)) {
    $tab = $line.IndexOf("`t")
    if ($tab -ge 0) {
      try {
        $record = $line.Substring($tab + 1) | ConvertFrom-Json
        $url = [string]$record.key -replace '^make-fetch-happen:request-cache:', ''
        $match = [regex]::Match($url, '^https://registry\.npmjs\.org/(.+)/-/[^/]+\.tgz$')
        if ($match.Success -and ([string]$record.integrity).StartsWith('sha512-')) {
          $name = [uri]::UnescapeDataString($match.Groups[1].Value)
          $hex = [BitConverter]::ToString([Convert]::FromBase64String(([string]$record.integrity).Substring(7))).Replace('-', '').ToLowerInvariant()
          $archive = Join-Path $contentRoot (Join-Path $hex.Substring(0, 2) (Join-Path $hex.Substring(2, 2) $hex.Substring(4)))
          if (Test-Path -LiteralPath $archive) {
            if (-not $cacheEntries.ContainsKey($name)) { $cacheEntries[$name] = [System.Collections.Generic.List[object]]::new() }
            if (-not ($cacheEntries[$name] | Where-Object { $_.Archive -eq $archive })) { $cacheEntries[$name].Add([PSCustomObject]@{ Archive = $archive; Time = [int64]$record.time }) }
          }
        }
      } catch { }
    }
  }
}

if (Test-Path -LiteralPath $nodeModules) {
  $resolvedTarget = (Resolve-Path -LiteralPath $nodeModules).Path
  $resolvedRoot = (Resolve-Path -LiteralPath (Get-Location)).Path
  if (-not $resolvedTarget.StartsWith($resolvedRoot, [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Refusing to replace dependencies outside this workspace.' }
  Remove-Item -LiteralPath $resolvedTarget -Recurse -Force
}

$rootPackages = [ordered]@{
  'next' = '16.2.4'; 'react' = '19.2.3'; 'react-dom' = '19.2.3'; '@tailwindcss/postcss' = '4.2.2';
  '@types/node' = '22.19.17'; '@types/react' = '19.2.14'; '@types/react-dom' = '19.2.3';
  'eslint' = '9.39.4'; 'eslint-config-next' = '16.2.4'; 'tailwindcss' = '4.2.2'; 'typescript' = '5.9.3';
}

Write-Warning "cached next before install: $(@($cacheEntries['next']).Count); named keys: $($cacheEntries.Keys | Where-Object { $_ -like '*next*' } | ForEach-Object { '[' + $_ + ']' })"
foreach ($package in $rootPackages.GetEnumerator()) { Install-Package $package.Key $package.Value $nodeModules }
if ($missing.Count) { Write-Warning "Missing cached packages: $($missing -join ', ')" } else { Write-Output 'Local dependency tree assembled from the available npm cache.' }
