
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Minus, Plus, Sparkles } from "lucide-react";
import { Inter, Instrument_Serif } from "next/font/google";

const sans = Inter({ subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const DOT_FIELD_MASK = [
  "radial-gradient(ellipse 42% 30% at 22% 14%, #000 0%, transparent 72%)",
  "radial-gradient(ellipse 30% 26% at 88% 34%, #000 0%, transparent 70%)",
  "radial-gradient(ellipse 34% 28% at 10% 52%, #000 0%, transparent 72%)",
  "radial-gradient(ellipse 40% 24% at 70% 70%, #000 0%, transparent 72%)",
  "radial-gradient(ellipse 36% 22% at 30% 92%, #000 0%, transparent 72%)",
  "radial-gradient(ellipse 24% 20% at 96% 92%, #000 0%, transparent 70%)",
].join(", ");

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export default function Home() {
  return (
    <main
      id="top"
      className={`${sans.className} relative isolate grid min-h-svh grid-cols-1 gap-5 bg-[#0d0d0d] p-5 text-white sm:gap-6 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:px-8`}
    >
      {/* Left column */}
      <div className="flex flex-col lg:col-start-1 lg:row-start-1 lg:min-h-[calc(100svh-3rem)] lg:pl-12 lg:pr-2">
        {/* Top bar */}
        <header className="flex items-center justify-between pt-3 lg:pt-5">
          <Link href="/">
            <Image
              src="/docsmith-horizontal-lockup-offwhite.png"
              alt="Docsmith"
              width={150}
              height={150}
            />
          </Link>
        </header>

        {/* Hero */}
        <section className="mt-14 pb-2 sm:mt-20 lg:my-auto lg:py-24">
          <h1
            className={`${serif.className} max-w-[12ch] text-[clamp(3.25rem,7vw,6.25rem)] font-normal leading-[0.95] tracking-[-0.03em] text-white sm:max-w-none`}
          >
            Docs that keep up with{" "}
            <em className="text-[#477CF0]">every decision.</em>
          </h1>

          <p className="mt-7 max-w-[30rem] text-[1.05rem] leading-[1.5] tracking-[-0.01em] text-[#8a8a8a] sm:text-[1.3rem]">
            Docsmith turns meeting decisions into proposed doc updates and
            engineering tasks. Your team reviews and approves.
          </p>

          <Link
            href="/early-access"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2457C5] px-5 py-3 text-[20px] font-medium tracking-[-0.02em] text-white transition-colors hover:bg-[#173F91] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#477CF0]"
          >
            Get early access
            <ArrowRight className="h-5 w-5" />
          </Link>
        </section>
      </div>

      {/* Right column: halftone panel */}
      <aside className="relative min-h-[22rem] overflow-hidden rounded-[1.25rem] bg-[#0d0d0d] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:min-h-0">
        {/* Faint base dots */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #477CF0 1.1px, transparent 1.6px)",
            backgroundSize: "9px 9px",
          }}
        />

        {/* Bright dot field, density drifts slowly */}
        <div
          aria-hidden="true"
          className="docsmith-dots absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #2457C5 1.45px, transparent 1.95px)",
            backgroundSize: "9px 9px",
            maskImage: DOT_FIELD_MASK,
            WebkitMaskImage: DOT_FIELD_MASK,
            maskSize: "170% 170%",
            WebkitMaskSize: "170% 170%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />

        {/* Vignette: dots fade out toward the panel edges */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 68% at 50% 50%, transparent 25%, #0d0d0d 100%)",
          }}
        />

        {/* Glow behind the illustration */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(36,87,197,0.22), transparent 70%)",
          }}
        />

        {/* Illustration: meeting decision -> doc update + engineering task */}
        <div className="absolute inset-0 grid place-items-center px-3 sm:px-6">
          <svg
            viewBox="0 0 560 420"
            role="img"
            aria-label="A meeting decision, Ship SSO in Q2, becomes a proposed doc update and an engineering task for your team to review."
            className="h-auto w-full max-w-[38rem] drop-shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
          >
            <defs>
              <linearGradient id="ds-card" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1c1c1c" />
                <stop offset="1" stopColor="#121212" />
              </linearGradient>

              <linearGradient id="ds-badge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#477CF0" />
                <stop offset="1" stopColor="#173F91" />
              </linearGradient>

              {/* Avatar clipping paths */}
              <clipPath id="avatar-1-clip">
                <circle cx="38" cy="273" r="10" />
              </clipPath>
              <clipPath id="avatar-2-clip">
                <circle cx="56" cy="273" r="10" />
              </clipPath>
              <clipPath id="avatar-3-clip">
                <circle cx="74" cy="273" r="10" />
              </clipPath>

              {/* Approval badge, centered on 0,0 */}
              <g id="ds-check">
                <circle r="20" fill="url(#ds-badge)" stroke="#0d0d0d" strokeWidth="4" />
                <Check x={-10} y={-10} width={20} height={20} color="#fff" strokeWidth={3.5} />
              </g>
            </defs>

            {/* 1. Meeting decision */}
            <rect
              x="10"
              y="147"
              width="190"
              height="150"
              rx="20"
              fill="url(#ds-card)"
              stroke="rgba(255,255,255,0.09)"
            />
            <rect
              x="28"
              y="165"
              width="80"
              height="26"
              rx="13"
              fill="rgba(71,124,240,0.16)"
              stroke="rgba(71,124,240,0.45)"
            />
            <text x="68" y="182.5" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#A9C1FF">
              Decision
            </text>
            <text x="28" y="224" fontSize="21" fontWeight="600" fill="#f4f4f4" letterSpacing="-0.4">
              Ship SSO in Q2
            </text>
            <text x="28" y="247" fontSize="13.5" fill="#8a8a8a">
              Product sync &middot; Tue
            </text>

            <image
              href="/avatars/avatar-1.jpg"
              x="27"
              y="262"
              width="22"
              height="22"
              clipPath="url(#avatar-1-clip)"
            />
            <image
              href="/avatars/avatar-2.jpg"
              x="45"
              y="262"
              width="22"
              height="22"
              clipPath="url(#avatar-2-clip)"
            />
            <image
              href="/avatars/avatar-3.jpg"
              x="63"
              y="262"
              width="22"
              height="22"
              clipPath="url(#avatar-3-clip)"
            />

            <circle cx="38" cy="273" r="10" fill="none" stroke="#161616" strokeWidth="2" />
            <circle cx="56" cy="273" r="10" fill="none" stroke="#161616" strokeWidth="2" />
            <circle cx="74" cy="273" r="10" fill="none" stroke="#161616" strokeWidth="2" />

            {/* Flow: decision -> Docsmith -> doc + task */}
            <g
              className="docsmith-flow"
              fill="none"
              stroke="#2457C5"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="2 7"
            >
              <path d="M202 222 H219" />
              <path d="M238 205 C238 150 258 122 286 122" />
              <path d="M238 239 C238 290 258 323 286 323" />
            </g>
            <path d="M279 116 L291 122 L279 128 Z" fill="#2457C5" />
            <path d="M279 317 L291 323 L279 329 Z" fill="#2457C5" />

            <circle cx="238" cy="222" r="18" fill="url(#ds-badge)" stroke="#0d0d0d" strokeWidth="4" />
            <Sparkles x={227} y={211} width={22} height={22} color="#fff" strokeWidth={2.2} />

            {/* 2. Proposed doc update (diff) */}
            <rect
              x="300"
              y="24"
              width="250"
              height="196"
              rx="20"
              fill="url(#ds-card)"
              stroke="rgba(255,255,255,0.09)"
            />
            <rect
              x="318"
              y="42"
              width="92"
              height="26"
              rx="13"
              fill="rgba(71,124,240,0.16)"
              stroke="rgba(71,124,240,0.45)"
            />
            <text x="364" y="59.5" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#A9C1FF">
              Doc update
            </text>
            <text x="532" y="59.5" textAnchor="end" fontSize="13" fill="#7a7a7a" fontFamily={MONO}>
              api-auth.md
            </text>
            <line x1="318" y1="82" x2="532" y2="82" stroke="rgba(255,255,255,0.07)" />
            <text x="320" y="106" fontSize="13.5" fill="#8a8a8a" fontFamily={MONO}>
              ## Authentication
            </text>
            <rect x="308" y="116" width="234" height="30" rx="8" fill="rgba(217,108,108,0.14)" />
            <Minus x={318} y={124} width={14} height={14} color="#e59a9a" strokeWidth={3} />
            <text x="342" y="136" fontSize="14" fill="#e59a9a" fontFamily={MONO}>
              SSO: not supported
            </text>
            <rect x="308" y="150" width="234" height="30" rx="8" fill="rgba(71,124,240,0.20)" />
            <Plus x={318} y={158} width={14} height={14} color="#A9C1FF" strokeWidth={3} />
            <text x="342" y="170" fontSize="14" fill="#A9C1FF" fontFamily={MONO}>
              SSO: SAML, available Q2
            </text>
            <text x="320" y="204" fontSize="12.5" fill="#6f6f6f">
              Proposed by Docsmith
            </text>
            <use href="#ds-check" x="534" y="216" />

            {/* 3. Engineering task */}
            <rect
              x="300"
              y="248"
              width="250"
              height="150"
              rx="20"
              fill="url(#ds-card)"
              stroke="rgba(255,255,255,0.09)"
            />
            <rect
              x="318"
              y="266"
              width="82"
              height="26"
              rx="13"
              fill="rgba(71,124,240,0.16)"
              stroke="rgba(71,124,240,0.45)"
            />
            <text x="359" y="283.5" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#A9C1FF">
              Eng task
            </text>
            <text x="532" y="283.5" textAnchor="end" fontSize="13" fill="#7a7a7a" fontFamily={MONO}>
              ENG-214
            </text>
            <line x1="318" y1="306" x2="532" y2="306" stroke="rgba(255,255,255,0.07)" />
            <text x="318" y="338" fontSize="19" fontWeight="600" fill="#f4f4f4" letterSpacing="-0.3">
              Add SAML login
            </text>
            <rect
              x="318"
              y="354"
              width="18"
              height="18"
              rx="5"
              fill="none"
              stroke="#2457C5"
              strokeWidth="2.5"
            />
            <text x="346" y="368" fontSize="13.5" fill="#8a8a8a">
              Backend &middot; Due Q2
            </text>
            <circle cx="516" cy="363" r="12" fill="url(#ds-badge)" />
            <use href="#ds-check" x="534" y="394" />
          </svg>
        </div>
      </aside>

      {/* Footer */}
      <footer className="pb-2 pt-1 text-[1.05rem] tracking-[-0.02em] text-[#6f6f6f] lg:col-start-1 lg:row-start-1 lg:mt-0 lg:self-end lg:pb-4 lg:pl-12">
        &copy;2026 Docsmith. All rights reserved.
      </footer>

      <style>{`
        @keyframes docsmith-drift {
          from { mask-position: 0% 0%; -webkit-mask-position: 0% 0%; }
          to { mask-position: 100% 100%; -webkit-mask-position: 100% 100%; }
        }
        @keyframes docsmith-flow {
          to { stroke-dashoffset: -18; }
        }
        .docsmith-dots { animation: docsmith-drift 24s ease-in-out infinite alternate; }
        .docsmith-flow path { animation: docsmith-flow 1.4s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .docsmith-dots, .docsmith-flow path { animation: none; }
        }
      `}</style>
    </main>
  );
}
