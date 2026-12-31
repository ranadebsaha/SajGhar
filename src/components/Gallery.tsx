"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  galleryFilters,
  galleryPhotos,
  srcSetFor,
  whatsappFor,
  type GalleryCategory,
} from "@/data/sajghorData";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? galleryPhotos
        : galleryPhotos.filter((p) => p.category === filter),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (d: number) =>
      setLightbox((i) =>
        i === null ? i : (i + d + visible.length) % visible.length
      ),
    [visible.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? visible[lightbox] : null;

  return (
    <section id="portfolio" className="border-b border-gold/25 bg-champagne/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="border-b-2 border-espresso pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
              Portfolio
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              Recent Work
            </h2>
          </div>
        </Reveal>

        {/* Underline filter rail - wrapped so every filter stays visible */}
        <Reveal delay={0.06} className="mt-2">
          <div
            role="tablist"
            aria-label="Filter portfolio"
            className="border-b border-gold/30 pb-2"
          >
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {galleryFilters.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`flex min-h-[44px] items-center border-b-2 px-1 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "border-burgundy font-bold text-burgundy"
                        : "border-transparent text-espresso/65 hover:text-espresso"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div layout className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((photo, i) => (
              <motion.button
                key={photo.src}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightbox(i)}
                aria-label={`Open photo: ${photo.title}`}
                className={`group relative overflow-hidden bg-champagne text-left ${
                  photo.tall ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  srcSet={srcSetFor(photo.src)}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/75 to-transparent p-3 pt-9 font-serif text-[17px] font-medium text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {photo.title}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-espresso/[0.97]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-ivory/15 px-4">
              <p className="font-serif text-xl font-semibold text-ivory">{current.title}</p>
              <button
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="flex h-11 w-11 items-center justify-center text-ivory transition-colors hover:bg-white/10"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 py-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-full max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-white/10"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
            <div className="flex shrink-0 justify-center pb-8 pt-2">
              <a
                href={whatsappFor(`Hello Saj Ghar, I loved the "${current.title}" look. I'd like to enquire about it.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2 bg-[#1FA855] px-6 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Want this look? Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
