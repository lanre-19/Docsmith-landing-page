"use client";

import { useEffect } from "react";

type TallyEmbedProps = { formId?: string };

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const TALLY_SRC = "https://tally.so/widgets/embed.js";

export function TallyEmbed({ formId }: TallyEmbedProps) {
  useEffect(() => {
    if (!formId) return;

    // Script already on the page: just (re)load the embeds.
    if (window.Tally) {
      window.Tally.loadEmbeds();
      return;
    }

    const existing = document.querySelector(`script[src="${TALLY_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", () => window.Tally?.loadEmbeds(), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = TALLY_SRC;
    script.async = true;
    script.onload = () => window.Tally?.loadEmbeds();
    document.body.appendChild(script);
  }, [formId]);

  if (!formId) {
    return (
      <div className="rounded-[0.875rem] bg-[#141414] px-6 py-8 text-center">
        <p className="text-[0.95rem] font-medium tracking-[-0.02em] text-white">
          Early-access applications are being configured.
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 tracking-[-0.01em] text-[#8a8a8a]">
          Add your published Tally form ID to enable this application form.
        </p>
      </div>
    );
  }

  const source = `https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

  return (
    <iframe
      data-tally-src={source}
      title="Docsmith early access application"
      loading="lazy"
      width="100%"
      height="400"
      frameBorder="0"
      marginHeight={0}
      marginWidth={0}
      className="block min-h-[400px] w-full rounded-[0.875rem] bg-transparent"
    />
  );
}