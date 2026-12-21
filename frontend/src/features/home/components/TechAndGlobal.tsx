import { useState } from 'react';
import { IconArrowRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { MaterialRingsIcon } from '../../../components/ui/FigmaIcons';
import { Reveal } from '../../../components/ui/Reveal';

const MATERIALS = [
  {
    name: 'NBR',
    tag: 'High Durability',
    range: '-30°C to +110°C · Mineral Oils & Hydraulic Fluids',
  },
  {
    name: 'FKM (Viton)',
    tag: 'High Temperature',
    range: '-20°C to +220°C · Fuels, Acids & Hydrocarbons',
  },
  {
    name: 'EPDM',
    tag: 'Weather Resistant',
    range: '-40°C to +150°C · Steam, Water & Brake Fluids',
  },
  {
    name: 'PTFE',
    tag: 'Chemical Resistant',
    range: '-200°C to +260°C · Universal Aggressive Chemicals',
  },
  {
    name: 'PU',
    tag: 'High Wear Resistance',
    range: '-35°C to +100°C · Heavy Hydraulic & Abrasion Duty',
  },
  {
    name: 'Silicone',
    tag: 'Food Grade',
    range: '-55°C to +230°C · FDA / USP Class VI Sanitary',
  },
];

export function TechAndGlobal() {
  const [activeMaterial, setActiveMaterial] = useState<string | null>(null);
  const selectedMat = MATERIALS.find((m) => m.name === activeMaterial);

  return (
    <section id="materials" className="relative bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT HALF: TECHNOLOGY & MATERIAL INNOVATION */}
        <div className="lg:col-span-6 px-4 sm:px-8 lg:px-10 py-12 bg-white">
          <Reveal>
            <h2 className="text-[18px] sm:text-[20px] font-bold tracking-[0.01em] text-[#111827]">
              TECHNOLOGY &amp; MATERIAL <span className="text-[#50B861]">INNOVATION</span>
            </h2>

            <p className="text-[13.5px] text-[#000000]/75 leading-[1.6] mt-3">
              Advanced materials. Superior performance.
              <br />
              Engineered for tomorrow.
            </p>

            {/* 3x2 Material Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
              {MATERIALS.map((mat) => {
                const isSelected = activeMaterial === mat.name;
                return (
                  <button
                    key={mat.name}
                    type="button"
                    onClick={() => setActiveMaterial(isSelected ? null : mat.name)}
                    className={`sealox-card text-left rounded-[12px] p-3.5 flex items-center gap-3 cursor-pointer transition-all ${
                      isSelected ? 'border-[#50B861] bg-[#F3FAF5]' : ''
                    }`}
                  >
                    <MaterialRingsIcon className="w-9 h-9 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-[#111827] truncate">
                        {mat.name}
                      </div>
                      <div className="text-[10.5px] text-[#000000]/55 mt-0.5 truncate">
                        {mat.tag}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedMat && (
              <div className="mt-3 px-4 py-2.5 rounded-xl bg-[#EEF8F0] border border-[#50B861]/30 text-xs text-[#155C48] font-medium animate-fade-in-up">
                <span className="font-bold">{selectedMat.name}:</span> {selectedMat.range}
              </div>
            )}

            <div className="mt-6">
              <Link
                to="/products#compatibility-matrix"
                className="sealox-card inline-flex items-center gap-3 h-[52px] px-6 rounded-[12px] text-[#50B861] text-[14px] font-medium no-underline"
              >
                <span>Explore Materials</span>
                <IconArrowRight size={16} stroke={1.8} />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* RIGHT HALF: GLOBAL PRESENCE */}
        <div className="lg:col-span-6 px-4 sm:px-8 lg:px-10 py-12 bg-[#F8F9F9] relative flex flex-col justify-between overflow-hidden">
          <Reveal delay={90} className="relative z-10">
            <h2 className="text-[18px] sm:text-[20px] font-bold tracking-[0.01em] text-[#111827]">
              GLOBAL <span className="text-[#50B861]">PRESENCE</span>
            </h2>
          </Reveal>

          {/* World Map + Hardhat Engineer Visual */}
          <div className="relative my-2 flex items-center justify-center">
            <img
              src="/global_presence_new.jpg"
              alt="Sealox Global Distribution Network and Engineering Leadership"
              className="w-full h-auto max-h-[340px] object-contain rounded-[20px] mix-blend-multiply"
            />
          </div>

          <Reveal delay={140} className="relative z-10 flex flex-col items-start gap-4 mt-2">
            <p className="text-[13.5px] font-medium text-[#111827]/85 max-w-[240px] leading-[1.5]">
              Delivering sealing solutions across the globe.
            </p>
            <Link
              to="/about"
              className="sealox-card inline-flex items-center gap-3 h-[52px] px-6 rounded-[12px] text-[#50B861] text-[14px] font-medium no-underline"
            >
              <span>Our Global Network</span>
              <IconArrowRight size={16} stroke={1.8} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
