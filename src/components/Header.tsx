"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { studio, telLink, whatsappLink } from "@/data/sajghorData";
import WhatsAppIcon from "./WhatsAppIcon";
import BrandLogo from "./BrandLogo";

const links = [
  { href: "#looks", label: "Looks" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#rate-chart", label: "Rate Chart" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#feedback", label: "Feedback" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy - highlights the nav link of the section in view */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const l of links) {
      const el = document.getElementById(l.href.slice(1));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Escape closes the mobile drawer */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`glass-header fixed inset-x-0 top-0 z-50 border-b transition-shadow duration-300 ${
          scrolled ? "border-gold/40 shadow-card" : "border-gold/25"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" aria-label="Saj Ghar - home">
            <BrandLogo variant="light" />
          </a>

          <div className="hidden items-center gap-5 lg:flex">
            <nav className="flex items-center gap-5" aria-label="Primary">
              {links.map((l) => {
                const active = activeSection === l.href.slice(1);
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "true" : undefined}
                    className={`border-b-2 pb-0.5 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
                      active
                        ? "border-burgundy text-burgundy"
                        : "border-transparent text-espresso/75 hover:text-burgundy"
                    }`}
                  >
                    {l.label}
                  </a>
                );
              })}
            </nav>
            <a
              href={telLink}
              className="hidden h-11 items-center gap-2 text-[13px] font-semibold text-burgundy xl:flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {studio.callDisplay}
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center gap-2 bg-burgundy px-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-burgundyDeep"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book Now
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center text-burgundy transition-colors hover:bg-champagne lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-espresso/50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 z-50 flex w-[80%] max-w-xs flex-col border-l border-gold/30 bg-ivory p-6 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between border-b border-gold/30 pb-4">
                <BrandLogo variant="light" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center text-espresso transition-colors hover:bg-champagne"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="mt-4 flex flex-col">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={activeSection === l.href.slice(1) ? "true" : undefined}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.08 }}
                    className={`flex h-[52px] items-center border-b border-gold/20 font-serif text-[22px] transition-colors ${
                      activeSection === l.href.slice(1)
                        ? "text-burgundy"
                        : "text-espresso hover:text-burgundy"
                    }`}
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 bg-[#1FA855] text-sm font-semibold text-white"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp {studio.whatsappDisplay}
                </a>
                <a
                  href={telLink}
                  className="flex h-12 items-center justify-center gap-2 border border-burgundy text-sm font-semibold text-burgundy"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {studio.callDisplay}
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
