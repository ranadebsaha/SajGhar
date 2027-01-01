/**
 * SAJ GHAR - SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────────────────────
 * Edit every configurable value from this one file.
 *
 * PHOTOS - real WebP photos live in public/images/. To swap one, replace
 * the file (keep the same name) or change ONLY the paths in the `images`
 * and `signatureLooks` blocks below. The portfolio gallery is
 * AUTO-GENERATED from these folders (see the gallery note at the bottom):
 *   public/images/hero.webp       → hero portrait (loaded eagerly)
 *   public/images/bridal/ …       → bridal looks (carousel + gallery)
 *   public/images/reception/ …    → reception looks
 *   public/images/mehndi/ …       → mehndi
 *   public/images/party/ …        → party looks (no real photos yet)
 *   public/images/hair-skin/ …    → hair & skin
 *
 * COMING SOON category: "Party Look" has no real photos yet, so its gallery
 * filter tab stays hidden. To enable it later, drop WebP files (with
 * -480/-800/-1200 variants) into its folder above - the photos and its tab
 * appear automatically on the next dev/build.
 *
 * BEFORE / AFTER: no real before/after pair exists yet, so the slider is
 * hidden (it is not rendered in src/app/page.tsx). To enable it later:
 * add public/images/before.webp and public/images/after.webp (same person,
 * same angle), point `beforeAfter` below at them, and render <BeforeAfter />
 * in page.tsx again.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const studio = {
  name: "SAJ GHAR",
  subtitle: "Ladies Beauty Parlour & Salon",
  tagline: "Look Beautiful, Feel Confident",
  secondaryTagline: "Your Beauty, Our Priority",
  heroHeadline: "Look Beautiful, Feel Confident",
  leadBeautician: "Runa Saha",
  /** Full NAP address - matches the Google Business Profile exactly */
  location: "Katwa - Koichar Road, Khajurdihi, Koichor, Katwa, West Bengal 713150",
  address: "Katwa - Koichar Road, Khajurdihi, Koichor, Katwa, West Bengal 713150",
  /** Short regional phrase for natural prose mentions (Hero / About) */
  area: "Khajurdihi, Katwa, Purba Bardhaman (Burdwan), West Bengal",
  /** Opening hours - matches the Google Business Profile exactly */
  hours: "Daily: 9:30 AM - 8:15 PM",
  mapsUrl: "https://share.google/cpmn0BOV5FdbDbgCv",
  facebook: "https://www.facebook.com/runa.saha.7798",
  email: "runasahasajghar@gmail.com",

  /** WhatsApp ONLY - always link via wa.me, never tel: */
  whatsappNumber: "919475345201",
  whatsappDisplay: "+91 94753 45201",
  /** Call ONLY - always link via tel:, never wa.me */
  callNumber: "919641892307",
  callDisplay: "+91 96418 92307",

  whatsappMessage: "Hello Saj Ghar, I'd like to enquire about a booking.",
};

/** Developer credit - shown in the footer bottom bar */
export const developer = {
  name: "DevSaha Tech",
  url: "https://devsaha.tech",
};

export const trustHighlights = [
  "Premium Care",
  "Hygienic Environment",
  "Professional Service",
  "Enhance Your Beauty",
] as const;

/* Responsive variants: every photo in public/images/ also exists at
   -480 / -800 / -1200 widths (generated with sharp). Use this as an
   <img srcSet> so phones download the small file, not the full-size
   original (the original stays the lightbox / full-view source). */
export const srcSetFor = (src: string) => {
  const base = src.replace(/\.webp$/, "");
  return `${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1200.webp 1200w, ${src} 1600w`;
};

/* ── Training & Certifications ─────────────────────────────────────────────
 * Photos live in public/images/certificates/. Rendered as the
 * "Training & Certifications" sub-section inside About.tsx - a single
 * featured frame while there is 1 photo, then a 2-column (mobile) /
 * 4-column (desktop) grid automatically as more are added.
 *
 * TO ADD MORE CERTIFICATES LATER: drop the WebP files into
 * public/images/certificates/ as cert-02.webp, cert-03.webp, cert-04.webp
 * and cert-05.webp, then uncomment / copy the entries below - no other
 * file needs to change.
 * ─────────────────────────────────────────────────────────────────────────── */
export interface Certification {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export const certifications: Certification[] = [
  {
    src: "/images/certificates/training-01.webp",
    alt: "Runa Saha receiving her certified beauty training completion certificate",
    title: "Certified Beauty Training",
    subtitle: "Completion & Certification Presentation",
  },
  {
    src: "/images/certificates/cert-01.webp",
    alt: "Runa Saha receiving a participation certificate at a beauty training event",
    title: "Participation Certificate",
    subtitle: "Beauty Training & Event",
  },
  // Add future certificates here, e.g.:
  // { src: "/images/certificates/cert-02.webp", alt: "...", title: "...", subtitle: "..." },
  // { src: "/images/certificates/cert-03.webp", alt: "...", title: "...", subtitle: "..." },
  // { src: "/images/certificates/cert-04.webp", alt: "...", title: "...", subtitle: "..." },
  // { src: "/images/certificates/cert-05.webp", alt: "...", title: "...", subtitle: "..." },
];

/** wa.me deep link (WhatsApp number only) with an optional custom message */
export const whatsappFor = (message?: string) =>
  `https://wa.me/${studio.whatsappNumber}?text=${encodeURIComponent(
    message ?? studio.whatsappMessage
  )}`;

export const whatsappLink = whatsappFor();

/** tel: link (call number only) */
export const telLink = `tel:+${studio.callNumber}`;

/* ── Hero / slider photos (swap paths here) ─────────────────────────────── */
export const images = {
  hero: "/images/hero.webp",
  beautician: "/images/bridal/bridal-07.webp",
};

/* Before / After - hidden until a real matching pair exists (see header note) */
export const beforeAfter = {
  before: "/images/before.webp",
  after: "/images/after.webp",
  caption: "Bridal transformation - natural to finished look",
};

/* ── Google Form → Google Sheet wiring (FEEDBACK form) ─────────────────────
 * Live form - submissions POST with mode:"no-cors" + FormData and land
 * directly in the linked Google Sheet. No backend, no database.
 * The form questions (in order): Your Name, Phone / Email (optional),
 * Service Taken (dropdown), Rating (1-5), Your Feedback / Review.
 * To re-point at a different form: replace actionUrl/viewUrl and copy each
 * question's entry.XXXXX id from the form's "Get pre-filled link" into
 * `fields` below.
 * ─────────────────────────────────────────────────────────────────────────── */
export const googleForm = {
  actionUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSdOinLKv1uL_YOJQ5jfkAJ17LDdRlqay0KFlPP_7POG5uvazQ/formResponse",
  viewUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSdOinLKv1uL_YOJQ5jfkAJ17LDdRlqay0KFlPP_7POG5uvazQ/viewform",
  fields: {
    name: "entry.1346302010", // Your Name
    phone: "entry.151163140", // Phone / Email (optional)
    service: "entry.2136610653", // Service Taken
    rating: "entry.85456144", // Rating (1-5)
    feedback: "entry.1044504141", // Your Feedback / Review
  },
};

/* ── Rate Chart - rendered as a boutique menu, prices in ₹ ──────────────── */
export interface RateItem {
  name: string;
  /** e.g. "₹300 / ₹500 / ₹700" for tiered services */
  price: string;
  featured?: boolean;
}

export interface RateCategory {
  id: string;
  title: string;
  note?: string;
  items: RateItem[];
}

export const rateChart: RateCategory[] = [
  {
    id: "hair",
    title: "Hair Cutting & Styling",
    items: [
      { name: "Straight Cut / Trim", price: "₹50" },
      { name: "Round Cut", price: "₹100" },
      { name: "U Cut", price: "₹120" },
      { name: "Deep U Cut", price: "₹250" },
      { name: "Full Layer Cut", price: "₹250" },
      { name: "Step Cut", price: "₹300" },
      { name: "Butterfly Cut", price: "₹350" },
      { name: "Baby Cut", price: "₹50" },
      { name: "Front Cut", price: "₹50" },
    ],
  },
  {
    id: "threading",
    title: "Threading & Piercing",
    items: [
      { name: "Eyebrow Threading", price: "₹30" },
      { name: "Upper Lip", price: "₹15" },
      { name: "Full Shave / Threading", price: "₹80" },
      { name: "Ear & Nose Piercing", price: "₹350" },
      { name: "Both Ears Piercing", price: "₹250" },
      { name: "Nose Piercing", price: "₹150" },
    ],
  },
  {
    id: "facial",
    title: "Facial & Hair Spa",
    items: [
      { name: "Massage / D-Tan / Cleanup", price: "₹200" },
      { name: "Facial", price: "₹300 / ₹500 / ₹700" },
      { name: "Hair Spa", price: "₹400 / ₹600" },
      { name: "Bridal Facial", price: "₹1,000", featured: true },
    ],
  },
  {
    id: "waxing",
    title: "Waxing & Care",
    items: [
      { name: "Wax (Both Hands)", price: "₹400" },
      { name: "Wax (Both Legs)", price: "₹500" },
    ],
  },
  {
    id: "special",
    title: "Manicure, Pedicure & Special Services",
    items: [
      { name: "Manicure", price: "₹400" },
      { name: "Pedicure", price: "₹600" },
      { name: "Hair Smoothing", price: "₹3,000" },
      { name: "Bridal Makeup", price: "₹5,000", featured: true },
    ],
  },
];

/** Feedback form "Service Taken" dropdown - rate chart items + Bridal Makeup + Other */
export const serviceOptions = [
  ...rateChart.flatMap((c) => c.items.map((i) => i.name)),
  "Other / Not sure yet",
];

/* ── Signature Looks carousel (Swiper coverflow) ────────────────────────── */
export interface Look {
  src: string;
  alt: string;
  title: string;
}

export const signatureLooks: Look[] = [
  { src: "/images/bridal/bridal-01.webp", alt: "Bride in a red saree with gold jewellery, seated with arms crossed", title: "Classic Red Bridal" },
  { src: "/images/bridal/bridal-02.webp", alt: "Bride in a red saree with gold jewellery and raised hand", title: "Gold Jewellery Portrait" },
  { src: "/images/bridal/bridal-03.webp", alt: "Bride in a red embroidered saree, standing portrait", title: "Red Saree Bride" },
  { src: "/images/bridal/bridal-04.webp", alt: "Close up of bridal eye makeup, red bindi and gold jewellery", title: "Bridal Makeup Detail" },
  { src: "/images/bridal/bridal-05.webp", alt: "Bride in a red and gold saree with a white bridal crown and veil", title: "Traditional Crown Bride" },
];

/* ── Filterable portfolio gallery (AUTO-GENERATED) ─────────────────────────
 * galleryPhotos and galleryFilters are generated from public/images/ by
 * scripts/generate-gallery.mjs, which runs automatically before
 * `npm run dev` and `npm run build` (so also on every Vercel deploy and
 * CI run). The generated file is committed so fresh clones typecheck.
 *
 * TO ADD A PHOTO: drop the WebP (with its -480/-800/-1200 variants) into
 * public/images/<category>/ - it appears in the gallery automatically.
 * TO REMOVE A PHOTO: delete the file (even via the GitHub web UI) - the
 * grid reflows automatically on the next deploy.
 * TO EDIT alt text / title / tall layout, or to hide a file from the
 * gallery while keeping it in the folder: edit src/data/gallery.meta.json.
 * Never edit src/data/gallery.generated.ts by hand.
 * ─────────────────────────────────────────────────────────────────────────── */
export { galleryPhotos, galleryFilters } from "./gallery.generated";
export type { GalleryCategory, GalleryPhoto } from "./gallery.generated";

/* ── Testimonials ────────────────────────────────────────────────────────── */
export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Priya Mondal",
    role: "Bride · Katwa",
    quote:
      "Runa di did my bridal makeup and it stayed perfect from morning to midnight. I have never felt more beautiful.",
    rating: 5,
  },
  {
    name: "Ananya Ghosh",
    role: "Reception · Khajurdihi",
    quote:
      "The saree draping was neat, elegant and comfortable all evening. Everyone kept asking who did my look.",
    rating: 5,
  },
  {
    name: "Soma Das",
    role: "Hair Spa & Facial · Katwa",
    quote:
      "Clean, hygienic and so professional. My hair spa and facial before my sister's wedding made a real difference.",
    rating: 5,
  },
  {
    name: "Riya Saha",
    role: "Party Look · Burdwan",
    quote:
      "Booked a party look on short notice and she made me feel like a star. My first choice in Katwa, every time.",
    rating: 5,
  },
];

/* ── FAQ - editorial accordion + FAQPage JSON-LD ─────────────────────────── */
export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "How do I book an appointment or bridal date?",
    answer: `Message us on WhatsApp at ${studio.whatsappDisplay} or call ${studio.callDisplay}. For the wedding season, please book your bridal date early - preferred dates fill up fast.`,
  },
  {
    question: "Do you offer bridal makeup trials or packages?",
    answer:
      "Yes - bridal trials and packages are available based on the look you want and your event date. Message us on WhatsApp or call to discuss the details.",
  },
  {
    question: "Are prices fixed or can they vary?",
    answer:
      "The rate chart lists our base prices. The final quote can vary with hair length, skin or service needs, or the bridal package you choose - we always confirm the price with you before we begin.",
  },
  {
    question: "Do you accept UPI and cash?",
    answer: "Yes - we accept both UPI and cash at the parlour.",
  },
  {
    question: "Where is Saj Ghar located and what are your timings?",
    answer: `We are at ${studio.location}. We work by appointment - call or WhatsApp to confirm availability before you visit.`,
  },
  {
    question: "Can I reschedule an appointment?",
    answer:
      "Yes - please inform us on WhatsApp or call in advance and we will arrange a new time for you.",
  },
];
