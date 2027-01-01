"use client";

import { useMemo, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  galleryFilters,
  galleryPhotos,
  srcSetFor,
  type GalleryCategory,
} from "@/data/sajghorData";
import Lightbox from "./Lightbox";

const PER_PAGE = 12;

export default function GalleryBoard() {
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const [page, setPage] = useState(1);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? galleryPhotos
        : galleryPhotos.filter((p) => p.category === filter),
    [filter]
  );

  const pageCount = Math.max(1, Math.ceil(visible.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const pagePhotos = visible.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

  /** Scroll back to the top of the grid (below the fixed header) on page/filter change. */
  const scrollToGrid = useCallback(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gridTopRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const goToPage = useCallback(
    (n: number) => {
      setPage(n);
      setLightbox(null);
      scrollToGrid();
    },
    [scrollToGrid]
  );

  const changeFilter = useCallback(
    (f: GalleryCategory) => {
      setFilter(f);
      setPage(1);
      setLightbox(null);
      scrollToGrid();
    },
    [scrollToGrid]
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (d: number) =>
      setLightbox((i) =>
        i === null ? i : (i + d + pagePhotos.length) % pagePhotos.length
      ),
    [pagePhotos.length]
  );

  const from = visible.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
  const to = Math.min(currentPage * PER_PAGE, visible.length);

  return (
    <div ref={gridTopRef} className="scroll-mt-24">
      {/* Underline filter rail - wrapped so every filter stays visible on 360px */}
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
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeFilter(f.id)}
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

      <p className="mt-4 text-[13px] text-taupe" aria-live="polite">
        Showing {from}-{to} of {visible.length} photos
      </p>

      {/* Uniform 3:4 portrait frames - equal gaps, no awkward empty cells */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {pagePhotos.map((photo, i) => (
          <motion.button
            key={photo.src}
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.04 * i }}
            onClick={() => setLightbox(i)}
            aria-label={`Open photo: ${photo.title}`}
            className="group relative aspect-[3/4] overflow-hidden bg-champagne text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              srcSet={srcSetFor(photo.src)}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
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

      {/* Pagination - 44px tap targets, clear active state */}
      {pageCount > 1 && (
        <nav
          aria-label="Gallery pages"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-gold/50 text-espresso transition-colors hover:border-burgundy hover:text-burgundy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => {
            const active = n === currentPage;
            return (
              <button
                key={n}
                type="button"
                onClick={() => goToPage(n)}
                aria-label={`Page ${n}`}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] min-w-[44px] items-center justify-center border text-[13px] font-semibold transition-colors ${
                  active
                    ? "border-burgundy bg-burgundy text-ivory"
                    : "border-gold/50 text-espresso hover:border-burgundy hover:text-burgundy"
                }`}
              >
                {n}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === pageCount}
            aria-label="Next page"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-gold/50 text-espresso transition-colors hover:border-burgundy hover:text-burgundy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </nav>
      )}

      <Lightbox photos={pagePhotos} index={lightbox} onClose={close} onStep={step} />
    </div>
  );
}
