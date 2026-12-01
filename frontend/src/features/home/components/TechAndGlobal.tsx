import { Box, Container } from '@mantine/core';
import {
  IconArrowRight,
  IconAtom,
  IconWorld,
  IconCheck,
  IconShieldCheck,
  IconPlaneDeparture,
  IconFileCertificate,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/ui/Reveal';

const materialsMatrix = [
  {
    name: 'FKM / Viton® Fluoroelastomer',
    temp: '-20°C to +220°C',
    resistance: 'Hydrocarbons, Fuels & Concentrated Acids',
    tag: 'Petrochemical Grade',
  },
  {
    name: 'Virgin PTFE & Carbon Filled',
    temp: '-200°C to +260°C',
    resistance: 'Universal Chemical Inertness & Cryogenics',
    tag: 'Ultra-Pure / Corrosive',
  },
  {
    name: 'Silicon Carbide (SiC) & Tungsten Carbide',
    temp: 'Up to +350°C',
    resistance: 'Extreme Abrasive Slurry & Cavitation (92 HRC)',
    tag: 'Hard Face Pairing',
  },
  {
    name: 'EPDM (Ethylene Propylene)',
    temp: '-40°C to +150°C',
    resistance: 'Superheated Steam, Caustic CIP & Water Glycols',
    tag: 'Boiler & Steam Service',
  },
  {
    name: 'FDA Platinum-Cured Silicone',
    temp: '-60°C to +230°C',
    resistance: 'Non-Toxic, Sanitary Food & Pharma Media',
    tag: 'FDA 21 CFR Compliant',
  },
  {
    name: 'NBR Nitrile Rubber',
    temp: '-30°C to +120°C',
    resistance: 'Mineral Oils, Grease & Hydraulic Media',
    tag: 'Hydraulic Standard',
  },
];

export function TechAndGlobal() {
  return (
    <Box component="section" className="py-8 sm:py-14 bg-slate-50/60 border-b border-slate-100 overflow-hidden">
      <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Column: Materials Science Matrix (7 cols) */}
          <Reveal className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60 mb-2">
                <IconAtom size={13} />
                <span>Materials Engineering</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                Advanced Metallurgy & Elastomer Science
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 max-w-xl leading-relaxed">
                Every mechanical seal performance envelope is dictated by its face metallurgy and secondary elastomer
                chemistry. We compound and machine precision materials for extreme chemical and thermal stability.
              </p>

              {/* Material Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mt-4 sm:mt-5">
                {materialsMatrix.map((item) => (
                  <div
                    key={item.name}
                    className="p-3 sm:p-4 rounded-xl border border-slate-200/80 bg-white shadow-2xs hover:shadow-md hover:border-emerald-500/40 transition-all duration-200 group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                          {item.tag}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">{item.temp}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-snug">
                        {item.resistance}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 group"
                style={{ textDecoration: 'none' }}
              >
                <span>Explore Seal Compatibility Guide</span>
                <IconArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Global Export & Compliance Infrastructure (5 cols) */}
          <Reveal delay={100} className="lg:col-span-5 flex flex-col">
            <div className="h-full rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-md">
              {/* Subtle ambient graphic lines */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/70 px-2.5 py-1 rounded-md border border-emerald-800/60 mb-2.5">
                  <IconWorld size={13} />
                  <span>Global Supply & Compliance</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  Delivering Zero-Leakage Worldwide
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                  Trusted by heavy industrial operators, pump OEMs, and processing plants across 25+ countries with full
                  traceability and express airfreight logistics.
                </p>

                {/* Key Metric Highlights */}
                <div className="space-y-3 mt-5">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <IconPlaneDeparture size={18} />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white">24-48 Hour Emergency Dispatch</h5>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Rapid air dispatch for critical plant breakdown replacements to minimize operational downtime.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <IconFileCertificate size={18} />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white">Full EN 10204 3.1 Traceability</h5>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Complete raw metallurgy mill test certs, elastomer batch records, and hydro-test certificates.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <IconShieldCheck size={18} />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white">International Standard Compliance</h5>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Engineered strictly to DIN 24960, ISO 3069, API 682, and FDA 21 CFR dimensional guidelines.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 relative z-10 border-t border-slate-800 mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                  style={{ textDecoration: 'none' }}
                >
                  <span>Request International Quote</span>
                  <IconArrowRight size={15} />
                </Link>
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium self-center">
                  <IconCheck size={14} stroke={2.5} />
                  <span>25+ Global Markets</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Box>
  );
}