"use client";

import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { beforeAfter } from "@/data/sajghorData";
import Reveal from "./Reveal";

/** Pointer-drag before/after comparison. Swap photos via `beforeAfter` in sajghorData.ts. */
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <section id="transformations" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="border-b-2 border-espresso pb-5 text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
              Transformations
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              Before / After
            </h2>
            <p className="mt-2 text-sm text-taupe">Drag the divider to reveal the finished look.</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-9">
          <div className="mx-auto max-w-sm border border-gold/40 p-1.5">
            <div
              ref={ref}
              className="relative aspect-[4/5] w-full touch-pan-y select-none overflow-hidden"
              onPointerDown={(e) => update(e.clientX)}
              onPointerMove={(e) => {
                if (e.buttons === 1) update(e.clientX);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforeAfter.after}
                alt="After - finished bridal makeup"
                loading="lazy"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={beforeAfter.before}
                  alt="Before - natural look"
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 h-full object-cover"
                  style={{ width: `${10000 / Math.max(pos, 1)}%`, maxWidth: "none" }}
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-px bg-ivory"
                style={{ left: `${pos}%` }}
              />
              <div
                aria-hidden="true"
                className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-ivory text-burgundy shadow-card"
                style={{ left: `${pos}%` }}
              >
                <ChevronsLeftRight className="h-5 w-5" />
              </div>
              <span className="absolute left-3 top-3 bg-espresso/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory">
                Before
              </span>
              <span className="absolute right-3 top-3 bg-burgundy/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory">
                After
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(pos)}
                aria-label="Before and after comparison position"
                onChange={(e) => setPos(Number(e.target.value))}
                className="ba-range opacity-0"
              />
            </div>
          </div>
          <p className="mt-4 text-center text-sm italic text-taupe">{beforeAfter.caption}</p>
        </Reveal>
      </div>
    </section>
  );
}
