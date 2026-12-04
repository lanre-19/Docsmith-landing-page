"use client";

import { useState } from "react";
import { Close, Menu } from "@/components/icons";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#human-review", label: "Human review" },
  { href: "#integrations", label: "Integrations" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => setIsOpen(false);

  return (
    <header className="relative z-30 border-b border-[#e7e7e4] bg-white/95 backdrop-blur-sm">
      <div className="site-container flex h-[4.5rem] items-center justify-between">
        <a href="#top" className="text-[1.1rem] font-[700] tracking-[-0.055em]" onClick={close}>
          Docsmith
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {links.map((link) => <a key={link.href} href={link.href} className="text-[0.84rem] font-medium text-[#656565] transition-colors hover:text-[#212121]">{link.label}</a>)}
          <a href="#early-access" className="rounded-md bg-[#212121] px-3.5 py-2 text-[0.78rem] font-semibold text-white transition-colors hover:bg-[#3a3a3a]">Apply for early access</a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-md text-[#212121] md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <Close className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-navigation" className="absolute inset-x-0 top-full border-y border-[#e7e7e4] bg-white px-4 py-4 shadow-[0_14px_30px_rgba(0,0,0,0.06)] md:hidden" aria-label="Mobile navigation">
          <div className="site-container flex flex-col items-stretch gap-1">
            {links.map((link) => <a key={link.href} href={link.href} onClick={close} className="rounded-md px-3 py-3 text-sm font-medium text-[#454545] hover:bg-[#fbfbfa]">{link.label}</a>)}
            <a href="#early-access" onClick={close} className="mt-2 rounded-md bg-[#212121] px-3 py-3 text-center text-sm font-semibold text-white">Apply for early access</a>
          </div>
        </nav>
      )}
    </header>
  );
}
