"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Star } from "lucide-react";
import { testimonials } from "@/data/sajghorData";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="border-b-2 border-espresso pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
              Client Words
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              From Our Clients
            </h2>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-4">
        <Swiper
          modules={[Pagination, Autoplay]}
          grabCursor
          spaceBetween={0}
          slidesPerView={1.08}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4200, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 0 },
            1024: { slidesPerView: 3, spaceBetween: 0 },
          }}
          className="mx-auto max-w-6xl !px-5 !pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name} className="!h-auto">
              <figure className="flex h-full flex-col border-t-2 border-gold/60 px-1 py-6 sm:mx-3 sm:border sm:border-gold/30 sm:p-7">
                <div className="flex gap-1 text-gold" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-[15px] w-[15px] fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-serif text-[21px] font-medium italic leading-snug text-espresso/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-gold/30 pt-4">
                  <p className="text-[15px] font-semibold text-burgundy">{t.name}</p>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </section>
  );
}
