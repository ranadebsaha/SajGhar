/**
 * BrandLogo - minimalist luxury SG monogram.
 * Antique-gold hairline arch enclosing serif "SG" initials, paired with the
 * SAJ GHAR wordmark. variant="light" for light backgrounds (sindoor initials),
 * variant="dark" for dark backgrounds (alabaster initials).
 */
export default function BrandLogo({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const dark = variant === "dark";
  const initials = dark ? "#FBF8F3" : "#5A1824";
  const wordmark = dark ? "text-ivory" : "text-espresso";
  const subtitle = dark ? "text-gold" : "text-taupe";

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 58"
        className="h-11 w-auto shrink-0"
        role="img"
        aria-label="Saj Ghar monogram"
      >
        {/* Double hairline arch frame */}
        <path
          d="M24 2.5 C35 2.5 44.5 11 44.5 23 V55.5 H3.5 V23 C3.5 11 13 2.5 24 2.5 Z"
          fill="none"
          stroke="#B8925A"
          strokeWidth="1.4"
        />
        <path
          d="M24 6.5 C33 6.5 40.5 13.5 40.5 23.5 V51.5 H7.5 V23.5 C7.5 13.5 15 6.5 24 6.5 Z"
          fill="none"
          stroke="#B8925A"
          strokeWidth="0.7"
          opacity="0.65"
        />
        {/* Intertwined serif initials */}
        <text
          x="17.5"
          y="38"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="21"
          fontWeight="600"
          fill={initials}
        >
          S
        </text>
        <text
          x="30"
          y="38"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="21"
          fontWeight="600"
          fill={dark ? "#B8925A" : initials}
          opacity="0.92"
        >
          G
        </text>
        {/* Small gold diamond */}
        <path d="M24 42.5 L26 45 L24 47.5 L22 45 Z" fill="#B8925A" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[19px] font-semibold uppercase tracking-[0.28em] ${wordmark}`}
        >
          Saj&nbsp;Ghar
        </span>
        <span
          className={`mt-[5px] text-[7.5px] font-semibold uppercase tracking-[0.3em] ${subtitle}`}
        >
          Ladies Parlour &amp; Salon
        </span>
      </span>
    </span>
  );
}
