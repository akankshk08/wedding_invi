/** Gold divider with a lotus-bud centre, drawn in SVG so it is crisp at any size. */
export function Divider({ className = "" }) {
  return (
    <svg className={`divider ${className}`} viewBox="0 0 320 24" aria-hidden="true">
      <defs>
        <linearGradient id="dg" x1="0" x2="1">
          <stop offset="0" stopColor="#D4A64A" stopOpacity="0" />
          <stop offset="0.5" stopColor="#E8C877" />
          <stop offset="1" stopColor="#D4A64A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 12 H130 M190 12 H320" stroke="url(#dg)" strokeWidth="1.2" />
      <circle cx="122" cy="12" r="2" fill="#D4A64A" />
      <circle cx="198" cy="12" r="2" fill="#D4A64A" />
      <path
        d="M160 2 C166 8 168 12 160 22 C152 12 154 8 160 2 Z M160 22 C150 20 142 15 140 9 C148 10 155 14 160 22 Z M160 22 C170 20 178 15 180 9 C172 10 165 14 160 22 Z"
        fill="#D4A64A"
      />
    </svg>
  );
}

/** Phulkari-inspired geometric band (stylised embroidery, not a religious symbol). */
export function PhulkariBand({ className = "" }) {
  return (
    <svg className={`phulkari ${className}`} viewBox="0 0 240 28" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="phul" width="40" height="28" patternUnits="userSpaceOnUse">
          <rect width="40" height="28" fill="#8B1028" />
          <path d="M20 3 L31 14 L20 25 L9 14 Z" fill="#E9A23B" />
          <path d="M20 8 L26 14 L20 20 L14 14 Z" fill="#F5E8D2" />
          <path d="M20 11.5 L22.5 14 L20 16.5 L17.5 14 Z" fill="#176044" />
          <path d="M0 3 L5 8 M0 25 L5 20 M40 3 L35 8 M40 25 L35 20" stroke="#D98291" strokeWidth="1.6" />
        </pattern>
      </defs>
      <rect width="240" height="28" fill="url(#phul)" />
      <rect width="240" height="28" fill="none" stroke="#D4A64A" strokeWidth="2" />
    </svg>
  );
}

/** Ornate gold corner flourish for cards. */
export function Corner({ className = "" }) {
  return (
    <svg className={`corner ${className}`} viewBox="0 0 60 60" aria-hidden="true">
      <path
        d="M2 58 V18 C2 9 9 2 18 2 H58 M8 58 V22 C8 14 14 8 22 8 H58 M16 30 C16 22 22 16 30 16 C26 22 22 26 16 30 Z"
        fill="none"
        stroke="#D4A64A"
        strokeWidth="1.4"
      />
      <circle cx="16" cy="16" r="2.2" fill="#D4A64A" />
    </svg>
  );
}
