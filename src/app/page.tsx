import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SignatureCarousel from "@/components/SignatureCarousel";
/* BeforeAfter is hidden until a real before/after pair exists - see
   the BEFORE / AFTER note in src/data/sajghorData.ts */
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import EnquiryForm from "@/components/EnquiryForm";
import StudioInfo from "@/components/StudioInfo";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory">
      <Header />
      <Hero />
      <SignatureCarousel />
      <Gallery />
      <Services />
      <About />
      <Testimonials />
      <EnquiryForm />
      <StudioInfo />
      <WhatsAppFloat />
    </main>
  );
}
