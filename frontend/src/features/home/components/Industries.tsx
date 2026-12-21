import { useRef } from 'react';
import { IconArrowRight, IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/ui/Reveal';

const INDUSTRIES_DATA = [
  { title: 'Automotive', image: '/industry/automobile.png' },
  { title: 'Oil & Gas', image: '/industry/oil.png' },
  { title: 'Chemical', image: '/industry/chemical.png' },
  { title: 'Marine', image: '/industry/marine.png' },
  { title: 'Aerospace', image: '/industry/airospace.png' },
  { title: 'Pharmaceutical', image: '/industry/pharmacitical.png' },
  { title: 'Power Plant', image: '/industry/power_plant.png' },
  { title: 'Mining', image: '/industry/mining.png' },
];

export function Industries() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const slideBy = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const offset = dir === 'left' ? -340 : 340;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section id="industries" className="py-12 bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex items-center justify-between gap-4 mb-7">
            <h2 className="text-[18px] sm:text-[20px] font-bold tracking-[0.01em] text-[#111827]">
              INDUSTRIES <span className="text-[#50B861]">WE SERVE</span>
            </h2>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#50B861] hover:text-[#155C48] transition-colors no-underline group"
            >
              <span>View All Industries</span>
              <IconArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        {/* Carousel Track with Edge Circular Prev / Next Controls */}
        <div className="relative">
          <button
            type="button"
            onClick={() => slideBy('left')}
            aria-label="Scroll industries left"
            className="hidden sm:flex absolute -left-3 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_8px_22px_-4px_rgba(0,0,0,0.16)] text-[#50B861] items-center justify-center hover:bg-[#50B861] hover:text-white transition-all cursor-pointer"
          >
            <IconChevronLeft size={19} />
          </button>

          <div
            ref={scrollRef}
            className="flex lg:grid lg:grid-cols-8 gap-3.5 overflow-x-auto no-scrollbar scroll-smooth py-2 px-0.5"
          >
            {INDUSTRIES_DATA.map((industry, idx) => (
              <Reveal
                key={industry.title}
                delay={idx * 40}
                className="shrink-0 w-[160px] sm:w-[170px] lg:w-auto"
              >
                <Link
                  to="/about"
                  className="sealox-card group block rounded-[14px] overflow-hidden no-underline h-full"
                >
                  <div className="h-[155px] overflow-hidden bg-slate-100">
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                  </div>
                  <div className="py-3.5 px-2 text-center bg-white">
                    <h3 className="text-[13.5px] font-semibold text-[#111827] group-hover:text-[#50B861] transition-colors truncate">
                      {industry.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <button
            type="button"
            onClick={() => slideBy('right')}
            aria-label="Scroll industries right"
            className="hidden sm:flex absolute -right-3 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_8px_22px_-4px_rgba(0,0,0,0.16)] text-[#50B861] items-center justify-center hover:bg-[#50B861] hover:text-white transition-all cursor-pointer"
          >
            <IconChevronRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}
