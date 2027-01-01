import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SignatureCarousel from "@/components/SignatureCarousel";
/* BeforeAfter is hidden until a real before/after pair exists - see
   the BEFORE / AFTER note in src/data/sajghorData.ts */
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import EnquiryForm from "@/components/EnquiryForm";
import StudioInfo from "@/components/StudioInfo";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { faqs, rateChart, studio } from "@/data/sajghorData";

const SITE_URL = "https://sajghar.vercel.app";

// Give Google a consistent brand-level site name alongside the page title.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Saj Ghar",
  alternateName: ["Sajghar", "Saj Ghar Katwa"],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

/* Single-price strings ("₹1,000") become numeric offers; tiered prices
   ("₹300 / ₹500 / ₹700") stay price-less rather than misrepresenting them. */
function numericPrice(price: string): number | null {
  const m = price.match(/^₹([\d,]+)$/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

const offerCatalogJsonLd = {
  "@type": "OfferCatalog",
  name: "Saj Ghar Services & Rate Chart",
  itemListElement: rateChart.map((category) => ({
    "@type": "OfferCatalog",
    name: category.title,
    itemListElement: category.items.map((item) => {
      const price = numericPrice(item.price);
      return {
        "@type": "Offer",
        url: `${SITE_URL}/#rate-chart`,
        itemOffered: { "@type": "Service", name: item.name },
        ...(price !== null ? { price, priceCurrency: "INR" } : {}),
      };
    }),
  })),
};

/* LocalBusiness schema - NAP data matches the Google Business Profile
   exactly. No aggregateRating: no verified review counts exist. */
const beautySalonJsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${SITE_URL}/#business`,
  name: "Saj Ghar - Ladies Beauty Parlour & Salon",
  alternateName: ["Sajghar", "Sajghor", "Saj Ghar Katwa", "সাজঘর"],
  url: SITE_URL,
  image: [`${SITE_URL}/images/og-cover.jpg`, `${SITE_URL}/images/hero.webp`],
  telephone: `+${studio.callNumber}`,
  email: studio.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Katwa - Koichar Road, Khajurdihi, Koichor",
    addressLocality: "Katwa",
    addressRegion: "West Bengal",
    postalCode: "713150",
    addressCountry: "IN",
  },
  areaServed: [
    "Khajurdihi",
    "Koichor",
    "Katwa",
    "Purba Bardhaman",
    "Bardhaman",
    "Burdwan",
    "West Bengal",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:30",
      closes: "20:15",
    },
  ],
  hasMap: studio.mapsUrl,
  sameAs: [studio.facebook, studio.mapsUrl],
  priceRange: "₹",
  hasOfferCatalog: offerCatalogJsonLd,
};

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(beautySalonJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <Hero />
      <SignatureCarousel />
      <Gallery />
      <Services />
      <About />
      <Testimonials />
      <Faq />
      <EnquiryForm />
      <StudioInfo />
      <WhatsAppFloat />
    </main>
  );
}
