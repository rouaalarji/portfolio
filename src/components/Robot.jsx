// Petit robot en SVG : il salue de la main (bras .arm), cligne des yeux (.eye) et sa lumière pulse (.led).
// Les animations sont définies dans styles.css (section "Robot").
export default function Robot() {
  return (
    <svg viewBox="0 0 100 108" aria-hidden="true">
      {/* antenne */}
      <line x1="50" y1="9" x2="50" y2="21" stroke="#5b3f9e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="7" r="4.5" fill="#c2587f" />
      {/* tête */}
      <rect x="21" y="32" width="5" height="12" rx="2" fill="#c2587f" />
      <rect x="74" y="32" width="5" height="12" rx="2" fill="#c2587f" />
      <rect x="26" y="20" width="48" height="36" rx="12" fill="#5b3f9e" />
      <rect x="31" y="26" width="38" height="24" rx="8" fill="#fff" />
      <circle className="eye" cx="42" cy="37" r="3.2" fill="#1d1a2f" />
      <circle className="eye" cx="58" cy="37" r="3.2" fill="#1d1a2f" />
      <path d="M44 44 Q50 49.5 56 44" stroke="#c2587f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* corps */}
      <rect x="32" y="60" width="36" height="34" rx="10" fill="#efeaf8" stroke="#5b3f9e" strokeWidth="3" />
      <circle className="led" cx="50" cy="76" r="5" fill="#c2587f" />
      <rect x="38" y="94" width="9" height="8" rx="3" fill="#5b3f9e" />
      <rect x="53" y="94" width="9" height="8" rx="3" fill="#5b3f9e" />
      {/* bras gauche (immobile) */}
      <path d="M32 68 Q21 76 23 89" stroke="#5b3f9e" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="23" cy="90" r="4.5" fill="#5b3f9e" />
      {/* bras droit levé : il pivote autour de l'épaule (68, 68) */}
      <g className="arm">
        <path d="M68 68 Q83 60 85 45" stroke="#5b3f9e" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="85" cy="41" r="5.5" fill="#c2587f" />
      </g>
    </svg>
  )
}
