import { useEffect, useMemo, useState } from 'react';
import { Container, TextInput, Badge } from '@mantine/core';
import {
  IconSearch,
  IconFilter,
  IconArrowRight,
  IconRotateClockwise,
  IconCheck,
  IconAlertTriangle,
  IconX,
} from '@tabler/icons-react';
import { Link, useLocation } from 'react-router-dom';
import { useProducts } from '../../api/productsApi';
import { Reveal } from '../../components/ui/Reveal';
import Button from '../../components/ui/Button';

const FLUID_COMPATIBILITY_MATRIX = [
  {
    fluid: 'Potable & Boiler Water (up to 120°C)',
    faces: 'Carbon vs Silicon Carbide (SiC)',
    elastomer: 'EPDM / Viton',
    metallurgy: 'SS304 / SS316',
    rating: 'Excellent',
    recommendedSlug: 'close-stock-type-elastomer-unbalanced-seal',
  },
  {
    fluid: 'Hydrocarbons, Crude Oil & Fuels',
    faces: 'Carbon / SiC vs Tungsten Carbide (TC)',
    elastomer: 'Viton / FFKM',
    metallurgy: 'SS316 / Duplex',
    rating: 'Excellent',
    recommendedSlug: 'single-cartridge-balanced-seal',
  },
  {
    fluid: 'Strong Acids (H₂SO₄, HCl, HNO₃)',
    faces: 'SiC vs SiC / Ceramic',
    elastomer: 'Virgin PTFE / FEP',
    metallurgy: 'Hastelloy-C / External',
    rating: 'Excellent',
    recommendedSlug: 'ptfe-wedge-chemical-process-seal',
  },
  {
    fluid: 'Thermic Fluid & Hot Oil (up to 400°C)',
    faces: 'Carbon vs Silicon Carbide',
    elastomer: 'Grafoil (Zero Elastomer)',
    metallurgy: 'AM350 / Inconel 718',
    rating: 'High-Temp',
    recommendedSlug: 'welded-metal-bellows-high-temp-seal',
  },
  {
    fluid: 'Viscous Slurries & Abrasive Media',
    faces: 'Tungsten Carbide vs Tungsten Carbide',
    elastomer: 'Viton / EPDM',
    metallurgy: 'SS316',
    rating: 'Heavy-Duty',
    recommendedSlug: 'open-type-elastomer-unbalanced-seal',
  },
  {
    fluid: 'Pharma & Sanitary Batch Reactors',
    faces: 'FDA Carbon vs Silicon Carbide',
    elastomer: 'FFKM / PTFE / EPDM',
    metallurgy: 'SS316L Electropolished',
    rating: 'Sanitary',
    recommendedSlug: 'heavy-duty-agitator-mixer-seal',
  },
];

export function ProductCatalog() {
  const { products, loading } = useProducts();
  const location = useLocation();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedElastomer, setSelectedElastomer] = useState<string>('All');
  const [selectedApplication, setSelectedApplication] = useState<string>('All');

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.hash]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category.split('•')[0].trim());
    });
    return ['All', ...Array.from(set)];
  }, [products]);

  const elastomers = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.secondarySealMaterials?.forEach((m) => set.add(m)));
    return ['All', ...Array.from(set)];
  }, [products]);

  const applications = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.applications?.forEach((a) => set.add(a)));
    return ['All', ...Array.from(set)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catBase = (p.category || '').split('•')[0].trim();
      if (selectedCategory !== 'All' && catBase !== selectedCategory) return false;
      if (
        selectedElastomer !== 'All' &&
        !p.secondarySealMaterials?.some((m) => m.toLowerCase() === selectedElastomer.toLowerCase())
      ) {
        return false;
      }
      if (
        selectedApplication !== 'All' &&
        !p.applications?.some((a) => a.toLowerCase() === selectedApplication.toLowerCase())
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.name,
        p.subtitle,
        p.category,
        p.description,
        ...(p.secondarySealMaterials || []),
        ...(p.metalParts || []),
        ...(p.applications || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [products, search, selectedCategory, selectedElastomer, selectedApplication]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedElastomer('All');
    setSelectedApplication('All');
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Clean Light-Mode Architectural Header */}
      <section className="bg-white py-10 sm:py-14 border-b border-slate-200/80">
        <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                <Link to="/" className="hover:text-[#155C48] text-slate-500 no-underline">
                  Home
                </Link>
                <span>/</span>
                <span className="text-[#155C48] font-semibold">Seal Catalog &amp; Finder</span>
              </div>
              <p className="text-[11px] font-mono-tech font-semibold uppercase tracking-[0.18em] text-[#155C48] mb-2">
                DIN 24960 &nbsp;•&nbsp; ISO 3069 &nbsp;•&nbsp; API 682
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-slate-900 leading-tight">
                Mechanical Seal Catalog &amp; Finder
              </h1>
              <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-2xl leading-relaxed">
                Filter by seal architecture, elastomer chemistry, or process industry to locate the
                exact rotary sealing assembly for your pump or reactor.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-200">
              <div className="lg:pr-6 lg:border-r lg:border-slate-200">
                <div className="text-2xl font-bold font-mono-tech text-[#155C48]">
                  {products.length}
                </div>
                <div className="text-xs text-slate-500 font-medium">Active Seal Series</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono-tech text-slate-900">12–160mm</div>
                <div className="text-xs text-slate-500 font-medium">Shaft Diameter Range</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
        {/* Interactive Seal Finder & Filter Panel */}
        <section id="seal-finder" className="pt-8">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="flex-1">
                <TextInput
                  value={search}
                  onChange={(e) => setSearch(e.currentTarget.value)}
                  placeholder="Search by model, seal type (e.g. Cartridge, PTFE, Viton, 400°C)..."
                  leftSection={<IconSearch size={17} className="text-slate-400" />}
                  size="md"
                  radius="md"
                />
              </div>
              <div className="flex items-center justify-between md:justify-end gap-3">
                <span className="text-xs font-mono-tech font-semibold text-slate-600">
                  Showing {filteredProducts.length} of {products.length} models
                </span>
                {(search ||
                  selectedCategory !== 'All' ||
                  selectedElastomer !== 'All' ||
                  selectedApplication !== 'All') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#155C48] bg-slate-100 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors cursor-pointer border-0"
                  >
                    <IconRotateClockwise size={14} />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              {/* Category Chips */}
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  <IconFilter size={13} />
                  <span>Seal Architecture</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                        selectedCategory === cat
                          ? 'bg-[#155C48] text-white border-[#155C48]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Elastomer Filter */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Secondary Seal / Elastomer
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {elastomers.map((el) => (
                    <button
                      key={el}
                      type="button"
                      onClick={() => setSelectedElastomer(el)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                        selectedElastomer === el
                          ? 'bg-[#155C48] text-white border-[#155C48]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {el}
                    </button>
                  ))}
                </div>
              </div>

              {/* Application Filter */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Process Application
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {applications.map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setSelectedApplication(app)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                        selectedApplication === app
                          ? 'bg-[#155C48] text-white border-[#155C48]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="mt-8">
          {loading && products.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-80 rounded-2xl bg-white border border-slate-200 animate-pulse p-5"
                />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">
                <IconX size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Matching Seal Models</h3>
              <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
                Try clearing one of the filters or contact our application engineers for custom
                dimensions and exotic alloys.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button variant="white" onClick={resetFilters}>
                  Reset All Filters
                </Button>
                <Link to="/contact" className="no-underline">
                  <Button variant="green">Request Custom Seal</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => (
                <Reveal key={product.slug} delay={idx * 50}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="block h-full no-underline group"
                  >
                    <div className="h-full flex flex-col rounded-2xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-xl hover:-translate-y-1 hover:border-emerald-500/50 transition-all duration-300 p-5">
                      <div className="h-44 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-4 overflow-hidden group-hover:bg-emerald-50/25 transition-colors">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex-1 flex flex-col pt-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#155C48]">
                          {product.category}
                        </span>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 mt-1.5 leading-snug group-hover:text-[#155C48] transition-colors">
                          {product.name}
                        </h2>
                        <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>

                        {/* Operating Limits Grid */}
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {product.operatingLimits.slice(0, 4).map((lim) => (
                            <div
                              key={lim.label}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-100"
                            >
                              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                {lim.label}
                              </div>
                              <div className="text-xs font-bold font-mono-tech text-slate-800 truncate">
                                {lim.value}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-auto pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {product.secondarySealMaterials?.slice(0, 3).map((m) => (
                              <Badge key={m} size="xs" variant="light" color="teal">
                                {m}
                              </Badge>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#155C48] group-hover:translate-x-0.5 transition-transform">
                            Specs <IconArrowRight size={14} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* Fluid & Material Compatibility Matrix */}
        <section id="compatibility-matrix" className="mt-14 scroll-mt-24">
          <Reveal>
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#155C48]">
                    Material Tolerance Guide
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    Fluid &amp; Chemical Compatibility Matrix
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Recommended face pairings, elastomers, and metallurgy across industrial media.
                  </p>
                </div>
                <Link to="/contact" className="no-underline shrink-0">
                  <Button variant="green" rightSection={<IconArrowRight size={16} />}>
                    Custom Media Consultation
                  </Button>
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-5">Process Fluid / Media</th>
                      <th className="py-3.5 px-5">Recommended Face Pairing</th>
                      <th className="py-3.5 px-5">Elastomer / Secondary</th>
                      <th className="py-3.5 px-5">Metallurgy</th>
                      <th className="py-3.5 px-5 text-right">Recommended Series</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {FLUID_COMPATIBILITY_MATRIX.map((row) => (
                      <tr key={row.fluid} className="hover:bg-emerald-50/30 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-slate-900">{row.fluid}</td>
                        <td className="py-3.5 px-5 text-slate-700 font-mono-tech text-xs">
                          {row.faces}
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-[#155C48] font-semibold text-xs border border-emerald-200/60">
                            <IconCheck size={12} />
                            {row.elastomer}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-700 font-mono-tech text-xs">
                          {row.metallurgy}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <Link
                            to={`/products/${row.recommendedSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#155C48] hover:underline no-underline"
                          >
                            View Seal <IconArrowRight size={13} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <IconAlertTriangle size={15} className="text-amber-600 shrink-0" />
                <span>
                  Ratings assume standard concentrations. For mixed solvents or abrasive solids above
                  5%, consult Sealox Engineering.
                </span>
              </div>
            </div>
          </Reveal>
        </section>
      </Container>
    </div>
  );
}
