"use client";

import { useState } from "react";
import { rateChart, type RateCategory } from "@/data/sajghorData";
import Reveal from "./Reveal";

function MenuRows({ category }: { category: RateCategory }) {
  return (
    <div>
      <h3 className="flex items-baseline justify-between border-b border-espresso/70 pb-3">
        <span className="font-serif text-[26px] font-semibold leading-tight text-espresso">
          {category.title}
        </span>
      </h3>
      <ul>
        {category.items.map((item) => (
          <li
            key={item.name}
            className="flex items-baseline gap-1 border-b border-gold/20 py-[13px] last:border-b-0"
          >
            <span className="text-[15px] text-espresso/90">
              {item.name}
              {item.featured && (
                <span className="ml-2.5 align-middle text-[9px] font-bold uppercase tracking-[0.22em] text-burgundy">
                  Featured
                </span>
              )}
            </span>
            <span aria-hidden="true" className="menu-leader" />
            <span className="shrink-0 whitespace-nowrap text-right font-sans text-[16px] font-semibold tabular-nums lining-nums tracking-tight text-burgundy">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Rate chart rendered as a luxury boutique menu - tabs on mobile, two columns on desktop. */
export default function Services() {
  const [active, setActive] = useState(rateChart[0].id);

  return (
    <section id="rate-chart" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-espresso pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
                Services &amp; Prices
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
                The Rate Chart
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-taupe">
              Honest, transparent pricing in rupees - exactly as listed at the
              parlour.
            </p>
          </div>
        </Reveal>

        {/* Category tabs - wrapped so every category is visible on mobile */}
        <div
          role="tablist"
          aria-label="Rate chart categories"
          className="mt-6 border-b border-gold/30 pb-2 lg:hidden"
        >
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {rateChart.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                onClick={() => setActive(c.id)}
                className={`flex min-h-[44px] items-center border-b-2 px-1 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active === c.id
                    ? "border-burgundy font-bold text-burgundy"
                    : "border-transparent text-espresso/65 hover:text-espresso"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile: active category only · Desktop: full menu in two columns */}
        <div className="mt-8 grid gap-x-14 gap-y-12 lg:grid-cols-2">
          {rateChart.map((c, i) => (
            <Reveal
              key={c.id}
              delay={0.05 * i}
              className={active === c.id ? "block" : "hidden lg:block"}
            >
              <MenuRows category={c} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 border-t border-gold/30 pt-5 text-center text-[13px] text-taupe">
            Prices are as listed at the parlour. For bridal dates and packages,
            message us on WhatsApp or call directly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
