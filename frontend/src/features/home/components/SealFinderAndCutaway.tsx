import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from '@mantine/core';
import {
  IconArrowRight,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconSparkles,
} from '@tabler/icons-react';
import {
  AiSparklesIcon,
  ClipboardAppIcon,
  FactoryIndustryIcon,
  MaterialLayersIcon,
  PressureGaugeIcon,
  ThermometerIcon,
} from '../../../components/ui/FigmaIcons';
import { useProducts } from '../../../api/productsApi';
import { Reveal } from '../../../components/ui/Reveal';

const STEP_OPTIONS = {
  industry: ['Oil & Gas', 'Chemical', 'Pharmaceutical', 'Power Plant', 'Marine', 'Automotive'],
  application: [
    'Centrifugal Pump',
    'Rotary Compressor',
    'Chemical Agitator',
    'High-Pressure Valve',
    'Hydraulic Cylinder',
  ],
  pressure: ['Up to 10 Bar', '10 – 40 Bar', '40 – 150 Bar', '150 – 600 Bar', 'Up to 1000 Bar'],
  temperature: ['-20°C to +120°C', '-40°C to +200°C', 'Up to +280°C', 'Cryogenic (-200°C)'],
  material: ['NBR', 'FKM (Viton)', 'EPDM', 'PTFE', 'SS316 / SiC'],
};

const SEAL_COMPONENTS = [
  {
    id: 1,
    name: 'Shaft Seal',
    subtitle: 'High pressure shaft sealing',
    detail: 'Balanced mechanical & lip shaft seals engineered for zero leakage at up to 25 m/s.',
    slug: 'close-stock-type-elastomer-unbalanced-seal',
    hotspot: { x: 43, y: 50 },
  },
  {
    id: 2,
    name: 'O-Ring',
    subtitle: 'Static & dynamic sealing',
    detail: 'Precision molded FKM, PTFE, and EPDM O-rings for housing and flange joints.',
    slug: 'open-type-elastomer-unbalanced-seal',
    hotspot: { x: 25, y: 31 },
  },
  {
    id: 3,
    name: 'Bearing Seal',
    subtitle: 'Protects bearings from contamination',
    detail: 'Labyrinth & elastomer bearing isolators preventing moisture and particulate ingress.',
    slug: 'single-cartridge-balanced-seal',
    hotspot: { x: 64, y: 42 },
  },
  {
    id: 4,
    name: 'Piston Seal',
    subtitle: 'Ensures leak-free performance',
    detail: 'Low-friction PTFE-energized piston rings for high-pressure reciprocating chambers.',
    slug: 'ptfe-wedge-chemical-process-seal',
    hotspot: { x: 52, y: 63 },
  },
  {
    id: 5,
    name: 'Wiper Seal',
    subtitle: 'Keeps contaminants out',
    detail: 'Double-lip polyurethane & Viton scraper seals protecting dynamic shaft surfaces.',
    slug: 'welded-metal-bellows-high-temp-seal',
    hotspot: { x: 76, y: 50 },
  },
];

const EQUIPMENT_SLIDES = [
  { name: 'Rotary Compressor', code: 'CMP-800' },
  { name: 'Centrifugal Pump', code: 'PMP-450' },
  { name: 'Reactor Agitator', code: 'AGT-320' },
  { name: 'Process Valve Assembly', code: 'BV-300' },
];

export function SealFinderAndCutaway() {
  const { products } = useProducts();

  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<string | null>(null);
  const [selectedPressure, setSelectedPressure] = useState<string | null>(null);
  const [selectedTemp, setSelectedTemp] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [showAiResult, setShowAiResult] = useState(false);

  const [activeSealId, setActiveSealId] = useState<number>(1);
  const [equipmentIdx, setEquipmentIdx] = useState<number>(0);

  const activeSeal =
    SEAL_COMPONENTS.find((c) => c.id === activeSealId) ?? SEAL_COMPONENTS[0];

  const aiRecommendedProduct = useMemo(() => {
    if (products.length === 0) {
      return null;
    }

    const keywords = [
      selectedMaterial,
      selectedIndustry,
      selectedApplication,
      selectedPressure,
      selectedTemp,
    ]
      .filter((v): v is string => Boolean(v))
      .map((v) => v.toLowerCase());

    let best = products[0];
    let bestScore = -1;

    for (const candidate of products) {
      const haystack = [
        candidate.name,
        candidate.subtitle,
        candidate.category,
        candidate.description,
        ...(candidate.applications ?? []),
        ...(candidate.secondarySealMaterials ?? []),
      ]
        .join(' ')
        .toLowerCase();

      const score = keywords.reduce((acc, kw) => {
        const tokens = kw.split(/[\s/&()-]+/).filter((t) => t.length >= 2);
        return acc + tokens.filter((t) => haystack.includes(t)).length;
      }, 0);

      if (score > bestScore) {
        bestScore = score;
        best = candidate;
      }
    }

    return {
      name: best.name,
      subtitle: best.subtitle || best.category || 'Precision Engineered Seal',
      image: best.image,
      href: `/products/${best.slug}`,
      matchScore: bestScore > 0 ? `${Math.min(99.5, 92 + bestScore * 1.5).toFixed(1)}% Match` : 'Top Match',
    };
  }, [products, selectedIndustry, selectedApplication, selectedPressure, selectedTemp, selectedMaterial]);

  const finderSteps = [
    {
      id: 'industry',
      title: '1.Industry',
      placeholder: 'Select Industry',
      value: selectedIndustry,
      options: STEP_OPTIONS.industry,
      onSelect: setSelectedIndustry,
      Icon: FactoryIndustryIcon,
    },
    {
      id: 'application',
      title: '2.Application',
      placeholder: 'Select Application',
      value: selectedApplication,
      options: STEP_OPTIONS.application,
      onSelect: setSelectedApplication,
      Icon: ClipboardAppIcon,
    },
    {
      id: 'pressure',
      title: '3.Pressure',
      placeholder: 'Select Pressure',
      value: selectedPressure,
      options: STEP_OPTIONS.pressure,
      onSelect: setSelectedPressure,
      Icon: PressureGaugeIcon,
    },
    {
      id: 'temp',
      title: '4.Temperature',
      placeholder: 'Select Temperature',
      value: selectedTemp,
      options: STEP_OPTIONS.temperature,
      onSelect: setSelectedTemp,
      Icon: ThermometerIcon,
    },
    {
      id: 'material',
      title: '5.Material',
      placeholder: 'Select Material',
      value: selectedMaterial,
      options: STEP_OPTIONS.material,
      onSelect: setSelectedMaterial,
      Icon: MaterialLayersIcon,
    },
  ];

  return (
    <section id="seal-finder" className="relative bg-white pt-4">
      {/* PART A: FIND THE RIGHT SEAL IN 30 SECONDS */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 relative z-20">
        <Reveal>
          <div className="rounded-[20px] bg-white border border-slate-100 shadow-[0_14px_40px_-12px_rgba(0,0,0,0.08)] p-5 sm:p-7">
            <h2 className="text-[17px] sm:text-[19px] font-bold tracking-[0.01em] text-[#111827] mb-5">
              FIND THE <span className="text-[#50B861]">RIGHT SEAL IN 30 SECONDS</span>
            </h2>

            <div className="flex flex-col xl:flex-row items-stretch xl:items-center gap-2.5">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 items-center">
                {finderSteps.map((step, idx) => {
                  const IconComp = step.Icon;
                  return (
                    <div key={step.id} className="flex items-center gap-1 min-w-0">
                      <Menu shadow="lg" radius="md" width={210} position="bottom-start">
                        <Menu.Target>
                          <button
                            type="button"
                            className={`flex-1 min-w-0 text-left rounded-[12px] bg-white border px-2.5 py-3.5 flex items-center gap-2.5 transition-all duration-200 cursor-pointer shadow-[0_6px_20px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_26px_-8px_rgba(80,184,97,0.22)] ${
                              step.value
                                ? 'border-[#50B861]/60 bg-[#F4FBF6]'
                                : 'border-slate-100 hover:border-[#50B861]/35'
                            }`}
                          >
                            <IconComp className="w-7 h-7 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <div className="text-[12.5px] font-semibold text-[#111827] whitespace-nowrap">
                                {step.title}
                              </div>
                              <div
                                className={`text-[10.5px] whitespace-nowrap mt-0.5 ${
                                  step.value ? 'text-[#155C48] font-medium' : 'text-slate-400'
                                }`}
                              >
                                {step.value ?? step.placeholder}
                              </div>
                            </div>
                          </button>
                        </Menu.Target>

                        <Menu.Dropdown p={6}>
                          {step.options.map((opt) => (
                            <Menu.Item
                              key={opt}
                              onClick={() => {
                                step.onSelect(opt);
                                setShowAiResult(true);
                              }}
                              rightSection={
                                step.value === opt ? (
                                  <IconCheck size={14} className="text-[#50B861]" />
                                ) : null
                              }
                              style={{
                                fontSize: '13px',
                                borderRadius: '8px',
                                fontWeight: step.value === opt ? 600 : 500,
                                color: step.value === opt ? '#155C48' : '#1F2937',
                                backgroundColor: step.value === opt ? '#EEF8F0' : undefined,
                              }}
                            >
                              {opt}
                            </Menu.Item>
                          ))}
                        </Menu.Dropdown>
                      </Menu>

                      {idx < finderSteps.length - 1 && (
                        <IconChevronRight
                          size={15}
                          className="hidden lg:block text-[#111827] shrink-0"
                          stroke={2.4}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <IconChevronRight
                size={15}
                className="hidden xl:block text-[#111827] shrink-0"
                stroke={2.4}
              />

              {/* AI Recommended Gradient Button */}
              <button
                type="button"
                onClick={() => setShowAiResult((v) => !v)}
                className="sealox-btn-gradient rounded-[12px] px-5 py-4 min-w-[200px] flex items-center justify-center gap-3 text-white cursor-pointer border-0 shrink-0"
              >
                <AiSparklesIcon className="w-7 h-7 text-white shrink-0" />
                <div className="text-left">
                  <div className="text-[14px] font-semibold leading-tight">AI Recommended</div>
                  <div className="text-[11px] text-white/85 mt-0.5">Best Seal Match</div>
                </div>
              </button>
            </div>

            {/* Expandable Live AI Match Panel */}
            {showAiResult && (
              aiRecommendedProduct ? (
                <div className="mt-5 pt-5 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 animate-fade-in-up">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-16 h-16 rounded-xl bg-[#F8F9FA] border border-slate-100 p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={aiRecommendedProduct.image}
                        alt={aiRecommendedProduct.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF8F0] text-[#155C48] text-[10.5px] font-semibold">
                        <IconSparkles size={12} className="text-[#50B861]" />
                        <span>{aiRecommendedProduct.matchScore}</span>
                      </div>
                      <div className="text-[15px] font-semibold text-[#111827] mt-1 truncate">
                        {aiRecommendedProduct.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {aiRecommendedProduct.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      to={aiRecommendedProduct.href}
                      className="sealox-btn-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-white text-xs font-medium no-underline"
                    >
                      <span>View Specification</span>
                      <IconArrowRight size={14} />
                    </Link>
                    <Link
                      to="/contact"
                      className="sealox-card inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[#111827] text-xs font-medium no-underline"
                    >
                      <span>Request Quote</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mt-5 pt-5 border-t border-slate-100 text-center text-xs text-slate-500">
                  No active products loaded from the backend yet. Please try again shortly or contact our engineering team.
                </div>
              )
            )}
          </div>
        </Reveal>
      </div>

      {/* PART B: WHERE OUR SEALS WORK (Soft #F7F8F7 Band) */}
      <div className="bg-[#F7F8F7] mt-8 pt-10 pb-12 border-y border-slate-100">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LEFT COLUMN: Title + Subtitle + CTA + Carousel Controls */}
            <Reveal className="lg:col-span-3 space-y-5">
              <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111827]">
                WHERE OUR
                <br />
                <span className="text-[#50B861]">SEALS WORK</span>
              </h2>

              <p className="text-[13.5px] text-[#000000]/65 leading-[1.6] max-w-[240px]">
                Click on any component to discover the right sealing solution for that application.
              </p>

              <Link
                to="/products"
                className="sealox-card inline-flex items-center gap-3 h-[52px] px-6 rounded-[12px] text-[#111827] text-[14px] font-medium no-underline"
              >
                <span>Explore Applications</span>
                <IconArrowRight size={16} stroke={1.8} />
              </Link>

              {/* Carousel Controls (<  • • • •  >) */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  aria-label="Previous equipment"
                  onClick={() =>
                    setEquipmentIdx(
                      (i) => (i - 1 + EQUIPMENT_SLIDES.length) % EQUIPMENT_SLIDES.length
                    )
                  }
                  className="w-9 h-9 rounded-full bg-white border border-[#50B861]/50 text-[#50B861] flex items-center justify-center hover:bg-[#50B861] hover:text-white transition-all cursor-pointer shadow-xs"
                >
                  <IconChevronLeft size={17} />
                </button>

                <div className="flex items-center gap-1.5 px-1">
                  {EQUIPMENT_SLIDES.map((eq, idx) => (
                    <button
                      key={eq.code}
                      type="button"
                      aria-label={eq.name}
                      onClick={() => setEquipmentIdx(idx)}
                      className={`h-2 rounded-full border-0 transition-all cursor-pointer ${
                        equipmentIdx === idx
                          ? 'w-5 bg-[#50B861]'
                          : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Next equipment"
                  onClick={() => setEquipmentIdx((i) => (i + 1) % EQUIPMENT_SLIDES.length)}
                  className="w-9 h-9 rounded-full bg-white border border-[#50B861]/50 text-[#50B861] flex items-center justify-center hover:bg-[#50B861] hover:text-white transition-all cursor-pointer shadow-xs"
                >
                  <IconChevronRight size={17} />
                </button>
              </div>
            </Reveal>

            {/* CENTER COLUMN: Precision 3D-Styled Interactive Cutaway Compressor / Pump Assembly */}
            <Reveal delay={80} className="lg:col-span-6">
              <div className="relative rounded-2xl p-2 sm:p-4 flex flex-col items-center justify-center">
                <div className="relative w-full max-w-[680px]">
                  <CutawayCompressorSvg
                    activeId={activeSealId}
                    onSelect={setActiveSealId}
                    equipmentName={EQUIPMENT_SLIDES[equipmentIdx].name}
                  />

                  {/* Interactive Pulsing Numbered Hotspots 1–5 */}
                  {SEAL_COMPONENTS.map((comp) => {
                    const isActive = activeSealId === comp.id;
                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => setActiveSealId(comp.id)}
                        aria-label={`Select ${comp.name}`}
                        style={{
                          left: `${comp.hotspot.x}%`,
                          top: `${comp.hotspot.y}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-semibold text-xs flex items-center justify-center cursor-pointer transition-all duration-300 border-2 ${
                          isActive
                            ? 'bg-[#50B861] text-white border-white scale-115 shadow-[0_0_0_6px_rgba(80,184,97,0.28)] z-20'
                            : 'bg-white/95 text-[#155C48] border-[#50B861] hover:scale-110 shadow-md z-10'
                        }`}
                      >
                        {comp.id}
                      </button>
                    );
                  })}
                </div>

                {/* Live Component Callout Pill */}
                <div className="mt-3 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-center gap-2 text-xs">
                  <span className="font-semibold text-[#50B861]">
                    #{activeSeal.id} {activeSeal.name}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="text-slate-600">{activeSeal.detail}</span>
                  <Link
                    to={`/products/${activeSeal.slug}`}
                    className="text-[#155C48] font-semibold hover:underline no-underline ml-1"
                  >
                    Inspect →
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* RIGHT COLUMN: 1–5 Component Selector Card + View All(12) */}
            <Reveal delay={140} className="lg:col-span-3">
              <div className="rounded-[16px] bg-white border border-slate-100 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.08)] overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {SEAL_COMPONENTS.map((comp) => {
                    const isActive = activeSealId === comp.id;
                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => setActiveSealId(comp.id)}
                        className={`w-full text-left px-4 py-3.5 flex items-center gap-3.5 transition-all duration-200 cursor-pointer border-0 ${
                          isActive ? 'bg-[#F2FAF4]' : 'bg-white hover:bg-slate-50/70'
                        }`}
                      >
                        <span
                          className={`w-11 h-11 rounded-full flex items-center justify-center text-[17px] font-semibold shrink-0 transition-all duration-200 border ${
                            isActive
                              ? 'bg-[#50B861] text-white border-[#50B861] shadow-sm'
                              : 'bg-white text-[#50B861] border-[#50B861]/45'
                          }`}
                        >
                          {comp.id}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-[14px] font-semibold leading-tight ${
                              isActive ? 'text-[#155C48]' : 'text-[#111827]'
                            }`}
                          >
                            {comp.name}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1 truncate">
                            {comp.subtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <Link
                  to="/products"
                  className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100 text-[13.5px] font-medium text-[#50B861] hover:bg-[#F4FBF6] transition-colors no-underline"
                >
                  <span>View All(12)</span>
                  <IconArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CutawayCompressorSvg({
  activeId,
  onSelect,
  equipmentName,
}: Readonly<{
  activeId: number;
  onSelect: (id: number) => void;
  equipmentName: string;
}>) {
  return (
    <svg
      viewBox="0 0 740 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.12)]"
      role="img"
      aria-label={`${equipmentName} cutaway diagram`}
    >
      <defs>
        <linearGradient id="steelOuter" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F1F3F5" />
          <stop offset="30%" stopColor="#D1D5DB" />
          <stop offset="65%" stopColor="#9CA3AF" />
          <stop offset="100%" stopColor="#E5E7EB" />
        </linearGradient>
        <linearGradient id="steelShaft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E5E7EB" />
          <stop offset="35%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#9CA3AF" />
          <stop offset="100%" stopColor="#4B5563" />
        </linearGradient>
        <linearGradient id="cutawayCavity" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1F2937" />
          <stop offset="50%" stopColor="#374151" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
        <linearGradient id="copperAccent" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      {/* Floor shadow */}
      <ellipse cx="370" cy="390" rx="280" ry="20" fill="#000000" fillOpacity="0.1" />

      {/* Top Flange Port */}
      <rect x="275" y="42" width="76" height="44" rx="4" fill="url(#steelOuter)" stroke="#9CA3AF" />
      <rect x="258" y="34" width="110" height="14" rx="4" fill="url(#steelOuter)" stroke="#9CA3AF" />

      {/* Main Outer Metallic Casing */}
      <path
        d="M110 105 L200 84 L510 84 L625 128 L625 302 L510 342 L200 342 L110 322 Z"
        fill="url(#steelOuter)"
        stroke="#9CA3AF"
        strokeWidth="1.5"
      />

      {/* Mounting Feet */}
      <rect x="175" y="334" width="78" height="44" rx="4" fill="url(#steelOuter)" stroke="#9CA3AF" />
      <rect x="465" y="334" width="84" height="44" rx="4" fill="url(#steelOuter)" stroke="#9CA3AF" />

      {/* Left Front Circular Flange */}
      <ellipse cx="115" cy="213" rx="46" ry="118" fill="url(#steelOuter)" stroke="#6B7280" strokeWidth="2" />
      <ellipse cx="115" cy="213" rx="30" ry="76" fill="#4B5563" stroke="#9CA3AF" />
      <ellipse cx="115" cy="213" rx="18" ry="44" fill="#1F2937" />

      {/* Dark Cutaway Chamber */}
      <path
        d="M185 112 L520 112 L585 148 L585 278 L520 314 L185 314 Z"
        fill="url(#cutawayCavity)"
        stroke="#6B7280"
        strokeWidth="1.5"
      />

      {/* Internal Copper/Bronze Stator Baffles */}
      <rect x="215" y="116" width="240" height="16" rx="2" fill="url(#copperAccent)" />
      <rect x="215" y="294" width="240" height="16" rx="2" fill="url(#copperAccent)" />
      <rect x="245" y="142" width="18" height="142" rx="2" fill="url(#steelOuter)" />
      <rect x="345" y="138" width="22" height="150" rx="2" fill="url(#steelOuter)" />
      <rect x="445" y="142" width="18" height="142" rx="2" fill="url(#steelOuter)" />

      {/* Central Precision Rotating Shaft */}
      <rect x="115" y="186" width="490" height="54" rx="6" fill="url(#steelShaft)" />
      <rect x="285" y="176" width="140" height="74" rx="6" fill="url(#steelShaft)" stroke="#6B7280" />

      {/* Green Interactive Seal Elements */}
      {/* 1: Shaft Seal */}
      <rect
        x="306"
        y="168"
        width="16"
        height="90"
        rx="4"
        fill={activeId === 1 ? '#22C55E' : '#50B861'}
        className="cursor-pointer transition-opacity hover:opacity-90"
        onClick={() => onSelect(1)}
      />
      {/* 2: O-Ring */}
      <rect
        x="178"
        y="112"
        width="14"
        height="34"
        rx="7"
        fill={activeId === 2 ? '#22C55E' : '#50B861'}
        className="cursor-pointer"
        onClick={() => onSelect(2)}
      />
      <rect
        x="178"
        y="280"
        width="14"
        height="34"
        rx="7"
        fill={activeId === 2 ? '#22C55E' : '#50B861'}
        className="cursor-pointer"
        onClick={() => onSelect(2)}
      />
      {/* 3: Bearing Seal */}
      <rect
        x="466"
        y="164"
        width="16"
        height="98"
        rx="4"
        fill={activeId === 3 ? '#22C55E' : '#50B861'}
        className="cursor-pointer"
        onClick={() => onSelect(3)}
      />
      {/* 4: Piston Seal */}
      <rect
        x="375"
        y="256"
        width="20"
        height="32"
        rx="4"
        fill={activeId === 4 ? '#22C55E' : '#50B861'}
        className="cursor-pointer"
        onClick={() => onSelect(4)}
      />
      {/* 5: Wiper Seal */}
      <rect
        x="554"
        y="174"
        width="16"
        height="78"
        rx="4"
        fill={activeId === 5 ? '#22C55E' : '#50B861'}
        className="cursor-pointer"
        onClick={() => onSelect(5)}
      />
    </svg>
  );
}
