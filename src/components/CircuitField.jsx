function CircuitField() {
  return (
    <svg
      className="circuit-field"
      viewBox="0 0 600 600"
      preserveAspectRatio="xMinYMin meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="beamGradient" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
          <stop offset="45%" stopColor="#a855f7" stopOpacity="0.55" />
          <stop offset="80%" stopColor="#f0abfc" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="beamCore" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <filter id="circuitGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="beamBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Estela de luz diagonal */}
      <path d="M470 -20 L-20 470" stroke="url(#beamGradient)" strokeWidth="46" filter="url(#beamBlur)" />
      <path d="M430 -20 L-20 430" stroke="url(#beamGradient)" strokeWidth="10" opacity="0.8" />
      <path d="M430 -20 L-20 430" stroke="url(#beamCore)" strokeWidth="2.5" />

      {/* Pistas de circuito */}
      <g
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#circuitGlow)"
      >
        <path d="M390 -20 L-20 390" opacity="0.9" />
        <path d="M360 -20 L180 160 L120 160" />
        <path d="M335 -20 L150 165 L150 215 L110 255" opacity="0.8" />
        <path d="M305 -20 L170 115 L100 115" />
        <path d="M275 -20 L185 70 L130 70" opacity="0.7" />
        <path d="M245 -20 L-20 245" opacity="0.55" />
        <path d="M210 -20 L90 100 L90 150 L-20 260" opacity="0.45" />
      </g>
      <g fill="#0b0d2a" stroke="#22d3ee" strokeWidth="2" filter="url(#circuitGlow)">
        <circle cx="120" cy="160" r="5" />
        <circle cx="110" cy="255" r="4.5" />
        <circle cx="100" cy="115" r="5" />
        <circle cx="130" cy="70" r="4" />
      </g>
    </svg>
  );
}

export default CircuitField;
