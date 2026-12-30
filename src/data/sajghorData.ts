/**
 * SAJ GHAR - SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────────────────────
 * Edit every configurable value from this one file.
 *
 * PHOTOS - real WebP photos live in public/images/. To swap one, replace
 * the file (keep the same name) or change ONLY the paths in the `images`,
 * `signatureLooks` and `galleryPhotos` blocks below:
 *   public/images/hero.webp       → hero portrait (loaded eagerly)
 *   public/images/bridal/ …       → bridal looks (carousel + gallery)
 *   public/images/reception/ …    → reception looks
 *   public/images/mehndi/ …       → mehndi
 *   public/images/party/ …        → party looks (no real photos yet)
 *   public/images/hair-skin/ …    → hair & skin (no real photos yet)
 *
 * COMING SOON categories: "Party Look" and "Hair & Skin" have no real
 * photos yet, so their gallery filter tabs stay hidden (see galleryFilters).
 * To enable one later: drop WebP files into its folder above, add entries
 * to galleryPhotos with that category, and add its tab back to
 * galleryFilters.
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
  location: "Khajurdihi, Katwa, West Bengal, India",
  address: "Khajurdihi, Katwa, West Bengal, India",
  mapsUrl: "https://share.google/cpmn0BOV5FdbDbgCv",
  facebook: "https://www.facebook.com/runa.saha.7798",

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
 * public/images/certificates/ as cert-01.webp, cert-02.webp, cert-03.webp
 * and cert-04.webp, then uncomment / copy the entries below - no other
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
  // Add future certificates here, e.g.:
  // { src: "/images/certificates/cert-01.webp", alt: "...", title: "...", subtitle: "..." },
  // { src: "/images/certificates/cert-02.webp", alt: "...", title: "...", subtitle: "..." },
  // { src: "/images/certificates/cert-03.webp", alt: "...", title: "...", subtitle: "..." },
  // { src: "/images/certificates/cert-04.webp", alt: "...", title: "...", subtitle: "..." },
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
 * 1. Create a Google Form with these questions (in order):
 *      Your Name (Short answer, required)
 *      Phone / Email (Short answer, optional)
 *      Service Taken (Dropdown)
 *      Rating (Linear scale 1-5, or Multiple choice 1-5)
 *      Your Feedback / Review (Paragraph, required)
 * 2. Link responses to a Google Sheet (Responses → green Sheets icon).
 * 3. Form menu → "Get pre-filled link" → submit dummy values → copy the
 *    entry.XXXXX id of each question into `fields` below.
 * 4. Paste the /formResponse URL as actionUrl and /viewform URL as viewUrl.
 * Submissions POST with mode:"no-cors" + FormData, landing directly in the
 * linked Sheet. No backend, no database.
 * ─────────────────────────────────────────────────────────────────────────── */
export const googleForm = {
  actionUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse",
  viewUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform",
  fields: {
    name: "entry.1111111111", // Your Name
    contact: "entry.2222222222", // Phone / Email (optional)
    service: "entry.3333333333", // Service Taken
    rating: "entry.4444444444", // Rating (1-5)
    feedback: "entry.5555555555", // Your Feedback / Review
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

/* ── Filterable portfolio gallery ────────────────────────────────────────── */
export type GalleryCategory =
  | "all"
  | "bridal"
  | "reception"
  | "party"
  | "hair-skin"
  | "mehndi";

/* Only categories with real photos get a tab. "party" and "hair-skin" are
   Coming Soon - add their tabs back here once real photos are added. */
export const galleryFilters: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bridal", label: "Bridal" },
  { id: "reception", label: "Reception" },
  { id: "mehndi", label: "Mehndi" },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "all">;
  title: string;
  tall?: boolean;
}

export const galleryPhotos: GalleryPhoto[] = [
  { src: "/images/bridal/bridal-06.webp", alt: "Close up of a bride with eyes closed, gold jewellery and red lipstick", category: "bridal", title: "Bridal Close Up", tall: true },
  { src: "/images/bridal/bridal-01.webp", alt: "Bride in a red saree with gold jewellery, seated with arms crossed", category: "bridal", title: "Classic Red Bridal", tall: true },
  { src: "/images/reception/reception-01.webp", alt: "Woman in a blue saree with gold jewellery, seated reception look", category: "reception", title: "Blue Saree Reception" },
  { src: "/images/mehndi/mehndi-01.webp", alt: "Bride in a blue saree showing detailed mehndi on her hands", category: "mehndi", title: "Mehndi Hands", tall: true },
  { src: "/images/bridal/bridal-05.webp", alt: "Bride in a red and gold saree with a white bridal crown and veil", category: "bridal", title: "Traditional Crown Bride", tall: true },
  { src: "/images/reception/reception-02.webp", alt: "Woman in a blue saree with gold jewellery, reception portrait", category: "reception", title: "Reception Portrait" },
  { src: "/images/bridal/bridal-09.webp", alt: "Bride in a yellow and pink saree with gold jewellery", category: "bridal", title: "Yellow Saree Bride" },
  { src: "/images/mehndi/mehndi-02.webp", alt: "Bride in a blue saree with mehndi on her hands and arms", category: "mehndi", title: "Bridal Mehndi", tall: true },
  { src: "/images/bridal/bridal-10.webp", alt: "Bride seated in a red and gold saree with gold jewellery", category: "bridal", title: "Seated Bride" },
  { src: "/images/reception/reception-03.webp", alt: "Woman in a yellow and pink saree with gold jewellery, reception style look", category: "reception", title: "Reception Look", tall: true },
  { src: "/images/bridal/bridal-07.webp", alt: "Bride in a red saree standing with the lead beautician", category: "bridal", title: "Bride With Runa Saha" },
  { src: "/images/bridal/bridal-08.webp", alt: "Bride in a red and gold saree seated with the lead beautician", category: "bridal", title: "Finished Bridal Look", tall: true },
];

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
