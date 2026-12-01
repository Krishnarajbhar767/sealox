import { Box, Container } from '@mantine/core';
import { Carousel } from '@mantine/carousel';
import { IconArrowRight, IconBuildingFactory2 } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/ui/Reveal';
import '@mantine/carousel/styles.css';

const industriesData = [
  {
    title: 'Automotive & Mobility',
    application: 'Coolant & E-Axle Rotary Pumps',
    image: '/industry/automobile.png',
  },
  {
    title: 'Oil & Gas Refineries',
    application: 'API 682 Heavy Crude & Gas Compression',
    image: '/industry/oil.png',
  },
  {
    title: 'Chemical Processing',
    application: 'Corrosive Acid, Alkali & Solvents',
    image: '/industry/chemical.png',
  },
  {
    title: 'Marine & Offshore',
    application: 'Propulsion Shafts & Seawater Ballast',
    image: '/industry/marine.png',
  },
  {
    title: 'Aerospace & Defense',
    application: 'Turbine Fuel Systems & Cryogenics',
    image: '/industry/airospace.png',
  },
  {
    title: 'Pharmaceutical & Food',
    application: 'FDA Sanitary Batch Reactors & Mixers',
    image: '/industry/pharmacitical.png',
  },
  {
    title: 'Power Generation',
    application: 'High-Pressure Boiler Feed Pumps',
    image: '/industry/power_plant.png',
  },
  {
    title: 'Mining & Slurry Systems',
    application: 'Abrasive Slurry & Heavy Froth Pumps',
    image: '/industry/mining.png',
  },
];

export function Industries() {
  return (
    <Box component="section" className="py-8 sm:py-14 bg-slate-50/60 border-b border-slate-100 overflow-hidden">
      <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60 mb-2">
                <IconBuildingFactory2 size={13} />
                <span>Sector Specialization</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                Engineered for Critical Industries
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Proven sealing integrity across extreme temperatures, high velocities, and aggressive process fluids.
              </p>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors shrink-0 group self-start sm:self-auto"
              style={{ textDecoration: 'none' }}
            >
              <span>Industry Capabilities</span>
              <IconArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* Carousel */}
        <Reveal delay={80}>
          <div className="w-full max-w-full overflow-hidden">
          <Carousel
            slideSize={{
              base: '76%',
              xs: '58%',
              sm: '45%',
              md: '30%',
              lg: '24%',
            }}
            slideGap={{ base: 'sm', sm: 'lg' }}
            withControls={false}
            styles={{
              viewport: {
                padding: '6px 2px 14px 2px',
                overflow: 'hidden',
              },
            }}
          >
            {industriesData.map((industry) => (
              <Carousel.Slide key={industry.title}>
                <Link
                  to="/about"
                  className="block h-full select-none group"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="h-48 sm:h-64 rounded-2xl overflow-hidden relative border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300">
                    {/* Background Image with Zoom */}
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />

                    {/* Dark Modern Industrial Gradient Scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                    {/* Card Content Overlay */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                        {industry.application}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1 leading-snug group-hover:text-emerald-300 transition-colors">
                        {industry.title}
                      </h3>
                      <div className="mt-2 flex items-center gap-1 text-xs text-slate-300 font-medium group-hover:text-white">
                        <span>Learn more</span>
                        <IconArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Carousel.Slide>
            ))}
          </Carousel>
        </div>
        </Reveal>
      </Container>
    </Box>
  );
}