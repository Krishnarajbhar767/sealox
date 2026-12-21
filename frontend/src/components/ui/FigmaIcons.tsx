import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function PressureGaugeIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} {...props}>
      <circle cx="24" cy="18" r="10" stroke="#50B861" strokeWidth="1.7" />
      <path d="M24 18l4.5-4.5" stroke="#50B861" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="18" r="2" fill="#50B861" />
      <path d="M18 14.5l1.5 1.5M30 14.5l-1.5 1.5M24 10v2" stroke="#50B861" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 28v5M12 36h24M10 32v8M38 32v8M16 33h16v6H16z" stroke="#50B861" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ThermometerIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} {...props}>
      <path
        d="M20 10a4 4 0 1 1 8 0v18.2a7 7 0 1 1-8 0V10Z"
        stroke="#50B861"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="34" r="3" fill="#50B861" />
      <path d="M24 16v15" stroke="#50B861" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M31 12h4M31 17h3M31 22h4" stroke="#50B861" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function GearMaterialIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} {...props}>
      <path
        d="M24 15.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Z"
        stroke="#50B861"
        strokeWidth="1.7"
      />
      <circle cx="24" cy="24" r="4" stroke="#50B861" strokeWidth="1.5" />
      <path
        d="M24 6v4.5M24 37.5V42M6 24h4.5M37.5 24H42M11.3 11.3l3.2 3.2M33.5 33.5l3.2 3.2M36.7 11.3l-3.2 3.2M14.5 33.5l-3.2 3.2"
        stroke="#50B861"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CustomSolutionChipIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} {...props}>
      <rect x="15" y="15" width="18" height="18" rx="4" stroke="#50B861" strokeWidth="1.7" />
      <circle cx="24" cy="24" r="3.5" stroke="#50B861" strokeWidth="1.5" />
      <path
        d="M20 15V9M28 15V9M20 33v6M28 33v6M15 20H9M15 28H9M33 20h6M33 28h6"
        stroke="#50B861"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="8" r="1.5" fill="#50B861" />
      <circle cx="28" cy="8" r="1.5" fill="#50B861" />
      <circle cx="8" cy="20" r="1.5" fill="#50B861" />
      <circle cx="40" cy="28" r="1.5" fill="#50B861" />
    </svg>
  );
}

export function SealFinderLoupeIcon({ className = 'w-6 h-6', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} {...props}>
      <circle cx="13" cy="13" r="7.5" stroke="#50B861" strokeWidth="1.6" />
      <circle cx="13" cy="13" r="3" stroke="#50B861" strokeWidth="1.4" />
      <path d="M18.5 18.5 26 26" stroke="#50B861" strokeWidth="2" strokeLinecap="round" />
      <circle cx="25.5" cy="9" r="2" stroke="#50B861" strokeWidth="1.3" />
    </svg>
  );
}

export function EngineerHeadsetIcon({ className = 'w-6 h-6', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} {...props}>
      <path
        d="M8 17v-2a8 8 0 1 1 16 0v2"
        stroke="#50B861"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect x="6" y="15" width="3.5" height="6" rx="1.5" stroke="#50B861" strokeWidth="1.6" />
      <rect x="22.5" y="15" width="3.5" height="6" rx="1.5" stroke="#50B861" strokeWidth="1.6" />
      <path d="M24 21v2a3 3 0 0 1-3 3h-4" stroke="#50B861" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16" cy="26" r="1.5" fill="#50B861" />
    </svg>
  );
}

export function ProductsGridIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} {...props}>
      <rect x="7" y="7" width="11" height="11" rx="2.5" stroke="#50B861" strokeWidth="1.8" />
      <rect x="22" y="7" width="11" height="11" rx="2.5" stroke="#50B861" strokeWidth="1.8" />
      <rect x="7" y="22" width="11" height="11" rx="2.5" stroke="#50B861" strokeWidth="1.8" />
      <rect x="22" y="22" width="11" height="11" rx="2.5" stroke="#50B861" strokeWidth="1.8" />
    </svg>
  );
}

export function HappyClientsIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 40" fill="none" className={className} {...props}>
      <circle cx="24" cy="13" r="4.5" stroke="#50B861" strokeWidth="1.7" />
      <path d="M16 29c0-4 3.6-7 8-7s8 3 8 7" stroke="#50B861" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12.5" cy="16" r="3.5" stroke="#50B861" strokeWidth="1.5" />
      <path d="M6.5 28.5c0-3 2.5-5.5 6-5.5" stroke="#50B861" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="35.5" cy="16" r="3.5" stroke="#50B861" strokeWidth="1.5" />
      <path d="M41.5 28.5c0-3-2.5-5.5-6-5.5" stroke="#50B861" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ExperienceBriefcaseIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} {...props}>
      <rect x="7" y="13" width="26" height="19" rx="3" stroke="#50B861" strokeWidth="1.7" />
      <path d="M15 13v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke="#50B861" strokeWidth="1.7" />
      <path d="M7 20h18" stroke="#50B861" strokeWidth="1.5" />
      <path
        d="M32 20c3.5 0 6 1.5 6 4.5 0 4-3 6.8-6 8.5-3-1.7-6-4.5-6-8.5 0-3 2.5-4.5 6-4.5Z"
        fill="#FFFFFF"
        stroke="#50B861"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function IsoBadgeIcon({ className = 'w-10 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 56 32" fill="none" className={className} {...props}>
      <text
        x="28"
        y="24"
        textAnchor="middle"
        fill="#50B861"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="1"
      >
        ISO
      </text>
    </svg>
  );
}

export function FactoryIndustryIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} {...props}>
      <path
        d="M6 33V19l8 4v-4l8 4v-4l6 3v11H6Z"
        stroke="#50B861"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M29 22V10h5v23h-6" stroke="#50B861" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M11 27h3M17 27h3M23 27h3" stroke="#50B861" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M29 7c1.5-2 4-2 5 0" stroke="#50B861" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function ClipboardAppIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} {...props}>
      <rect x="8" y="8" width="18" height="24" rx="2.5" stroke="#50B861" strokeWidth="1.6" />
      <path d="M13 15h8M13 20h8M13 25h5" stroke="#50B861" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="27" cy="25" r="5.5" fill="#FFFFFF" stroke="#50B861" strokeWidth="1.6" />
      <circle cx="27" cy="24" r="1.8" stroke="#50B861" strokeWidth="1.3" />
    </svg>
  );
}

export function MaterialLayersIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} {...props}>
      <path d="M20 8 33 14.5 20 21 7 14.5 20 8Z" stroke="#50B861" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M7 20.5 20 27l13-6.5" stroke="#50B861" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 26.5 20 33l13-6.5" stroke="#50B861" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AiSparklesIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} {...props}>
      <path
        d="M20 7l2.7 8.3L31 18l-8.3 2.7L20 29l-2.7-8.3L9 18l8.3-2.7L20 7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M33 27l1.2 3.8L38 32l-3.8 1.2L33 37l-1.2-3.8L28 32l3.8-1.2L33 27Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="33" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function MaterialRingsIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} {...props}>
      <ellipse cx="17" cy="27" rx="10" ry="6.5" stroke="#50B861" strokeWidth="1.8" />
      <ellipse cx="17" cy="27" rx="5.5" ry="3.2" stroke="#50B861" strokeWidth="1.5" />
      <ellipse cx="31" cy="27" rx="10" ry="6.5" stroke="#50B861" strokeWidth="1.8" />
      <ellipse cx="31" cy="27" rx="5.5" ry="3.2" stroke="#50B861" strokeWidth="1.5" />
      <ellipse cx="24" cy="18" rx="10" ry="6.5" fill="#FFFFFF" stroke="#50B861" strokeWidth="1.8" />
      <ellipse cx="24" cy="18" rx="5.5" ry="3.2" stroke="#50B861" strokeWidth="1.5" />
    </svg>
  );
}

export function TechResourceDocIcon({ className = 'w-9 h-9', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} {...props}>
      <path
        d="M11 7h15l7 7v23a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
        stroke="#50B861"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M26 7v7h7" stroke="#50B861" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="21" cy="19" r="3" stroke="#50B861" strokeWidth="1.4" />
      <path d="M16 26.5c0-2.2 2.2-3.5 5-3.5s5 1.3 5 3.5" stroke="#50B861" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14 32h14" stroke="#50B861" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ValvePartGasketIcon({ className = 'w-11 h-11', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 56 48" fill="none" className={className} {...props}>
      <ellipse cx="28" cy="16" rx="17" ry="8" stroke="#50B861" strokeWidth="1.7" />
      <ellipse cx="28" cy="16" rx="9" ry="4" stroke="#50B861" strokeWidth="1.5" />
      <path d="M11 16v12c0 4.4 7.6 8 17 8s17-3.6 17-8V16" stroke="#50B861" strokeWidth="1.7" />
      <path d="M11 22c0 4.4 7.6 8 17 8s17-3.6 17-8" stroke="#50B861" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="16" cy="16" r="1.4" fill="#50B861" />
      <circle cx="28" cy="21" r="1.4" fill="#50B861" />
      <circle cx="40" cy="16" r="1.4" fill="#50B861" />
      <circle cx="28" cy="11" r="1.4" fill="#50B861" />
    </svg>
  );
}

export function ApplicationFlaskIcon({ className = 'w-11 h-11', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 52" fill="none" className={className} {...props}>
      <path
        d="M21 10h6M22 10v9l-9 17a3 3 0 0 0 2.6 4.5h16.8A3 3 0 0 0 35 36l-9-17v-9"
        stroke="#50B861"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 32c3-2 6 2 9 0s5-1 7 0" stroke="#50B861" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="22" cy="36" r="1.3" fill="#50B861" />
      <circle cx="27" cy="34" r="1" fill="#50B861" />
      <path d="M35 22h5v16a2 2 0 0 1-2 2h-4" stroke="#50B861" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PdfRedBadgeIcon({ className = 'w-12 h-14', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 50 62" fill="none" className={className} {...props}>
      <path d="M6 2h26l14 14v40a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Z" fill="#EF2B2D" />
      <path d="M32 2v10a4 4 0 0 0 4 4h10L32 2Z" fill="#B91C1C" />
      <text
        x="24"
        y="44"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="13"
      >
        PDF
      </text>
    </svg>
  );
}

export function CadPurpleBadgeIcon({ className = 'w-12 h-14', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 50 62" fill="none" className={className} {...props}>
      <path d="M6 2h26l14 14v40a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Z" fill="#9333EA" />
      <path d="M32 2v10a4 4 0 0 0 4 4h10L32 2Z" fill="#6B21A8" />
      <rect x="11" y="31" width="26" height="16" rx="3" stroke="#FFFFFF" strokeWidth="1.8" />
      <text
        x="24"
        y="43"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="10"
      >
        CAD
      </text>
    </svg>
  );
}

export function SizeRangeArrowIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} {...props}>
      <rect x="6" y="6" width="28" height="28" rx="4" stroke="#50B861" strokeWidth="1.7" />
      <path d="M13 27 27 13M27 13h-7M27 13v7M13 27h7M13 27v-7" stroke="#50B861" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
