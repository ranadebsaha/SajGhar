"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/data/sajghorData";
import Reveal from "./Reveal";

/** Editorial hairline accordion - 1px antique-gold dividers, +/- toggle. */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-gold/25 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <div className="border-b-2 border-espresso pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
              Good to Know
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 border-t border-gold/40">
            {faqs.map((faq, i) => {
              const open = openIndex === i;
              return (
                <div key={faq.question} className="border-b border-gold/40">
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                    >
                      <span className="font-serif text-[19px] font-semibold leading-snug text-espresso sm:text-[21px]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center text-burgundy"
                      >
                        {open ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="panel"
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-button-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-2 text-[15px] leading-relaxed text-taupe sm:pr-12">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
