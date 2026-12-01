import { Box, Container } from '@mantine/core';
import {
  IconArrowRight,
  IconHeadset,
  IconFileDescription,
  IconDownload,
  IconPhone,
  IconMail,
  IconFileText,
  IconDimensions,
  IconCheck,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/ui/Reveal';

export function ResourcesAndCta() {
  return (
    <Box component="section" className="py-8 sm:py-14 bg-white overflow-hidden">
      <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
        {/* Main High-Impact Engineering Consultation Banner */}
        <Reveal>
          <div className="rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white p-5 sm:p-8 lg:p-10 relative overflow-hidden shadow-lg">
            {/* Subtle Ambient Decorative Light */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left Content (8 cols) */}
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 border border-emerald-700/80 text-emerald-300 text-xs font-semibold tracking-wide uppercase mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Technical Consultation & Custom Engineering
                </span>

                <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
                  Need a Custom Mechanical Seal or Rapid Emergency Replacement?
                </h2>

                <p className="text-slate-300 text-sm sm:text-base mt-2.5 leading-relaxed max-w-2xl">
                  Our application engineering team reviews your exact operating parameters—fluid chemistry, shaft diameter,
                  operating pressure, and rotary speed—to design and fabricate guaranteed zero-leakage solutions.
                </p>

                {/* Consultation Features List */}
                <div className="flex flex-wrap items-center gap-4 pt-3.5 text-xs sm:text-sm text-slate-200 font-medium">
                <div className="flex items-center gap-1.5">
                  <IconCheck size={16} className="text-emerald-400" stroke={2.5} />
                  <span>24-Hour Drawing Turnaround</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck size={16} className="text-emerald-400" stroke={2.5} />
                  <span>DIN 24960 & API 682 Compliance</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck size={16} className="text-emerald-400" stroke={2.5} />
                  <span>Custom Tooling & Face Lapping</span>
                </div>
              </div>
            </div>

            {/* Right Action Trigger Box (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm tracking-wide transition-all shadow-md active:scale-95 text-center"
                style={{ textDecoration: 'none' }}
              >
                <IconHeadset size={18} />
                <span>Talk to Seal Specialist</span>
                <IconArrowRight size={16} />
              </Link>

              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2 text-xs">
                <a
                  href="tel:+919664988493"
                  className="flex items-center gap-2 text-slate-200 hover:text-emerald-400 transition-colors"
                  style={{ textDecoration: 'none' }}
                >
                  <IconPhone size={15} className="text-emerald-400" />
                  <span className="font-semibold">+91 96649 88493</span>
                  <span className="text-[11px] text-slate-400">(Direct Engineering Desk)</span>
                </a>

                <a
                  href="mailto:salessealox@gmail.com"
                  className="flex items-center gap-2 text-slate-200 hover:text-emerald-400 transition-colors"
                  style={{ textDecoration: 'none' }}
                >
                  <IconMail size={15} className="text-emerald-400" />
                  <span className="font-semibold">salessealox@gmail.com</span>
                </a>
              </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Technical Resources Strip */}
        <Reveal delay={100}>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {/* Resource 1: Catalog */}
          <a
            href="/SEALOX CATALOG 2026 PRINT.pdf"
            download="SEALOX CATALOG 2026 PRINT.pdf"
            className="flex items-start gap-4 p-5 rounded-2xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-md hover:border-emerald-500/40 transition-all duration-200 group"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <IconFileDescription size={24} stroke={1.8} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  2026 Master Catalog
                </h4>
                <IconDownload size={14} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-snug">
                Complete technical specifications, dimensional charts, and operating limits in PDF.
              </p>
              <span className="inline-block text-[11px] font-semibold text-emerald-700 mt-2">
                Download PDF (Print Ready) →
              </span>
            </div>
          </a>

          {/* Resource 2: CAD Models */}
          <Link
            to="/contact"
            className="flex items-start gap-4 p-5 rounded-2xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-md hover:border-emerald-500/40 transition-all duration-200 group"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <IconDimensions size={24} stroke={1.8} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  2D & 3D CAD Drawings
                </h4>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-snug">
                Request STEP/IGES 3D models and DWG dimensional cross-sections for plant design.
              </p>
              <span className="inline-block text-[11px] font-semibold text-emerald-700 mt-2">
                Request Engineering CAD Files →
              </span>
            </div>
          </Link>

          {/* Resource 3: Fluid & Material Guide */}
          <Link
            to="/products"
            className="flex items-start gap-4 p-5 rounded-2xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-md hover:border-emerald-500/40 transition-all duration-200 group"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <IconFileText size={24} stroke={1.8} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  Material Tolerance Guide
                </h4>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-snug">
                Chemical resistance ratings for Viton, PTFE, Silicon Carbide, and Hastelloy-C.
              </p>
              <span className="inline-block text-[11px] font-semibold text-emerald-700 mt-2">
                View Fluid Compatibility Table →
              </span>
            </div>
          </Link>
        </div>
        </Reveal>
      </Container>
    </Box>
  );
}