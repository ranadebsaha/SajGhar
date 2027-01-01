import { Clock, Facebook, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { developer, studio, telLink, whatsappLink } from "@/data/sajghorData";
import WhatsAppIcon from "./WhatsAppIcon";
import BrandLogo from "./BrandLogo";

const linkCls =
  "flex min-h-[44px] w-fit items-center gap-2.5 text-sm text-ivory/85 transition-colors hover:text-gold";

/* Absolute hash links: same-document scroll on the homepage, navigate home
   first from other routes (e.g. /gallery). */
const quickLinks = [
  { label: "Looks", href: "/#looks" },
  { label: "Gallery", href: "/gallery" },
  { label: "Rate Chart", href: "/#rate-chart" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
  { label: "Feedback", href: "/#feedback" },
];

export default function StudioInfo() {
  return (
    <footer id="contact" className="bg-burgundyDeep text-ivory">
      <div className="mx-auto max-w-6xl px-5 py-14 pb-24 sm:pb-12">
        <div className="grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand - SG monogram logo */}
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-4 font-serif text-[22px] italic leading-snug text-ivory/90">
              &ldquo;{studio.tagline}.&rdquo;
            </p>
            <p className="mt-3 text-sm text-ivory/80">
              Lead Beautician - {studio.leadBeautician}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="border-b border-gold/40 pb-3 font-serif text-[22px] font-semibold text-gold">
              Quick Links
            </h3>
            <nav className="mt-3 flex flex-col">
              {quickLinks.map((link) => (
                <a key={link.href} href={link.href} className={linkCls}>
                  <span aria-hidden="true" className="h-px w-3.5 bg-gold/70" />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Visit */}
          <div>
            <h3 className="border-b border-gold/40 pb-3 font-serif text-[22px] font-semibold text-gold">
              Visit Us
            </h3>
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-ivory/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {studio.location}
            </p>
            <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ivory/85">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {studio.hours} (Call or WhatsApp to confirm)
            </p>
            <a
              href={studio.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-11 w-fit items-center gap-2 border border-gold/60 px-5 text-[12px] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-gold/15"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>

          {/* Connect - call number uses tel:, WhatsApp number uses wa.me */}
          <div>
            <h3 className="border-b border-gold/40 pb-3 font-serif text-[22px] font-semibold text-gold">
              Connect
            </h3>
            <div className="mt-3 flex flex-col">
              <a href={telLink} className={linkCls}>
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                Call {studio.callDisplay}
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#25D366]" />
                WhatsApp {studio.whatsappDisplay}
              </a>
              <a href={`mailto:${studio.email}`} className={linkCls}>
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {studio.email}
              </a>
              <a href={studio.facebook} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <Facebook className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                Follow on Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar - 1px antique-gold hairline divider */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gold/30 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-ivory/75">
            © 2026 {studio.name}. All rights reserved.
          </p>
          <p className="text-xs text-ivory/75">
            Built by{" "}
            <a
              href={developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold/90 underline-offset-4 transition-colors hover:text-gold hover:underline"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
