
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Instrument_Serif } from "next/font/google";

import { TallyEmbed } from "@/components/tally-embed";

const serif = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    style: ["normal", "italic"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Get early access | Docsmith",
    description:
        "Apply for early access to Docsmith, which turns meeting decisions into doc updates and engineering tasks.",
};

export default function EarlyAccessPage() {
    const tallyFormId = process.env.NEXT_PUBLIC_TALLY_FORM_ID;

    return (
        <main className="relative isolate min-h-svh overflow-hidden bg-[#0d0d0d] px-5 pb-20 text-white sm:px-6">
            {/* Subtle cobalt atmosphere */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2457C5]/[0.12] blur-[130px]"
            />

            <header className="mx-auto flex w-full max-w-5xl items-center justify-between pt-6 sm:pt-8">
                <Link href="/" aria-label="Docsmith home">
                    <Image
                        src="/docsmith-horizontal-lockup-offwhite.png"
                        alt="Docsmith"
                        width={150}
                        height={150}
                        priority
                    />
                </Link>

                <Link
                    href="/"
                    className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.05] bg-white/[0.030] px-4 py-2.5 text-sm font-medium tracking-[-0.02em] text-[#b8b8b8] transition-colors hover:border-white/[0.10] hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#477CF0]"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                    Back
                </Link>
            </header>

            <section className="mx-auto mt-16 w-full max-w-[40rem] sm:mt-24">
                <h1
                    className={`${serif.className} text-[clamp(3rem,7vw,5rem)] font-normal leading-[0.98] tracking-[-0.035em]`}
                >
                    A little closer to{" "}
                    <span className="text-[#477CF0]">better docs.</span>
                </h1>

                <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-[#858585] sm:text-lg">
                    Tell us a little about your team and how you work. We'll
                    reach out when a spot opens up.
                </p>

                <div className="mt-10">
                    <TallyEmbed formId={tallyFormId} />
                </div>
            </section>

            {/* Footer */}
            <footer className="mx-auto mt-20 w-full max-w-5xl text-sm text-[#555555]">
                ©2026 Docsmith. All rights reserved.
            </footer>
        </main>
    );
}
