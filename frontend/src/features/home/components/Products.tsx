import { Box, Container, Image } from '@mantine/core';
import { Carousel } from '@mantine/carousel';
import { IconArrowRight, IconSparkles } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../../api/productsApi';
import { Reveal } from '../../../components/ui/Reveal';
import '@mantine/carousel/styles.css';

const defaultCategoryTiles = [
  {
    title: 'O-Rings & Backup Rings',
    category: 'Elastomer Sealing',
    description: 'Precision molded fluoroelastomer and silicone for static and dynamic containment.',
    image: '/hero_image.png',
    slug: 'close-stock-type-elastomer-unbalanced-seal',
    specs: 'Max 350 Bar • -50°C to 220°C',
  },
  {
    title: 'Rotary Oil Seals',
    category: 'Shaft Protection',
    description: 'Heavy-duty radial shaft seals preventing lubricant leakage and contaminant ingress.',
    image: '/hero_image.png',
    slug: 'open-type-elastomer-unbalanced-seal',
    specs: 'Speed: 25 m/s • DIN 3760',
  },
  {
    title: 'Hydraulic Piston Seals',
    category: 'Fluid Power',
    description: 'High-pressure polyurethane and PTFE seals for hydraulic cylinders and actuators.',
    image: '/hero_image.png',
    slug: 'close-stock-type-elastomer-unbalanced-seal',
    specs: 'Up to 700 Bar • Low Friction',
  },
  {
    title: 'Virgin PTFE Custom Seals',
    category: 'Corrosive Media',
    description: 'Chemically inert spring-energized seals for aggressive acids and solvents.',
    image: '/hero_image.png',
    slug: 'open-type-elastomer-unbalanced-seal',
    specs: 'Cryogenic to 280°C • FDA Approved',
  },
  {
    title: 'Cartridge Mechanical Seals',
    category: 'Process Pumps',
    description: 'Pre-assembled, pressure-tested single and dual cartridge units for rapid pump installation.',
    image: '/hero_image.png',
    slug: 'close-stock-type-elastomer-unbalanced-seal',
    specs: 'API 682 • Plan 11/52/53 Ready',
  },
];

export function Products() {
  const { products: apiProducts } = useProducts();

  const displayProducts = [
    ...apiProducts.map((p) => ({
      title: p.name,
      category: p.category || 'Mechanical Seal',
      description: p.description.length > 95 ? p.description.slice(0, 92) + '...' : p.description,
      image: p.image,
      slug: p.slug,
      specs: 'Standard DIN / ISO Metric & Imperial',
    })),
    ...defaultCategoryTiles.filter((tile) => !apiProducts.some((p) => p.slug === tile.slug)),
  ];

  return (
    <Box component="section" className="py-8 sm:py-14 bg-white border-b border-slate-100 overflow-hidden">
      <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60 mb-2">
                <IconSparkles size={13} />
                <span>Catalog Showcase</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                Engineered Product Range
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Precision-machined mechanical seals, elastomer bellows, and custom rotary sealing systems engineered to
                DIN 24960, ISO 3069, and API 682 standards.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors shrink-0 group self-start sm:self-auto"
              style={{ textDecoration: 'none' }}
            >
              <span>View All Models</span>
              <IconArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* Products Carousel */}
        <Reveal delay={80}>
          <div className="w-full max-w-full overflow-hidden">
          <Carousel
            slideSize={{ base: '78%', xs: '60%', sm: '48%', md: '32%', lg: '25%' }}
            slideGap={{ base: 'sm', sm: 'lg' }}
            withControls={false}
            styles={{
              viewport: {
                padding: '6px 2px 14px 2px',
                overflow: 'hidden',
              },
            }}
          >
            {displayProducts.map((product) => (
              <Carousel.Slide key={product.title + product.slug}>
                <Link
                  to={`/products/${product.slug}`}
                  className="block h-full select-none group"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="h-full flex flex-col rounded-2xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-lg hover:border-emerald-500/40 transition-all duration-200 p-4 sm:p-5 cursor-pointer">
                    {/* Image Container */}
                    <div className="h-32 sm:h-40 rounded-xl bg-slate-50/90 border border-slate-100 flex items-center justify-center p-3 sm:p-4 overflow-hidden group-hover:bg-emerald-50/20 transition-colors">
                      <Image
                        src={product.image}
                        alt={product.title}
                        className="max-h-26 sm:max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Metadata Content */}
                    <div className="flex-1 flex flex-col pt-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        {product.category}
                      </span>

                      <h3 className="text-base font-bold text-slate-900 mt-1 line-clamp-1 group-hover:text-emerald-800 transition-colors">
                        {product.title}
                      </h3>

                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>

                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                        <span className="text-[11px] font-medium text-slate-500">{product.specs}</span>
                        <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                          <IconArrowRight size={13} stroke={2.5} />
                        </div>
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