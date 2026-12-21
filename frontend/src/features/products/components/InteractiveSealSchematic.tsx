import { useState } from 'react';
import type { SealComponent } from '../productData';

interface InteractiveSealSchematicProps {
  components: SealComponent[];
  activeCode: number | null;
  onSelectCode: (code: number | null) => void;
  productName: string;
}

const CALLOUT_POSITIONS: Record<number, { x: number; y: number; lx: number; ly: number }> = {
  1: { x: 175, y: 118, lx: 110, ly: 52 },
  2: { x: 255, y: 92, lx: 255, ly: 38 },
  3: { x: 225, y: 122, lx: 190, ly: 42 },
  4: { x: 318, y: 118, lx: 330, ly: 44 },
  5: { x: 356, y: 118, lx: 415, ly: 50 },
  6: { x: 374, y: 100, lx: 455, ly: 96 },
  7: { x: 132, y: 148, lx: 78, ly: 104 },
  8: { x: 298, y: 152, lx: 315, ly: 248 },
  21: { x: 388, y: 150, lx: 445, ly: 238 },
};

/**
 * Crisp vector cross-section mechanical seal diagram with interactive callout hotspots (1-8 & 21)
 * synchronized with the Seal Components & Part Number Codes table.
 */
export function InteractiveSealSchematic({
  components,
  activeCode,
  onSelectCode,
  productName,
}: Readonly<InteractiveSealSchematicProps>) {
  const [hovered, setHovered] = useState<number | null>(null);
  const current = hovered ?? activeCode;
  const activeComponent = components.find((c) => c.code === current);

  return (
    <div className="w-full h-full flex flex-col justify-between bg-[#060D1A] text-white rounded-xl p-4 sm:p-5 border border-slate-800 relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div>
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.14em] text-emerald-400 font-semibold">
            Interactive Cross-Section Schematic
          </span>
          <h4 className="text-xs sm:text-sm font-bold text-white truncate max-w-[320px]">
            {productName}
          </h4>
        </div>
        <span className="text-[10px] font-mono-tech text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/10">
          Hover / Tap Callout
        </span>
      </div>

      <svg
        viewBox="0 0 520 275"
        className="w-full h-auto max-h-[260px] select-none"
        role="img"
        aria-label={`Interactive cross-section schematic for ${productName}`}
      >
        <defs>
          <pattern id="grid-tech" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="0.7"
            />
          </pattern>
          <linearGradient id="shaft-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        <rect width="520" height="275" fill="url(#grid-tech)" rx="8" />

        {/* Centerline & Rotary Shaft */}
        <rect x="45" y="155" width="430" height="36" fill="url(#shaft-grad)" rx="3" />
        <line
          x1="35"
          y1="173"
          x2="485"
          y2="173"
          stroke="#50B861"
          strokeWidth="1"
          strokeDasharray="6 4"
          opacity="0.6"
        />
        <text x="55" y="177" fill="#E2E8F0" fontSize="9" fontFamily="JetBrains Mono, monospace">
          ROTARY SHAFT AXIS
        </text>

        {/* 7: Drive Collar / Retaining Ring */}
        <rect
          x="115"
          y="134"
          width="34"
          height="22"
          rx="2"
          fill={current === 7 ? '#50B861' : '#475569'}
          stroke="#94A3B8"
          strokeWidth="1"
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(7)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(7)}
        />

        {/* 1: Elastomer Bellow */}
        <path
          d="M 149 154 L 149 114 Q 168 106 184 116 L 198 124 L 198 154 Z"
          fill={current === 1 ? '#50B861' : '#1E293B'}
          stroke="#64748B"
          strokeWidth="1.5"
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(1)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(1)}
        />

        {/* 2: SS Casing */}
        <path
          d="M 198 92 L 302 92 L 302 108 L 214 108 L 214 148 L 198 148 Z"
          fill={current === 2 ? '#50B861' : '#94A3B8'}
          stroke="#CBD5E1"
          strokeWidth="1"
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(2)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(2)}
        />

        {/* 3: Helical / Wave Spring */}
        <path
          d="M 218 114 L 228 134 L 238 114 L 248 134 L 258 114 L 268 134 L 278 114"
          fill="none"
          stroke={current === 3 ? '#50B861' : '#E2E8F0'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(3)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(3)}
        />

        {/* 4: Rotary Seal Face */}
        <rect
          x="296"
          y="104"
          width="38"
          height="46"
          rx="2"
          fill={current === 4 ? '#50B861' : '#334155'}
          stroke="#E2E8F0"
          strokeWidth="1.2"
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(4)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(4)}
        />

        {/* 8: SS Corner Ring */}
        <rect
          x="286"
          y="144"
          width="24"
          height="11"
          rx="1.5"
          fill={current === 8 ? '#50B861' : '#CBD5E1'}
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(8)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(8)}
        />

        {/* 5: Stationary Seat */}
        <rect
          x="336"
          y="102"
          width="36"
          height="48"
          rx="2"
          fill={current === 5 ? '#50B861' : '#475569'}
          stroke="#E2E8F0"
          strokeWidth="1.2"
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(5)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(5)}
        />

        {/* 6: Stationary Packing / O-Ring */}
        <ellipse
          cx="374"
          cy="104"
          rx="7"
          ry="9"
          fill={current === 6 ? '#50B861' : '#0F172A'}
          stroke="#22C55E"
          strokeWidth="1.5"
          className="transition-colors cursor-pointer"
          onMouseEnter={() => setHovered(6)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelectCode(6)}
        />

        {/* Stuffing Box / Gland Housing Outline */}
        <path
          d="M 378 86 L 420 86 L 420 152 L 378 152 Z"
          fill="rgba(148,163,184,0.16)"
          stroke="#475569"
          strokeWidth="1"
        />

        {/* Dynamic Numbered Callouts */}
        {components.map((comp) => {
          const pos = CALLOUT_POSITIONS[comp.code];
          if (!pos) return null;
          const isActive = current === comp.code;
          return (
            <g
              key={comp.code}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(comp.code)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelectCode(comp.code === activeCode ? null : comp.code)}
            >
              <line
                x1={pos.x}
                y1={pos.y}
                x2={pos.lx}
                y2={pos.ly}
                stroke={isActive ? '#50B861' : '#64748B'}
                strokeWidth={isActive ? '1.8' : '1'}
                strokeDasharray={isActive ? undefined : '2 2'}
              />
              <circle
                cx={pos.lx}
                cy={pos.ly}
                r={isActive ? 13 : 11}
                fill={isActive ? '#50B861' : '#0F172A'}
                stroke={isActive ? '#FFFFFF' : '#50B861'}
                strokeWidth="1.5"
              />
              <text
                x={pos.lx}
                y={pos.ly + 3.5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {comp.code}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active Part Info Bar */}
      <div className="mt-2 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
        {activeComponent ? (
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-mono-tech font-bold">
              #{activeComponent.code}
            </span>
            <span className="font-semibold text-white">{activeComponent.name}</span>
          </div>
        ) : (
          <span className="text-slate-400">
            Select any numbered callout (#1–#8) or row in the parts list below to inspect.
          </span>
        )}
      </div>
    </div>
  );
}
