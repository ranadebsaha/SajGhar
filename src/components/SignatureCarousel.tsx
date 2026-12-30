"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { signatureLooks, srcSetFor } from "@/data/sajghorData";
import Reveal from "./Reveal";

export default function SignatureCarousel() {
  return (
    <section id="looks" className="overflow-hidden border-b border-gold/25 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-espresso pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
                Signature Looks
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
                Bridal, Editorial Style
              </h2>
            </div>
            <p className="text-sm text-taupe">Swipe to browse the looks</p>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8" delay={0.1}>
        <Swiper
          modules={[EffectCoverflow, Pagination, Autoplay]}
          effect="coverflow"
          grabCursor
          centeredSlides
          loop
          slidesPerView={1.3}
          spaceBetween={16}
          coverflowEffect={{ rotate: 24, stretch: 0, depth: 110, modifier: 1, slideShadows: false }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3400, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2.2, spaceBetween: 22 },
            1024: { slidesPerView: 3, spaceBetween: 28 },
          }}
          className="!pb-12 !pt-2"
        >
          {signatureLooks.map((look) => (
            <SwiperSlide key={look.src}>
              <figure>
                <div className="border border-gold/40 p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={look.src}
                    srcSet={srcSetFor(look.src)}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 77vw"
                    alt={look.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <figcaption className="pt-3 text-center font-serif text-[22px] font-semibold text-espresso">
                  {look.title}
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </section>
  );
}
