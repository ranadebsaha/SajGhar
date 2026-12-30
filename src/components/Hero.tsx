"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { images, srcSetFor, studio, whatsappLink } from "@/data/sajghorData";
import WhatsAppIcon from "./WhatsAppIcon";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease },
  });

  return (
    <section id="top" className="bg-ivory pt-16">
      <div className="relative flex min-h-[calc(100svh-4rem)] flex-col lg:min-h-[calc(100svh-4.5rem)] lg:max-h-[780px] lg:flex lg:flex-row lg:items-center">
        {/* Portrait - full-bleed on mobile, tall editorial frame on desktop */}
        <div className="absolute inset-0 lg:relative lg:order-2 lg:inset-auto lg:h-[calc(100svh-6.5rem)] lg:max-h-[680px] lg:w-1/2">
          <div className="relative h-full w-full lg:m-6 lg:ml-0 lg:border lg:border-gold/50 lg:p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.hero}
              srcSet={srcSetFor(images.hero)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Bridal portrait by Saj Ghar, Katwa"
              fetchPriority="high"
              className="h-full w-full object-cover object-top"
            />
            {/* Dark-maroon scrim - mobile only, text sits on it */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1E060D] via-[#2A0A12]/65 to-transparent lg:hidden"
            />
          </div>
        </div>

        {/* Copy - bottom-anchored on mobile, centred column on desktop */}
        <div className="relative z-10 mt-auto px-5 pb-9 pt-40 text-ivory lg:order-1 lg:m-auto lg:w-1/2 lg:max-w-xl lg:px-10 lg:py-16 lg:text-espresso">
          <motion.p
            {...fade(0)}
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold lg:text-burgundy"
          >
            <span aria-hidden="true" className="hidden h-px w-10 bg-gold lg:inline-block" />
            {studio.subtitle} · Katwa
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-2 font-serif text-[2.75rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.2rem]"
          >
            Look Beautiful,
            <br />
            <span className="italic font-medium">Feel Confident.</span>
          </motion.h1>

          <motion.p
            {...fade(0.24)}
            className="mt-4 max-w-sm text-[15px] leading-relaxed text-ivory/85 lg:text-taupe"
          >
            {studio.secondaryTagline}. Bridal makeup, hair, facials and complete
            parlour care by {studio.leadBeautician} at {studio.location}.
          </motion.p>

          <motion.div {...fade(0.34)} className="mt-7 flex flex-col gap-3 min-[420px]:flex-row lg:flex-row">
            <a
              href="#rate-chart"
              className="flex min-h-[48px] w-full flex-1 items-center justify-center gap-2 rounded-none bg-burgundy px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-burgundyDeep sm:w-auto lg:flex-none lg:px-8"
            >
              View Rate Chart
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full flex-1 items-center justify-center gap-2 rounded-none border border-ivory/70 px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-ivory/10 sm:w-auto lg:flex-none lg:border-burgundy lg:px-8 lg:text-burgundy lg:hover:bg-burgundy/5"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              WhatsApp Us
            </a>
          </motion.div>

          <motion.p
            {...fade(0.44)}
            className="mt-6 border-t border-ivory/25 pb-6 pr-16 pt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/70 lg:border-gold/30 lg:pb-0 lg:pr-0 lg:text-taupe"
          >
            Lead Beautician - {studio.leadBeautician}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
