import { Box, Container } from '@mantine/core';
import { IconCpu, IconSparkles } from '@tabler/icons-react';
import { Reveal } from '../../../components/ui/Reveal';

const pipelineStages = [
  {
    step: '01',
    title: 'Metallurgy & Polymer Selection',
    subtitle: 'Raw Stock Verification',
    description:
      'Virgin fluoroelastomers (Viton), PTFE compounds, Hastelloy-C, and SS 316L verified with optical emission spectrometry.',
    badge: 'Virgin Resins • Batch QA',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    step: '02',
    title: 'Precision CNC & EDM Machining',
    subtitle: 'Micro-Tolerance Tooling',
    description:
      'High-speed multi-axis CNC lathe machining and wire-cut EDM delivering mould cavities and seal faces within ±0.005mm.',
    badge: 'Tolerance: ±0.005mm',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    step: '03',
    title: 'Optical Metrology & Helium QA',
    subtitle: 'Zero-Leakage Assurance',
    description:
      'Optical flat helium interferometry verifies seal face flatness to 2 light bands, followed by static hydrostatic pressure validation.',
    badge: '2 Light Bands • 100% Tested',
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    step: '04',
    title: 'Cleanroom Packaging & Logistics',
    subtitle: 'Global MTR Certification',
    description:
      'Dust-free nitrogen-flushed barrier packaging with full EN 10204 3.1 Material Test Reports and batch laser engraving.',
    badge: 'EN 10204 3.1 MTR • Air Dispatch',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600&h=400',
  },
];

export function ManufacturingProcess() {
  return (
    <Box component="section" className="py-8 sm:py-14 bg-white border-b border-slate-100 overflow-hidden">
      <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal>
          <div className="text-left sm:text-center max-w-2xl sm:mx-auto mb-5 sm:mb-9">
            <div className="flex items-center justify-between sm:justify-center gap-2 mb-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
                <IconCpu size={13} />
                <span>Manufacturing Excellence</span>
              </div>
              <span className="text-[11px] font-medium text-slate-400 sm:hidden">
                Swipe stages →
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
              Our Precision Engineering Pipeline
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              From certified raw metallurgy to computerized optical metrology, every Sealox unit undergoes a rigorous
              four-stage zero-defect manufacturing protocol.
            </p>
          </div>
        </Reveal>

        {/* 4-Stage Modern Pipeline Cards (Horizontal snap-scroll on mobile, 2/4-col grid on sm/lg) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 touch-scroll sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible sm:pb-0">
          {pipelineStages.map((stage, idx) => (
            <Reveal key={stage.step} delay={idx * 60} className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <div className="h-full flex flex-col rounded-2xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-lg hover:border-emerald-500/40 transition-all duration-300 p-4 sm:p-5 group relative">
                {/* Step Counter Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200/70 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    {stage.step}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {stage.subtitle}
                  </span>
                </div>

                {/* Image Frame */}
                <div className="h-32 sm:h-36 rounded-xl overflow-hidden mb-3 bg-slate-100 relative border border-slate-100">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-base font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {stage.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed flex-1">
                  {stage.description}
                </p>

                {/* Spec Badge */}
                <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                  <IconSparkles size={13} className="shrink-0" />
                  <span>{stage.badge}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Box>
  );
}