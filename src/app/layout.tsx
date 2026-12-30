import type { Metadata, Viewport } from "next";
import "./globals.css";

const TITLE = "Saj Ghar - Ladies Beauty Parlour & Salon | Khajurdihi, Katwa, West Bengal";
const DESCRIPTION =
  "Saj Ghar - Ladies Beauty Parlour & Salon in Khajurdihi, Katwa, West Bengal. Bridal makeup by Runa Saha, hair, facials, waxing, manicure & pedicure. Look Beautiful, Feel Confident.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sajghar.example.com"),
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
    url: "https://sajghar.example.com",
    siteName: "Saj Ghar",
    images: [
      {
        url: "/images/og-cover.svg",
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
    images: ["/images/og-cover.svg"],
  },
  alternates: { canonical: "https://sajghar.example.com" },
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Cormorant Garamond (editorial serif) + Plus Jakarta Sans */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
