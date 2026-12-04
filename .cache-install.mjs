import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";

const cache = "C:/Users/user/AppData/Local/npm-cache/_cacache";
const indexRoot = join(cache, "index-v5");
const contentRoot = join(cache, "content-v2", "sha512");
const appRoot = process.cwd();
const entriesByName = new Map();
const manifestCache = new Map();

function walk(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const location = join(dir, item.name);
    if (item.isDirectory()) walk(location);
    else {
      for (const line of readFileSync(location, "utf8").split("\n")) {
        const tab = line.indexOf("\t");
        if (tab < 0) continue;
        try {
          const record = JSON.parse(line.slice(tab + 1));
          const url = record.key?.replace("make-fetch-happen:request-cache:", "");
          const found = url?.match(/^https:\/\/registry\.npmjs\.org\/(.+)\/-\/[^/]+\.tgz$/);
          if (!found || !record.integrity?.startsWith("sha512-")) continue;
          const name = decodeURIComponent(found[1]);
          const digest = Buffer.from(record.integrity.slice(7), "base64").toString("hex");
          const archive = join(contentRoot, digest.slice(0, 2), digest.slice(2, 4), digest.slice(4));
          if (!existsSync(archive)) continue;
          const list = entriesByName.get(name) ?? [];
          if (!list.some((entry) => entry.archive === archive)) list.push({ archive, time: record.time ?? 0 });
          entriesByName.set(name, list);
        } catch { /* cache entries are append-only; ignore malformed historical rows */ }
      }
    }
  }
}

function manifest(entry) {
  if (!manifestCache.has(entry.archive)) {
    const json = execFileSync("tar", ["-xOf", entry.archive, "package/package.json"], { encoding: "utf8", maxBuffer: 1024 * 1024 });
    manifestCache.set(entry.archive, JSON.parse(json));
  }
  return manifestCache.get(entry.archive);
}

function parts(version) {
  const match = String(version).match(/^(\d+)\.(\d+)\.(\d+)/);
  return match ? match.slice(1).map(Number) : [0, 0, 0];
}

function compare(a, b) {
  const one = parts(a); const two = parts(b);
  for (let index = 0; index < 3; index += 1) if (one[index] !== two[index]) return one[index] - two[index];
  return String(a).localeCompare(String(b));
}

function satisfies(version, range = "*") {
  if (!range || range === "*" || range === "latest") return true;
  if (range.includes("||")) return range.split("||").some((part) => satisfies(version, part.trim()));
  if (range.startsWith("npm:")) range = range.slice(range.lastIndexOf("@") + 1);
  if (range.startsWith("workspace:")) range = range.slice(10);
  if (range === "*" || range === "") return true;
  const current = parts(version);
  const test = (bound) => compare(version, bound);
  if (range.startsWith("^")) {
    const base = parts(range.slice(1));
    if (current[0] !== base[0]) return current[0] === 0 && base[0] === 0 && current[1] === base[1] && current[2] >= base[2];
    return test(base.join(".")) >= 0;
  }
  if (range.startsWith("~")) { const base = parts(range.slice(1)); return current[0] === base[0] && current[1] === base[1] && current[2] >= base[2]; }
  if (range.includes(" ")) {
    return range.split(/\s+/).filter(Boolean).every((token) => satisfies(version, token));
  }
  if (range.startsWith(">=")) return test(range.slice(2)) >= 0;
  if (range.startsWith(">")) return test(range.slice(1)) > 0;
  if (range.startsWith("<=")) return test(range.slice(2)) <= 0;
  if (range.startsWith("<")) return test(range.slice(1)) < 0;
  if (range.endsWith(".x") || range.endsWith(".*")) {
    const wanted = range.slice(0, -2).split(".").map(Number);
    return wanted.every((part, index) => current[index] === part);
  }
  return version === range || version.startsWith(`${range}.`);
}

function targetPath(nodeModules, name) {
  return name.startsWith("@") ? join(nodeModules, ...name.split("/")) : join(nodeModules, name);
}

function select(name, range) {
  const options = entriesByName.get(name) ?? [];
  const candidates = [];
  for (const option of options) {
    try { candidates.push({ ...option, pkg: manifest(option) }); } catch { /* invalid archive */ }
  }
  const matching = candidates.filter((item) => satisfies(item.pkg.version, range));
  const usable = matching.length ? matching : candidates;
  usable.sort((left, right) => compare(right.pkg.version, left.pkg.version) || right.time - left.time);
  return usable[0];
}

const missing = new Set();
function install(name, range, nodeModules, optional = false) {
  const destination = targetPath(nodeModules, name);
  if (existsSync(join(destination, "package.json"))) return;
  const choice = select(name, range);
  if (!choice) { if (!optional) missing.add(`${name}@${range}`); return; }
  mkdirSync(destination, { recursive: true });
  execFileSync("tar", ["-xf", choice.archive, "-C", destination, "--strip-components=1"], { stdio: "ignore" });
  const dependencies = { ...(choice.pkg.dependencies ?? {}), ...(choice.pkg.optionalDependencies ?? {}) };
  for (const [dependency, dependencyRange] of Object.entries(dependencies)) {
    install(dependency, dependencyRange, join(destination, "node_modules"), dependency in (choice.pkg.optionalDependencies ?? {}));
  }
}

walk(indexRoot);
console.log(`Cache archives found: ${entriesByName.size}; next: ${(entriesByName.get("next") ?? []).length}`);
rmSync(join(appRoot, "node_modules"), { recursive: true, force: true });
const rootDependencies = {
  next: "16.2.4", react: "19.2.3", "react-dom": "19.2.3", "@tailwindcss/postcss": "4.2.2",
  "@types/node": "22.19.17", "@types/react": "19.2.14", "@types/react-dom": "19.2.3",
  eslint: "9.39.4", "eslint-config-next": "16.2.4", tailwindcss: "4.2.2", typescript: "5.9.3",
};
for (const [name, range] of Object.entries(rootDependencies)) install(name, range, join(appRoot, "node_modules"));
if (missing.size) console.error(`Missing cached packages:\n${[...missing].join("\n")}`);
else console.log("Local cache dependency tree assembled.");
