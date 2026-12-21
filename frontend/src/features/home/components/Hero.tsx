import { useState } from 'react';
import { Modal } from '@mantine/core';
import {
  IconArrowRight,
  IconCheck,
  IconDownload,
  IconPlayerPlayFilled,
  IconShieldCheck,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { AnimatedCounter } from '../../../components/ui/AnimatedCounter';
import {
  CustomSolutionChipIcon,
  EngineerHeadsetIcon,
  ExperienceBriefcaseIcon,
  GearMaterialIcon,
  HappyClientsIcon,
  IsoBadgeIcon,
  PressureGaugeIcon,
  ProductsGridIcon,
  SealFinderLoupeIcon,
  ThermometerIcon,
} from '../../../components/ui/FigmaIcons';

const RIGHT_SIDE_FEATURES = [
  {
    title: 'High Pressure',
    subtitle: 'Upto 1000 Bar',
    Icon: PressureGaugeIcon,
  },
  {
    title: 'Temperature',
    subtitle: '200° C to 280° C',
    Icon: ThermometerIcon,
  },
  {
    title: 'Premium Materials',
    subtitle: 'Global Standard',
    Icon: GearMaterialIcon,
  },
  {
    title: 'Custom Solutions',
    subtitle: 'Tailor Made Seals',
    Icon: CustomSolutionChipIcon,
  },
];

const MANUFACTURING_HIGHLIGHTS = [
  {
    step: '01',
    title: '5-Axis CNC Machining & Metallurgy',
    metric: '±0.002 mm Tolerance',
    detail:
      'SS316L, Hastelloy-C, and Silicon Carbide components turned and ground in climate-controlled cells.',
  },
  {
    step: '02',
    title: 'Optical Flatness Diamond Lapping',
    metric: '< 2 Helium Light Bands',
    detail:
      'Rotary and stationary seal faces undergo multi-stage diamond lapping and monochromatic optical inspection.',
  },
  {
    step: '03',
    title: '100% Hydrostatic & Dynamic Run-Test',
    metric: 'API 682 / DIN 24960',
    detail:
      'Every seal assembly is pressure-tested on dynamic run-test rigs prior to laser serialization.',
  },
];

export function Hero() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const scrollToSealFinder = () => {
    document.getElementById('seal-finder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative bg-white pt-6 pb-10 sm:pt-8 sm:pb-12 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Main Hero Row: Left Copy + Center Studio Rings + Right 4 Telemetry Badges */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* LEFT: Eyebrow + PRECISION THAT PERFORMS. + Subtitle */}
          <div className="lg:col-span-4 relative z-20 animate-fade-in-up">
            <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.06em] text-[#50B861] mb-4">
              ENGINEERED TO SEAL. BUILT TO PERFORM.
            </p>

            <h1 className="font-display text-[42px] sm:text-[54px] xl:text-[60px] font-bold tracking-[-0.02em] leading-[1.06] text-[#0D1117]">
              PRECISION
              <br />
              THAT
              <br />
              <span className="text-[#50B861]">PERFORMS.</span>
            </h1>

            <p className="mt-5 text-[14px] sm:text-[15px] text-[#000000]/65 leading-[1.65] max-w-[390px]">
              High-performance sealing solutions engineered for extreme conditions and
              mission-critical applications.
            </p>
          </div>

          {/* CENTER: 5-Ring Hero Studio Visual with Subtle Radar Orbit */}
          <div
            className="lg:col-span-5 relative flex items-center justify-center animate-fade-in-up"
            style={{ animationDelay: '90ms' }}
          >
            <div className="relative w-full max-w-[680px] flex items-center justify-center">
              {/* Subtle rotating engineering reticle behind the seal assembly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[410px] sm:h-[410px] rounded-full border border-dashed border-[#50B861]/20 animate-orbit-slow"
              />
              <img
                src="/hero_image.png"
                alt="Sealox Precision Multi-Stage Mechanical Seal Assembly"
                className="relative z-10 w-full h-auto max-h-[340px] sm:max-h-[430px] object-contain mix-blend-multiply transition-transform duration-700 hover:scale-[1.02] animate-float-gentle"
              />
            </div>
          </div>

          {/* RIGHT: 4 Stacked Feature Cards (High Pressure, Temperature, Premium Materials, Custom Solutions) */}
          <div
            className="lg:col-span-3 flex flex-col gap-3.5 relative z-20 animate-fade-in-up"
            style={{ animationDelay: '160ms' }}
          >
            {RIGHT_SIDE_FEATURES.map((feat, idx) => {
              const IconComp = feat.Icon;
              return (
                <div
                  key={feat.title}
                  className="group flex items-center gap-4 p-2.5 pr-4 rounded-2xl bg-white/80 hover:bg-white border border-transparent hover:border-[#50B861]/25 hover:shadow-[0_12px_30px_-10px_rgba(21,92,72,0.14)] transition-all duration-300"
                  style={{ animationDelay: `${160 + idx * 55}ms` }}
                >
                  <div className="w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-full bg-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.1)] border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#50B861]/30">
                    <IconComp className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[15px] font-semibold text-[#111827] leading-tight group-hover:text-[#155C48] transition-colors">
                      {feat.title}
                    </div>
                    <div className="text-[12.5px] text-[#000000]/60 mt-1">{feat.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hero Action Buttons + Video/Download Row */}
        <div
          className="mt-6 lg:-mt-2 flex flex-col xl:flex-row xl:items-center justify-between gap-6 relative z-20 animate-fade-in-up"
          style={{ animationDelay: '220ms' }}
        >
          {/* 3 Primary CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/products"
              className="sealox-btn-gradient inline-flex items-center justify-center gap-3 h-[54px] px-7 rounded-[12px] text-white text-[14.5px] font-medium no-underline"
            >
              <span>Explore Products</span>
              <IconArrowRight size={17} stroke={2} />
            </Link>

            <button
              type="button"
              onClick={scrollToSealFinder}
              className="sealox-card inline-flex items-center justify-center gap-3 h-[54px] px-6 rounded-[12px] text-[#111827] text-[14.5px] font-medium cursor-pointer"
            >
              <SealFinderLoupeIcon className="w-6 h-6 shrink-0" />
              <span>Seal Finder</span>
            </button>

            <Link
              to="/contact"
              className="sealox-card inline-flex items-center justify-center gap-3 h-[54px] px-6 rounded-[12px] text-[#111827] text-[14.5px] font-medium no-underline"
            >
              <EngineerHeadsetIcon className="w-6 h-6 shrink-0" />
              <span>Talk to Engineer</span>
            </Link>
          </div>

          {/* Watch Video + Download Product Catalogue */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="group flex items-center gap-3.5 bg-transparent border-0 p-0 cursor-pointer text-left"
            >
              <span className="relative w-[52px] h-[52px] rounded-full bg-white shadow-[0_8px_24px_-4px_rgba(0,0,0,0.12)] border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <span className="animate-pulse-ring absolute inset-0 rounded-full border border-[#50B861]/60" />
                <IconPlayerPlayFilled size={20} className="text-[#50B861] ml-0.5" />
              </span>
              <span>
                <span className="block text-[14px] font-semibold text-[#111827] group-hover:text-[#50B861] transition-colors">
                  Watch Video
                </span>
                <span className="block text-[11.5px] text-[#000000]/55 mt-0.5">
                  See How We Make It
                </span>
              </span>
            </button>

            <a
              href="/SEALOX CATALOG 2026 PRINT.pdf"
              download="SEALOX CATALOG 2026 PRINT.pdf"
              className="group flex items-center gap-3.5 no-underline text-left"
            >
              <span className="w-[52px] h-[52px] rounded-full bg-white shadow-[0_8px_24px_-4px_rgba(0,0,0,0.12)] border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#50B861]/40">
                <IconDownload size={22} className="text-[#50B861]" stroke={1.9} />
              </span>
              <span>
                <span className="block text-[14px] font-semibold text-[#111827] group-hover:text-[#50B861] transition-colors">
                  Download
                </span>
                <span className="block text-[11.5px] text-[#000000]/55 mt-0.5">
                  Product Catalogue
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Bottom 4 Stats Strip Container (500+ Products, 1000+ Happy Clients, 10+ Years Experience, ISO 9001:2015 Certified) */}
        <div
          className="mt-10 animate-fade-in-up"
          style={{ animationDelay: '280ms' }}
        >
          <div className="max-w-[970px] rounded-[18px] bg-white border border-slate-100 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.08)] px-5 py-4 sm:px-7 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Stat 1 */}
            <div className="flex items-center gap-3.5 group">
              <div className="w-[60px] h-[60px] rounded-full bg-white shadow-[0_6px_18px_-4px_rgba(0,0,0,0.09)] border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <ProductsGridIcon className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[18px] sm:text-[20px] font-semibold text-[#111827] leading-tight">
                  <AnimatedCounter target={500} suffix="+" />
                </div>
                <div className="text-[12.5px] text-[#000000]/60 mt-0.5">Products</div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-3.5 group">
              <div className="w-[60px] h-[60px] rounded-full bg-white shadow-[0_6px_18px_-4px_rgba(0,0,0,0.09)] border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <HappyClientsIcon className="w-8 h-8" />
              </div>
              <div>
                <div className="text-[18px] sm:text-[20px] font-semibold text-[#111827] leading-tight">
                  <AnimatedCounter target={1000} suffix="+" />
                </div>
                <div className="text-[12.5px] text-[#000000]/60 mt-0.5">Happy Clients</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-3.5 group">
              <div className="w-[60px] h-[60px] rounded-full bg-white shadow-[0_6px_18px_-4px_rgba(0,0,0,0.09)] border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <ExperienceBriefcaseIcon className="w-8 h-8" />
              </div>
              <div>
                <div className="text-[18px] sm:text-[20px] font-semibold text-[#111827] leading-tight">
                  <AnimatedCounter target={10} suffix="+" />
                </div>
                <div className="text-[12.5px] text-[#000000]/60 mt-0.5">Years Experience</div>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-3.5 group">
              <div className="w-[60px] h-[60px] rounded-full bg-white shadow-[0_6px_18px_-4px_rgba(0,0,0,0.09)] border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <IsoBadgeIcon className="w-9 h-7" />
              </div>
              <div>
                <div className="text-[18px] sm:text-[20px] font-semibold text-[#111827] leading-tight">
                  ISO
                </div>
                <div className="text-[12.5px] text-[#000000]/60 mt-0.5">9001:2015 Certified</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manufacturing Video Tour Modal */}
      <Modal
        opened={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        title={
          <div className="flex items-center gap-2 font-semibold text-[#111827]">
            <IconShieldCheck size={20} className="text-[#50B861]" />
            <span>See How We Make It — Sealox Precision Facility</span>
          </div>
        }
        size="lg"
        radius="lg"
        centered
      >
        <div className="space-y-4">
          <div className="rounded-xl bg-[#0D1117] text-white p-5 flex flex-col sm:flex-row items-center gap-5">
            <img
              src="/products/seal-cartridge-studio.jpg"
              alt="Sealox CNC Manufacturing"
              className="w-28 h-28 rounded-xl object-cover shrink-0 border border-white/10"
            />
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#50B861]/20 text-[#50B861] text-[11px] font-semibold uppercase tracking-wider mb-2">
                ISO 9001:2015 Facility
              </span>
              <h3 className="text-base font-semibold">
                End-to-End Vertical Seal Manufacturing
              </h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                From raw metallurgy &amp; 5-axis CNC turning to optical flatness diamond lapping
                (&lt; 2 helium light bands) and 100% hydrostatic run-testing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {MANUFACTURING_HIGHLIGHTS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100"
              >
                <span className="w-7 h-7 rounded-full bg-[#50B861] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111827]">{item.title}</span>
                    <span className="text-[11px] font-mono-tech text-[#155C48] font-semibold">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#155C48] font-medium">
              <IconCheck size={15} className="text-[#50B861]" />
              100% Serialized Traceability
            </span>
            <Link
              to="/contact"
              onClick={() => setVideoModalOpen(false)}
              className="sealox-btn-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-xs font-medium no-underline"
            >
              <span>Book Plant Tour / RFQ</span>
              <IconArrowRight size={14} />
            </Link>
          </div>
        </div>
      </Modal>
    </section>
  );
}
