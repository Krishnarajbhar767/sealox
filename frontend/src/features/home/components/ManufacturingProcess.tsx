import { useState } from 'react';
import { IconArrowRight } from '@tabler/icons-react';
import { Reveal } from '../../../components/ui/Reveal';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Raw Material',
    description: 'Premium grade raw materials',
    image: '/products/seal-cartridge-studio.jpg',
  },
  {
    step: '02',
    title: 'Compound Mixing',
    description: 'Perfect blend for performance',
    image: '/industry/oil.png',
  },
  {
    step: '03',
    title: 'Tooling & Design',
    description: 'Precision engineered moulds',
    image: '/products/seal-bellows-studio.jpg',
  },
  {
    step: '04',
    title: 'Molding',
    description: 'Advanced compression molding',
    image: '/process/step-04.jpg',
  },
  {
    step: '05',
    title: 'Inspection',
    description: 'Dimensional & visual inspection',
    image: '/products/seal-close-studio.jpg',
  },
  {
    step: '06',
    title: 'Testing',
    description: 'Performance & material testing',
    image: '/products/bv-300-sealox.jpg',
  },
  {
    step: '07',
    title: 'Packaging',
    description: 'Safe & secure packaging',
    image: '/products/seal-open-studio.jpg',
  },
  {
    step: '08',
    title: 'Dispatch',
    description: 'On-time delivery worldwide',
    image: '/industry/marine.png',
  },
];

export function ManufacturingProcess() {
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  return (
    <section id="process" className="py-10 pb-14 bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <Reveal>
          <h2 className="text-[18px] sm:text-[20px] font-bold tracking-[0.01em] text-[#111827] mb-7">
            OUR MANUFACTURING <span className="text-[#50B861]">PROCESS</span>
          </h2>
        </Reveal>

        {/* Horizontal 8-Step Pipeline with Connecting Arrows & Timeline Line */}
        <div className="relative">
          {/* Continuous horizontal track behind pill numbers on desktop */}
          <div
            aria-hidden="true"
            className="hidden xl:block absolute left-10 right-10 top-[116px] h-[2px] bg-slate-200 z-0"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-x-4 gap-y-8 relative z-10">
            {PROCESS_STEPS.map((item, idx) => {
              const isHovered = hoveredStep === item.step;
              return (
                <Reveal key={item.step} delay={idx * 45}>
                  <div
                    onMouseEnter={() => setHoveredStep(item.step)}
                    onMouseLeave={() => setHoveredStep(null)}
                    className="group relative flex flex-col items-center text-center"
                  >
                    {/* Step Image Card */}
                    <div className="relative w-full">
                      <div className="w-full h-[94px] rounded-[12px] overflow-hidden bg-slate-100 border border-slate-200/70 shadow-xs transition-all duration-300 group-hover:shadow-md group-hover:border-[#50B861]/50">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>

                      {/* Inter-step Arrow */}
                      {idx < PROCESS_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden xl:flex absolute -right-3.5 top-1/2 -translate-y-1/2 text-slate-300 z-20"
                        >
                          <IconArrowRight size={13} stroke={2} />
                        </span>
                      )}
                    </div>

                    {/* Green Step Badge Pill (01..08) */}
                    <span
                      className={`mt-3 inline-flex items-center justify-center px-3 py-0.5 rounded-full text-[11px] font-semibold tracking-wider text-white transition-all duration-300 ${
                        isHovered
                          ? 'bg-[#155C48] scale-110 shadow-[0_0_0_4px_rgba(80,184,97,0.22)]'
                          : 'bg-[#50B861]'
                      }`}
                    >
                      {item.step}
                    </span>

                    <h3 className="text-[12.5px] font-semibold text-[#111827] mt-2.5 leading-snug group-hover:text-[#50B861] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[10.5px] text-[#000000]/55 mt-1 leading-[1.4] max-w-[120px]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
