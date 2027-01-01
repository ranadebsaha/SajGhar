import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const TITLE = "Saj Ghar - Ladies Beauty Parlour & Bridal Makeup in Katwa 713150";
const DESCRIPTION =
  "Saj Ghar (Sajghar) - ladies beauty parlour & bridal makeup studio in Khajurdihi, Katwa, Purba Bardhaman, West Bengal 713150. Open daily 9:30 AM - 8:15 PM.";

/* Self-hosted variable fonts (woff2 in src/fonts/, latin + latin-ext subsets
   incl. the rupee sign). next/font/local - no build-time font download, so
   CI runners and offline builds work. Files are
   served from our own origin with metric-matched fallbacks, which removes
   the font render delay and font-swap layout shift. */
const cormorant = localFont({
  src: [
    {
      path: "../fonts/cormorant-garamond-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../fonts/cormorant-garamond-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

const jakarta = localFont({
  src: [
    {
      path: "../fonts/plus-jakarta-sans-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: "Arial",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sajghar.vercel.app"),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Saj Ghar",
    "Sajghar",
    "Sajghor",
    "Saj Ghar Katwa",
    "Sajghar Khajurdihi",
    "Sajghar Katwa",
    "Saj Ghar Bardhaman",
    "ladies beauty parlour Katwa",
    "best ladies beauty parlour in Katwa",
    "ladies beauty parlour Khajurdihi",
    "bridal makeup Katwa",
    "Runa Saha",
    "Runa Saha makeup artist",
    "Khajurdihi salon",
    "Katwa Koichar Road beauty parlour",
    "Purba Bardhaman bridal makeup",
    "Burdwan beauty parlour",
    "beauty parlour 713150",
    "West Bengal beauty parlour",
    // Bangla / Banglish search variants - metadata only, visible UI stays English
    "সাজঘর বিউটি পার্লার কাটোয়া",
    "খাজুরডিহি বিউটি পার্লার",
    "সাজঘর কাটোয়া",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
