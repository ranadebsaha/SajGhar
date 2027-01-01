"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { whatsappFor, type GalleryPhoto } from "@/data/sajghorData";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Fullscreen photo lightbox shared by the homepage curated preview and the
 * dedicated /gallery page. Keyboard: Escape closes, ArrowLeft/ArrowRight
 * step through `photos`. Body scroll locks while open.
 */
export default function Lightbox({
  photos,
  index,
  onClose,
  onStep,
}: {
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onClose, onStep]);

  const current = index !== null ? photos[index] : null;

  return (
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
              onClick={onClose}
              aria-label="Close photo viewer"
              className="flex h-11 w-11 items-center justify-center text-ivory transition-colors hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 py-4">
            <button
              type="button"
              onClick={() => onStep(-1)}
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
              onClick={() => onStep(1)}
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
  );
}
