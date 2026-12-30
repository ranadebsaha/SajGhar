import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const TITLE = "Saj Ghar - Ladies Beauty Parlour & Salon | Khajurdihi, Katwa, West Bengal";
const DESCRIPTION =
  "Saj Ghar - Ladies Beauty Parlour & Salon in Khajurdihi, Katwa, West Bengal. Bridal makeup by Runa Saha, hair, facials, waxing, manicure & pedicure. Look Beautiful, Feel Confident.";

/* Self-hosted via next/font - no Google Fonts request chain, fonts are
   preloaded from our own origin with metric-matched fallbacks, which
   removes the font render delay and font-swap layout shift. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sajghar.vercel.app"),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Saj Ghar",
    "ladies beauty parlour Katwa",
    "bridal makeup Katwa",
    "Runa Saha",
    "Khajurdihi salon",
    "West Bengal beauty parlour",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://sajghar.vercel.app",
    siteName: "Saj Ghar",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Saj Ghar - Ladies Beauty Parlour & Salon, Khajurdihi, Katwa",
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
  alternates: { canonical: "https://sajghar.vercel.app" },
  verification: {
    google: "QvGserdm5VmD9qbaFJYDPoV_XCfYJSv_0PGchCSSmqI",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5A1824",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
