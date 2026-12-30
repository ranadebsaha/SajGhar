/** @type {import('next').NextConfig} */
const nextConfig = {
  // Clean static export friendly config (works on Vercel out of the box).
  reactStrictMode: true,

  /* Security headers (also silences the Lighthouse CSP / COOP /
     clickjacking notes). CSP is scoped to what this page actually uses:
     self-hosted fonts and images, inline styles from Tailwind/Swiper,
     and the Google Form endpoint the feedback form posts to. */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob:",
              "font-src 'self' data:",
              "connect-src 'self' https://docs.google.com",
              "form-action 'self' https://docs.google.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
