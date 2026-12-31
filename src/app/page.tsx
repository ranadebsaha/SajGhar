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
import { faqs } from "@/data/sajghorData";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory">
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
