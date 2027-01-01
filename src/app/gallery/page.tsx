import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import StudioInfo from "@/components/StudioInfo";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import GalleryBoard from "@/components/GalleryBoard";

const TITLE = "Gallery | Saj Ghar - Ladies Beauty Parlour & Salon, Katwa";
const DESCRIPTION =
  "Browse the full Saj Ghar portfolio - bridal makeup, reception looks, mehndi and hair styling by Runa Saha in Khajurdihi, Katwa, Purba Bardhaman, West Bengal 713150.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://sajghar.vercel.app/gallery" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://sajghar.vercel.app/gallery",
    siteName: "Saj Ghar",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Saj Ghar portfolio gallery - bridal, reception, mehndi and hair looks, Katwa",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-cover.jpg"],
  },
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-ivory">
      <Header />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-24 sm:pb-24">
        <nav aria-label="Breadcrumb">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[13px] font-medium text-taupe transition-colors hover:text-burgundy"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </nav>

        <div className="mt-2 border-b-2 border-espresso pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
            Portfolio
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
            The Full Gallery
          </h1>
        </div>

        <div className="mt-6">
          <GalleryBoard />
        </div>
      </div>
      <StudioInfo />
      <WhatsAppFloat />
    </main>
  );
}
