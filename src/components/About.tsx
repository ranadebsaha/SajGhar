"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  certifications,
  srcSetFor,
  studio,
  trustHighlights,
  type Certification,
} from "@/data/sajghorData";
import Reveal from "./Reveal";

/** Lead beautician + trust highlights, then Training & Certifications - editorial split, hairline rules, no cards. */
export default function About() {
  const [selected, setSelected] = useState<Certification | null>(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, close]);

  const single = certifications.length === 1;

  return (
    <section id="about" className="border-y border-gold/25 bg-champagne/60 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
            The Parlour
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-espresso sm:text-5xl">
            Your Beauty,
            <br />
            <span className="italic font-medium text-burgundy">Our Priority</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-taupe">
            At Saj Ghar, every appointment is personal. Lead beautician{" "}
            <span className="font-semibold text-espresso">{studio.leadBeautician}</span>{" "}
            brings professional training, premium products and a gentle hand to
            brides and regulars across Katwa and Purba Bardhaman (Burdwan) - from
            an everyday eyebrow threading to a complete bridal transformation.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-taupe">
            Visit us at {studio.location}, or send a WhatsApp message to book
            your date before it fills.
          </p>
          <div className="mt-7 flex items-center gap-4 border-t border-gold/40 pt-5">
            <div>
              <p className="font-serif text-2xl font-semibold text-espresso">
                {studio.leadBeautician}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-taupe">
                Lead Beautician, Saj Ghar
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <h3 className="border-b border-espresso/70 pb-3 font-serif text-[26px] font-semibold text-espresso">
            Why Saj Ghar
          </h3>
          <ul>
            {trustHighlights.map((t, i) => (
              <li
                key={t}
                className="flex items-baseline gap-4 border-b border-gold/25 py-5 last:border-b-0"
              >
                <span className="font-serif text-lg italic text-goldText">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-[24px] font-medium text-espresso">{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Training & Certifications */}
      {certifications.length > 0 && (
        <div className="mx-auto mt-16 max-w-6xl px-5 sm:mt-20">
          <Reveal>
            <div className="border-b-2 border-espresso pb-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
                Credentials
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
                Training &amp; Certifications
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-taupe">
                Professionally trained and certified - tap a certificate to view
                it full screen.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              className={
                single
                  ? "mt-8 max-w-xl"
                  : "mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
              }
            >
              {certifications.map((cert) => (
                <button
                  key={cert.src}
                  type="button"
                  onClick={() => setSelected(cert)}
                  aria-label={`View certificate: ${cert.title}`}
                  className="group block w-full border border-gold bg-ivory p-2 text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.src}
                    srcSet={srcSetFor(cert.src)}
                    sizes={single ? "(min-width: 640px) 576px, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                    alt={cert.alt}
                    loading="lazy"
                    className={`w-full object-cover ${single ? "aspect-[4/3]" : "aspect-[3/4]"}`}
                  />
                  <span className="block px-1 pb-1 pt-3">
                    <span className="block font-serif text-lg font-semibold leading-snug text-espresso">
                      {cert.title}
                    </span>
                    <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy">
                      {cert.subtitle}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      )}

      {/* Certificate preview modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-espresso/[0.97]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={close}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-ivory/15 px-4">
              <div>
                <p className="font-serif text-xl font-semibold leading-tight text-ivory">
                  {selected.title}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
                  {selected.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close certificate viewer"
                className="flex h-11 w-11 shrink-0 items-center justify-center text-ivory transition-colors hover:bg-white/10"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div
              className="flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={selected.src}
                src={selected.src}
                alt={selected.alt}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-full max-w-full border border-gold object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
