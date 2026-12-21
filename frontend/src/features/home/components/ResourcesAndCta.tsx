import { useState } from 'react';
import { Modal } from '@mantine/core';
import { IconArrowRight, IconDownload, IconFileCheck } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { TechResourceDocIcon } from '../../../components/ui/FigmaIcons';
import { Reveal } from '../../../components/ui/Reveal';

const RESOURCE_CARDS = [
  {
    title: 'Technical Articles',
    subtitle: 'Industry insights & best practices',
    summary:
      'Deep-dive whitepapers on API 682 seal flush plans, fugitive emission control, and Silicon Carbide tribology.',
  },
  {
    title: 'CAD Downloads',
    subtitle: '3D Models & 2D Drawings',
    summary:
      'Download native STEP, IGES, and 2D DWG mounting envelope drawings for BV-300 valves and cartridge seals.',
  },
  {
    title: 'Datasheets',
    subtitle: 'Product & Material Datasheets',
    summary:
      'Complete 2026 Sealox Engineering Catalog with pressure-temperature curves, elastomer compatibility, and torque tables.',
    isDownload: true,
  },
  {
    title: 'Installation Guides',
    subtitle: 'Step-by-step Installation',
    summary:
      'Field-ready commissioning checklists, shaft runout tolerances, and gland bolt torquing sequences.',
  },
  {
    title: 'Video Tutorials',
    subtitle: 'Learn from experts',
    summary:
      'Guided visual walkthroughs on cartridge seal setting clips, elastomer replacement, and hydrostatic testing.',
  },
  {
    title: 'FAQs',
    subtitle: 'Answers to common questions',
    summary:
      'Quick answers on lead times, custom OEM dimensions, API/DIN interchangeability, and global dispatch.',
  },
];

export function ResourcesAndCta() {
  const [selectedResource, setSelectedResource] = useState<(typeof RESOURCE_CARDS)[number] | null>(
    null
  );

  return (
    <section id="resources" className="bg-[#F7F8F7] py-12 border-b border-slate-100">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT 8 COLS: TECHNOLOGY RESOURCES HUB */}
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="text-[18px] sm:text-[20px] font-bold tracking-[0.01em] text-[#111827] mb-6">
                TECHNOLOGY <span className="text-[#50B861]">RESOURCES HUB</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {RESOURCE_CARDS.map((card, idx) => (
                <Reveal key={card.title} delay={idx * 40} className="flex">
                  {card.isDownload ? (
                    <a
                      href="/SEALOX CATALOG 2026 PRINT.pdf"
                      download="SEALOX CATALOG 2026 PRINT.pdf"
                      className="sealox-card group w-full rounded-[12px] px-2.5 py-4 flex flex-col items-center text-center no-underline"
                    >
                      <TechResourceDocIcon className="w-9 h-9 mb-3 transition-transform duration-300 group-hover:scale-110" />
                      <h3 className="text-[12px] font-semibold text-[#111827] leading-tight group-hover:text-[#50B861] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-[10px] text-[#000000]/55 mt-1.5 leading-[1.35]">
                        {card.subtitle}
                      </p>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedResource(card)}
                      className="sealox-card group w-full rounded-[12px] px-2.5 py-4 flex flex-col items-center text-center cursor-pointer"
                    >
                      <TechResourceDocIcon className="w-9 h-9 mb-3 transition-transform duration-300 group-hover:scale-110" />
                      <h3 className="text-[12px] font-semibold text-[#111827] leading-tight group-hover:text-[#50B861] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-[10px] text-[#000000]/55 mt-1.5 leading-[1.35]">
                        {card.subtitle}
                      </p>
                    </button>
                  )}
                </Reveal>
              ))}
            </div>
          </div>

          {/* RIGHT 4 COLS: NEED AN ENGINEERING SOLUTION? */}
          <div className="lg:col-span-4 lg:pl-4">
            <Reveal delay={100}>
              <h2 className="text-[18px] sm:text-[20px] font-bold leading-[1.3] text-[#111827]">
                NEED AN ENGINEERING
                <br />
                <span className="text-[#50B861]">SOLUTION?</span>
              </h2>
              <p className="text-[13px] text-[#000000]/65 leading-[1.6] mt-3 max-w-[310px]">
                Our experts are ready to help you find the perfect seal for your application.
              </p>

              <div className="mt-6">
                <Link
                  to="/contact"
                  className="sealox-btn-gradient inline-flex items-center justify-center gap-3 h-[54px] px-7 rounded-[12px] text-white text-[14.5px] font-medium no-underline"
                >
                  <span>Talk to an Engineer</span>
                  <IconArrowRight size={17} stroke={2} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Resource Preview Modal */}
      <Modal
        opened={Boolean(selectedResource)}
        onClose={() => setSelectedResource(null)}
        title={
          <div className="flex items-center gap-2 font-semibold text-[#111827]">
            <IconFileCheck size={20} className="text-[#50B861]" />
            <span>{selectedResource?.title}</span>
          </div>
        }
        radius="lg"
        centered
      >
        {selectedResource && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">{selectedResource.summary}</p>
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <a
                href="/SEALOX CATALOG 2026 PRINT.pdf"
                download="SEALOX CATALOG 2026 PRINT.pdf"
                className="sealox-card inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-[#111827] no-underline"
              >
                <IconDownload size={15} className="text-[#50B861]" />
                <span>Download 2026 Catalog PDF</span>
              </a>
              <Link
                to="/contact"
                onClick={() => setSelectedResource(null)}
                className="sealox-btn-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium text-white no-underline"
              >
                <span>Request Custom File</span>
                <IconArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
