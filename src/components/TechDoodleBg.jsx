function DoodlePatterns() {
  return (
    <defs>
      <pattern
        id="tech-doodle-pattern"
        width="220"
        height="220"
        patternUnits="userSpaceOnUse"
      >
        {/* Terminal prompt >_ */}
        <g
          transform="translate(22 26) rotate(-8)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="0" y="0" width="32" height="24" rx="4" />
          <path d="M7 9l4 3-4 3" />
          <path d="M15 15h7" />
        </g>

        {/* Padlock (Vault / Security) */}
        <g
          transform="translate(128 20) rotate(10)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="0" y="10" width="20" height="16" rx="3" />
          <path d="M5 10V6a5 5 0 0 1 10 0v4" />
          <circle cx="10" cy="18" r="1.5" />
        </g>

        {/* Curly braces { } */}
        <text
          x="76"
          y="108"
          fill="currentColor"
          fontFamily="monospace"
          fontSize="20"
          fontWeight="600"
          transform="rotate(-12 86 102)"
        >
          {"{ }"}
        </text>

        {/* Key */}
        <g
          transform="translate(164 98) rotate(-18)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="7" cy="7" r="5" />
          <path d="M12 7h15" />
          <path d="M22 7v4M26 7v3" />
        </g>

        {/* Shield */}
        <g
          transform="translate(26 142) rotate(7)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2l9 4v6c0 5.5-3.8 10.3-9 12-5.2-1.7-9-6.5-9-12V6l9-4z" />
          <path d="M8.5 12l2.5 2.5 4.5-4.5" />
        </g>

        {/* Node / Network graph */}
        <g
          transform="translate(122 154) rotate(-6)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        >
          <circle cx="6" cy="14" r="3.5" />
          <circle cx="20" cy="5" r="3.5" />
          <circle cx="26" cy="21" r="3.5" />
          <path d="M9 12l8-5M9.5 15.5l13 4.5M21 8.5l3.5 9" />
        </g>

        {/* Subtle code slash </> */}
        <text
          x="178"
          y="58"
          fill="currentColor"
          fontFamily="monospace"
          fontSize="14"
          transform="rotate(14 186 54)"
        >
          {"</>"}
        </text>

        <circle cx="68" cy="52" r="1.5" fill="currentColor" />
        <circle cx="104" cy="186" r="1.5" fill="currentColor" />
        <circle cx="196" cy="162" r="1.5" fill="currentColor" />
      </pattern>

      <pattern
        id="ooo-doodle-pattern"
        width="220"
        height="220"
        patternUnits="userSpaceOnUse"
      >
        {/* Camera frame */}
        <g
          transform="translate(26 28) rotate(-8)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="0" y="5" width="28" height="20" rx="4" />
          <path d="M8 5l2-3h8l2 3" />
          <circle cx="14" cy="15" r="4.5" />
        </g>

        {/* Film strip */}
        <g
          transform="translate(136 28) rotate(12)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="0" y="0" width="26" height="20" rx="2" />
          <path d="M6 0v20M20 0v20M0 6h6M0 14h6M20 6h6M20 14h6" />
        </g>

        {/* Viewfinder corners */}
        <g
          transform="translate(80 96) rotate(-6)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M0 6V0h6M20 0h6v6M26 16v6h-6M6 22H0v-6" />
          <path d="M13 8v6M10 11h6" />
        </g>

        {/* Play / cut mark */}
        <g
          transform="translate(162 114) rotate(8)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="11" />
          <polygon points="10,7.5 17,12 10,16.5" />
        </g>

        {/* Aperture */}
        <g
          transform="translate(34 150) rotate(10)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
        </g>

        {/* Timeline waveform */}
        <g
          transform="translate(124 166) rotate(-5)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M2 10v4M7 6v12M12 3v18M17 7v10M22 9v6M27 5v14" />
        </g>

        <circle cx="88" cy="48" r="1.5" fill="currentColor" />
        <circle cx="188" cy="186" r="1.5" fill="currentColor" />
      </pattern>
    </defs>
  );
}

export function TechDoodleBg({ mode = "work" }) {
  const patternFill =
    mode === "personal"
      ? "url(#ooo-doodle-pattern)"
      : "url(#tech-doodle-pattern)";

  return (
    <div className="tech-doodle-bg" aria-hidden="true">
      {/* Subtle ambient accent wash along outer left/right viewport edges */}
      <div className="edge-glow-wash" />

      {/* Neutral subtle base doodles */}
      <svg
        className="doodle-svg doodle-base"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <DoodlePatterns />
        <rect width="100%" height="100%" fill={patternFill} />
      </svg>

      {/* Glowing accent doodles that ramp up from middle toward left & right */}
      <svg
        className="doodle-svg doodle-glow"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <rect width="100%" height="100%" fill={patternFill} />
      </svg>
    </div>
  );
}
