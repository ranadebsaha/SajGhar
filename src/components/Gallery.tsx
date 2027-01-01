"use client";

import { useMemo, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { galleryPhotos, srcSetFor } from "@/data/sajghorData";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";

/** Curated homepage preview: featured picks (gallery.meta.json), capped at 6. */
const PREVIEW_COUNT = 6;

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const curated = useMemo(() => {
    const featured = galleryPhotos.filter((p) => p.featured);
    return (featured.length > 0 ? featured : galleryPhotos).slice(0, PREVIEW_COUNT);
  }, []);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (d: number) =>
      setLightbox((i) =>
        i === null ? i : (i + d + curated.length) % curated.length
      ),
    [curated.length]
  );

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

        {/* Uniform 3:4 portrait frames - equal gaps, no awkward empty cells */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {curated.map((photo, i) => (
            <motion.button
              key={photo.src}
              type="button"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
              onClick={() => setLightbox(i)}
              aria-label={`Open photo: ${photo.title}`}
              className="group relative aspect-[3/4] overflow-hidden bg-champagne text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                srcSet={srcSetFor(photo.src)}
                sizes="(min-width: 640px) 33vw, 50vw"
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/75 to-transparent p-3 pt-9 font-serif text-[17px] font-medium text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {photo.title}
              </span>
            </motion.button>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] items-center gap-2.5 border border-burgundy px-7 text-[13px] font-semibold uppercase tracking-[0.12em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
          >
            View Full Gallery ({galleryPhotos.length} Photos)
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      <Lightbox photos={curated} index={lightbox} onClose={close} onStep={step} />
    </section>
  );
}
