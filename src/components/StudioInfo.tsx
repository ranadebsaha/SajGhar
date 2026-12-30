import { Facebook, MapPin, Navigation, Phone } from "lucide-react";
import { studio, telLink, whatsappLink } from "@/data/sajghorData";
import WhatsAppIcon from "./WhatsAppIcon";
import BrandLogo from "./BrandLogo";

const linkCls =
  "flex min-h-[44px] w-fit items-center gap-2.5 text-sm text-ivory/85 transition-colors hover:text-gold";

export default function StudioInfo() {
  return (
    <footer id="contact" className="bg-burgundyDeep text-ivory">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-12 border-b border-ivory/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand - SG monogram logo */}
          <div className="lg:col-span-2">
            <BrandLogo variant="dark" />
            <p className="mt-4 font-serif text-[22px] italic leading-snug text-ivory/90">
              &ldquo;{studio.tagline}. {studio.secondaryTagline}.&rdquo;
            </p>
            <p className="mt-3 text-sm text-ivory/65">
              Lead Beautician - {studio.leadBeautician}
            </p>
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
            <a
              href={studio.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex h-11 w-fit items-center gap-2 border border-gold/60 px-5 text-[12px] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-gold/15"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>

          {/* Contact - call number uses tel:, WhatsApp number uses wa.me */}
          <div>
            <h3 className="border-b border-gold/40 pb-3 font-serif text-[22px] font-semibold text-gold">
              Contact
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
              <a href={studio.facebook} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <Facebook className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                Follow on Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-ivory/55">
            © {new Date().getFullYear()} {studio.name} · {studio.subtitle} · {studio.location}
          </p>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/45">
            {studio.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
