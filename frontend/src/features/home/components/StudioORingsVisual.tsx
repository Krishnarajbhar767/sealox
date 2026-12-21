/**
 * Crisp 3D-shaded studio trio of black elastomer O-rings matching the Figma Product Range card art.
 */
export function StudioORingsVisual({ className = 'w-full h-24' }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 220 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="oringShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#000000" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ringRubber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B3F46" />
          <stop offset="35%" stopColor="#121417" />
          <stop offset="70%" stopColor="#26292E" />
          <stop offset="100%" stopColor="#08090B" />
        </linearGradient>
        <linearGradient id="ringHighlight" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="40%" stopColor="#9CA3AF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Floor contact shadows */}
      <ellipse cx="74" cy="108" rx="52" ry="11" fill="url(#oringShadow)" />
      <ellipse cx="148" cy="108" rx="52" ry="11" fill="url(#oringShadow)" />

      {/* Left Bottom O-Ring */}
      <g transform="translate(74, 82)">
        <ellipse cx="0" cy="0" rx="50" ry="26" stroke="url(#ringRubber)" strokeWidth="14" />
        <ellipse cx="0" cy="-1.5" rx="50" ry="25" stroke="url(#ringHighlight)" strokeWidth="3" />
      </g>

      {/* Right Bottom O-Ring */}
      <g transform="translate(148, 82)">
        <ellipse cx="0" cy="0" rx="50" ry="26" stroke="url(#ringRubber)" strokeWidth="14" />
        <ellipse cx="0" cy="-1.5" rx="50" ry="25" stroke="url(#ringHighlight)" strokeWidth="3" />
      </g>

      {/* Top Center Overlapping O-Ring */}
      <ellipse cx="111" cy="70" rx="48" ry="12" fill="url(#oringShadow)" />
      <g transform="translate(111, 48)">
        <ellipse cx="0" cy="0" rx="52" ry="27" stroke="url(#ringRubber)" strokeWidth="15" />
        <ellipse cx="0" cy="-2" rx="52" ry="26" stroke="url(#ringHighlight)" strokeWidth="3.2" />
      </g>
    </svg>
  );
}
