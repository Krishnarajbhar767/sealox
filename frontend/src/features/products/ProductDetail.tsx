import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Modal, Select, TextInput, Textarea } from '@mantine/core';
import {
  IconArrowRight,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconDownload,
  IconFileCode,
  IconBulb,
  IconStarFilled,
  IconUsersGroup,
} from '@tabler/icons-react';
import { useProduct, useProducts } from '../../api/productsApi';
import {
  ApplicationFlaskIcon,
  CadPurpleBadgeIcon,
  GearMaterialIcon,
  MaterialLayersIcon,
  PdfRedBadgeIcon,
  PressureGaugeIcon,
  SizeRangeArrowIcon,
  ThermometerIcon,
  ValvePartGasketIcon,
} from '../../components/ui/FigmaIcons';
import { Reveal } from '../../components/ui/Reveal';

const BV300_TECH_SPECS = [
  { label: 'Valve Type', value: 'Floating Ball Valve' },
  { label: 'Design Standard', value: 'API 6D / ASME B16.34' },
  { label: 'Pressure Rating', value: 'ANSI 150 – 600' },
  { label: 'Size Range', value: '1/2" – 24" (DN15 – DN600)' },
  { label: 'Body Material', value: 'CF8M / WCB / LCB' },
  { label: 'Ball Material', value: 'SS316 / SS304' },
  { label: 'Seat Material', value: 'PTFE / RPTFE / PEEK' },
  { label: 'Temperature Range', value: '-20°C to +250°C' },
  { label: 'Connection Type', value: 'Flanged / Threaded / Socket Weld / Butt Weld' },
  { label: 'Operation', value: 'Manual / Pneumatic / Electric' },
  { label: 'Leakage Class', value: 'Zero Leakage (Bubble Tight) – Class VI' },
  { label: 'Testing Standard', value: 'API 598 / EN 12266' },
];

const BV300_OVERVIEW_BULLETS = [
  'Full bore for minimal pressure drop',
  'Blow-out proof stem design',
  'Fire safe design to API 607',
  'Anti-static device',
  'Low operating torque',
  'ISO 5211 mounting pad',
];

const MATERIALS_OF_CONSTRUCTION = [
  { part: 'Body', grade: 'SS316' },
  { part: 'Ball', grade: 'SS316' },
  { part: 'Seat', grade: 'PTFE' },
  { part: 'Stem', grade: 'SS304' },
  { part: 'Packing', grade: 'Graphite' },
];

const APPLICATIONS_LIST = [
  'Oil & Gas',
  'Chemical',
  'Power Generation',
  'Marine',
  'Water Treatment',
  'Mining',
];

const DOWNLOAD_FILES = [
  { title: 'Datasheet', type: 'PDF', size: '2.4 MB', isCad: false },
  { title: 'Installation Guide', type: 'PDF', size: '2.4 MB', isCad: false },
  { title: 'CAD Drawing', type: 'PDF', size: '2.4 MB', isCad: true },
  { title: '3D Model', type: 'PDF', size: '2.4 MB', isCad: false },
  { title: 'Pressure Rating Chart', type: 'PDF', size: '2.4 MB', isCad: false },
];

export function ProductDetail() {
  const { slug } = useParams<{ slug?: string }>();
  const { products: allProducts, loading: listLoading, error: listError, refetch: refetchList } = useProducts();
  const { product: fetchedProduct, loading: detailLoading, error: detailError, refetch: refetchDetail } = useProduct(slug);
  const relatedScrollRef = useRef<HTMLDivElement>(null);

  const product = slug ? fetchedProduct : (allProducts[0] ?? null);
  const isLoading = slug ? detailLoading : listLoading;
  const loadError = slug ? detailError : listError;
  const retryLoad = slug ? refetchDetail : refetchList;

  const [activeThumbIdx, setActiveThumbIdx] = useState(0);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [cadModalOpen, setCadModalOpen] = useState(false);

  // RFQ Modal Form State
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    size: '2" (DN50)',
    pressure: 'ANSI 300',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 py-14 animate-pulse">
        <div className="h-4 w-48 bg-slate-200 rounded mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 h-[420px] bg-slate-200/70 rounded-2xl" />
          <div className="lg:col-span-7 space-y-4">
            <div className="h-6 w-32 bg-slate-200 rounded" />
            <div className="h-10 w-3/4 bg-slate-200 rounded" />
            <div className="h-20 w-full bg-slate-100 rounded-xl" />
            <div className="h-12 w-48 bg-slate-200 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (loadError || !product) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 py-16 text-center">
        <h2 className="text-xl font-semibold text-slate-900 mb-2">
          {loadError ? 'Unable to load product' : 'No products available'}
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          {loadError || 'Add active products in the Admin Catalog to display them here.'}
        </p>
        <div className="flex items-center justify-center gap-3">
          {loadError && (
            <button
              type="button"
              onClick={retryLoad}
              className="px-5 py-2.5 rounded-lg bg-[#50B861] text-white text-sm font-medium hover:bg-[#439951] transition-colors cursor-pointer"
            >
              Retry
            </button>
          )}
          <Link
            to="/"
            className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium no-underline hover:bg-slate-50 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isValveDefault = product.slug === 'floating-ball-valve-bv-300';

  const galleryImages =
    product.images && product.images.length > 0 ? product.images : [product.image];

  const heroImage = galleryImages[activeThumbIdx] ?? galleryImages[0];

  const topSpecStrip = isValveDefault
    ? [
        { label: 'Pressure Rating', value: 'Up to 600 Bar', Icon: PressureGaugeIcon },
        { label: 'Temperature Range', value: '-20°C to +250°C', Icon: ThermometerIcon },
        { label: 'Connection', value: 'Flanged', Icon: GearMaterialIcon },
        { label: 'Material', value: 'SS316 / CF8M', Icon: MaterialLayersIcon },
        { label: 'Size Range', value: '1/2" to 24"', Icon: SizeRangeArrowIcon },
      ]
    : [
        {
          label: 'Pressure Rating',
          value:
            product.operatingLimits?.find((o) => o.label.toLowerCase().includes('pressure'))
              ?.value ?? 'Up to 600 Bar',
          Icon: PressureGaugeIcon,
        },
        {
          label: 'Temperature Range',
          value:
            product.operatingLimits?.find((o) => o.label.toLowerCase().includes('temp'))?.value ??
            '-20°C to +250°C',
          Icon: ThermometerIcon,
        },
        { label: 'Connection', value: 'Flanged / Cartridge', Icon: GearMaterialIcon },
        {
          label: 'Material',
          value: product.metalParts?.join(' / ') || 'SS316 / CF8M',
          Icon: MaterialLayersIcon,
        },
        {
          label: 'Size Range',
          value:
            product.operatingLimits?.find((o) => o.label.toLowerCase().includes('size'))?.value ??
            '12mm to 50mm',
          Icon: SizeRangeArrowIcon,
        },
      ];

  const overviewBullets = isValveDefault
    ? BV300_OVERVIEW_BULLETS
    : (product.sealComponents || []).slice(0, 6).map((c) => c.name);

  const techSpecs = isValveDefault
    ? BV300_TECH_SPECS
    : [
        { label: 'Product Series', value: product.name },
        { label: 'Category', value: product.category },
        ...(product.operatingLimits || []).map((o) => ({ label: o.label, value: o.value })),
        ...(product.faceMaterials || []).map((f) => ({ label: f.label, value: f.value })),
        {
          label: 'Secondary Seals',
          value: (product.secondarySealMaterials || []).join(' / ') || 'Viton / PTFE',
        },
        { label: 'Metal Parts', value: (product.metalParts || []).join(' / ') || 'SS316 / SS304' },
        { label: 'Testing Standard', value: 'API 598 / DIN 24960' },
      ];

  const slideRelated = (dir: 'left' | 'right') => {
    const el = relatedScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/salessealox@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Product RFQ: ${product.name} (${product.subtitle})`,
          _template: 'table',
          _captcha: 'false',
          Product: `${product.name} - ${product.subtitle}`,
          Size: formData.size,
          PressureClass: formData.pressure,
          FullName: formData.fullName,
          Company: formData.company,
          Email: formData.email,
          Phone: formData.phone,
          Notes: formData.notes,
        }),
      });
      const result = await response.json();
      if (response.ok && (result.success === 'true' || result.success === true)) {
        setSubmitted(true);
      } else {
        setSubmitError('Unable to submit online. Please email info@sealox.com directly.');
      }
    } catch {
      setSubmitError('Network connection issue. Please email info@sealox.com or call +91 20 1234 5678.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden min-w-0 bg-white">
      {/* 1. HERO SECTION (Exact Figma #F7F8F7 Soft Surface Band) */}
      <section className="bg-[#F8F9F8] pt-6 pb-10 border-b border-slate-100">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-medium text-[#000000]/55 mb-6 animate-fade-in-up"
          >
            <Link to="/" className="hover:text-[#50B861] text-[#000000]/55 no-underline transition-colors">
              Home
            </Link>
            <IconChevronRight size={13} className="text-slate-400" />
            <Link
              to="/products"
              className="hover:text-[#50B861] text-[#000000]/55 no-underline transition-colors"
            >
              Products
            </Link>
            <IconChevronRight size={13} className="text-slate-400" />
            <Link
              to="/catalog"
              className="hover:text-[#50B861] text-[#000000]/55 no-underline transition-colors"
            >
              {isValveDefault ? 'Ball Valves' : product.category}
            </Link>
            <IconChevronRight size={13} className="text-slate-400" />
            <span className="text-[#000000]/55">
              {isValveDefault ? 'Floating Ball Valve' : product.name}
            </span>
            <IconChevronRight size={13} className="text-slate-400" />
            <span className="text-[#111827] font-semibold">
              {isValveDefault ? 'Series BV-300' : product.subtitle}
            </span>
          </nav>

          {/* Main 2-Column Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LEFT: BESTSELLER + Title + Desc + Stars + 3 Action Buttons */}
            <div className="lg:col-span-6 space-y-5 animate-fade-in-up">
              <div>
                <span className="inline-flex items-center px-5 py-2 rounded-[10px] bg-gradient-to-r from-[#196B4A] to-[#50B861] text-white text-[12px] font-semibold uppercase tracking-[0.06em] shadow-sm">
                  BESTSELLER
                </span>
              </div>

              <h1 className="font-display text-[36px] sm:text-[44px] xl:text-[48px] font-semibold tracking-[-0.02em] leading-[1.12] text-[#111827]">
                {isValveDefault ? (
                  <>
                    Floating Ball Valve
                    <br />
                    <span className="text-[#50B861]">Series BV-300</span>
                  </>
                ) : (
                  <>
                    {product.name}
                    <br />
                    <span className="text-[#50B861] text-[28px] sm:text-[34px]">
                      {product.subtitle}
                    </span>
                  </>
                )}
              </h1>

              <p className="text-[14.5px] text-[#000000]/75 leading-[1.65] max-w-[440px]">
                {isValveDefault
                  ? 'High-performance forged steel ball valve designed for high-pressure industrial applications with zero leakage and long service life.'
                  : product.description}
              </p>

              {/* Star Rating Row (Exact Figma 4 Green Stars + 4.9(128 Reviews)) */}
              <div className="flex items-center gap-3.5 pt-1">
                <div className="flex items-center gap-1.5" aria-label="4.9 out of 5 stars">
                  {[0, 1, 2, 3].map((idx) => (
                    <IconStarFilled key={idx} size={22} className="text-[#50B861]" />
                  ))}
                </div>
                <span className="text-[14.5px] font-semibold text-[#111827]">
                  4.9(128 Reviews)
                </span>
              </div>

              {/* 3 Action Buttons */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setQuoteModalOpen(true);
                  }}
                  className="sealox-btn-gradient inline-flex items-center justify-center gap-2 h-[50px] px-5 rounded-[12px] text-white text-[13.5px] font-medium border-0 cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Quote</span>
                  <IconArrowRight size={16} stroke={2} />
                </button>

                <a
                  href="/SEALOX CATALOG 2026 PRINT.pdf"
                  download="SEALOX CATALOG 2026 PRINT.pdf"
                  className="sealox-card inline-flex items-center justify-center gap-2 h-[50px] px-4 rounded-[12px] text-[#111827] text-[13.5px] font-medium no-underline whitespace-nowrap"
                >
                  <IconDownload size={17} className="text-[#50B861] shrink-0" stroke={1.9} />
                  <span>Download Datasheet</span>
                </a>

                <button
                  type="button"
                  onClick={() => setCadModalOpen(true)}
                  className="sealox-card inline-flex items-center justify-center gap-2 h-[50px] px-4 rounded-[12px] text-[#111827] text-[13.5px] font-medium cursor-pointer whitespace-nowrap"
                >
                  <IconFileCode size={17} className="text-[#50B861] shrink-0" stroke={1.9} />
                  <span>CAD Files</span>
                </button>
              </div>
            </div>

            {/* RIGHT: Main Product Visual + 4 Interactive Thumbnail Cards */}
            <div
              className="lg:col-span-6 flex flex-col items-center animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              {/* Main Image with Subtle Dotted Concentric Radar Rings */}
              <div className="relative w-full max-w-[640px] min-h-[290px] sm:min-h-[380px] flex items-center justify-center">
                <svg
                  viewBox="0 0 500 500"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] opacity-60 animate-orbit-slow"
                >
                  <circle
                    cx="250"
                    cy="250"
                    r="210"
                    stroke="#D1D5DB"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="250"
                    cy="250"
                    r="165"
                    stroke="#E5E7EB"
                    strokeWidth="1"
                  />
                  <circle cx="96" cy="110" r="3" fill="#50B861" />
                  <circle cx="445" cy="285" r="3" fill="#50B861" />
                  <circle cx="145" cy="420" r="2.5" fill="#50B861" />
                </svg>

                <img
                  key={heroImage}
                  src={heroImage}
                  alt={isValveDefault ? 'Floating Ball Valve Series BV-300' : product.name}
                  className="relative z-10 w-full max-w-[520px] h-[280px] sm:h-[360px] object-contain mix-blend-multiply transition-all duration-500 hover:scale-[1.03] animate-float-gentle"
                />
              </div>

              {/* 4 Thumbnail Cards */}
              <div className="grid grid-cols-4 gap-3.5 w-full max-w-[580px] mt-4">
                {galleryImages.map((img, idx) => {
                  const isActive = activeThumbIdx === idx;
                  return (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveThumbIdx(idx)}
                      className={`rounded-[12px] bg-white p-2 h-[72px] sm:h-[86px] flex items-center justify-center overflow-hidden cursor-pointer transition-all duration-200 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.08)] ${
                        isActive
                          ? 'border-2 border-[#50B861] ring-2 ring-[#50B861]/15 scale-[1.02]'
                          : 'border border-slate-100 hover:border-[#50B861]/45'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Product angle ${idx + 1}`}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5-Column Spec Feature Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-8">
            {topSpecStrip.map((spec, idx) => {
              const IconComp = spec.Icon;
              return (
                <Reveal key={spec.label} delay={idx * 45}>
                  <div className="sealox-card rounded-[14px] px-4 py-4 flex items-center gap-3.5 h-full">
                    <IconComp className="w-8 h-8 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-[#111827] truncate">
                        {spec.label}
                      </div>
                      <div className="text-[12px] text-[#000000]/60 mt-0.5 truncate">
                        {spec.value}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & TECHNICAL SPECIFICATIONS SECTION */}
      <section className="py-12 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT: Overview + 6 Green Checkmark Features */}
            <Reveal className="lg:col-span-5">
              <h2 className="text-[18px] sm:text-[19px] font-bold text-[#111827] mb-4">
                Overview
              </h2>
              <p className="text-[14px] text-[#111827]/75 leading-[1.75] max-w-[490px]">
                {isValveDefault
                  ? 'The BV-300 Floating Ball Valve is engineered for reliable shut-off in high-pressure and high-temperature applications. Designed with a robust structure, fire-safe construction and anti-static design, it ensures maximum safety and performance in critical environments.'
                  : product.description}
              </p>

              <ul className="mt-7 space-y-3.5 list-none p-0 m-0">
                {overviewBullets.map((point) => (
                  <li key={point} className="flex items-center gap-3.5 group">
                    <span className="w-6 h-6 rounded-full border border-[#50B861]/70 text-[#50B861] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#50B861] group-hover:text-white">
                      <IconCheck size={14} stroke={2.4} />
                    </span>
                    <span className="text-[14px] font-medium text-[#111827]/85">{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* RIGHT: Technical Specifications 12-Row Table Card */}
            <Reveal delay={90} className="lg:col-span-7">
              <div className="rounded-[16px] bg-[#F7F8F7] border border-slate-100 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.06)] p-5 sm:p-6">
                <h2 className="text-[18px] sm:text-[19px] font-bold text-[#111827] mb-4">
                  Technical Specifications
                </h2>

                <div className="rounded-[12px] bg-white border border-slate-100 px-5 py-1.5 divide-y divide-slate-100">
                  {techSpecs.map((row) => (
                    <div
                      key={row.label}
                      className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-center hover:bg-[#F9FCFA] transition-colors"
                    >
                      <span className="sm:col-span-5 text-[13px] font-semibold text-[#111827]">
                        {row.label}
                      </span>
                      <span className="sm:col-span-7 text-[13px] text-[#000000]/70">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. MATERIALS OF CONSTRUCTION & APPLICATIONS */}
      <section className="py-4 pb-10 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Card: Materials of Construction */}
            <Reveal>
              <div className="sealox-card rounded-[16px] p-5 sm:p-6 h-full flex flex-col justify-between">
                <div>
                  <h2 className="text-[18px] font-bold text-[#111827] mb-5">
                    Materials of Construction
                  </h2>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {MATERIALS_OF_CONSTRUCTION.map((mat) => (
                      <div
                        key={mat.part}
                        className="rounded-[12px] bg-white border border-slate-100 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.09)] px-2.5 py-4 flex flex-col items-center text-center hover:border-[#50B861]/45 transition-all"
                      >
                        <ValvePartGasketIcon className="w-11 h-10 mb-3" />
                        <div className="text-[13px] font-semibold text-[#111827]">{mat.part}</div>
                        <div className="text-[11.5px] text-slate-400 mt-1">{mat.grade}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <Link
                    to="/products#compatibility-matrix"
                    onClick={(e) => {
                      e.preventDefault();
                      setQuoteModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#50B861] hover:text-[#155C48] no-underline group"
                  >
                    <span>View All Materials</span>
                    <IconArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Right Card: Applications */}
            <Reveal delay={80}>
              <div className="sealox-card rounded-[16px] p-5 sm:p-6 h-full flex flex-col justify-between">
                <div>
                  <h2 className="text-[18px] font-bold text-[#111827] mb-5">Applications</h2>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                    {APPLICATIONS_LIST.map((app) => (
                      <div
                        key={app}
                        className="rounded-[12px] bg-white border border-slate-100 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.09)] px-2 py-4 flex flex-col items-center text-center hover:border-[#50B861]/45 transition-all"
                      >
                        <ApplicationFlaskIcon className="w-10 h-11 mb-3" />
                        <div className="text-[12px] font-semibold text-[#111827] leading-snug">
                          {app}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <Link
                    to="/#industries"
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#50B861] hover:text-[#155C48] no-underline group"
                  >
                    <span>View All Applications</span>
                    <IconArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. DOWNLOADS SECTION */}
      <section className="py-4 pb-10 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal>
            <div className="sealox-card rounded-[16px] p-5 sm:p-6">
              <h2 className="text-[18px] font-bold text-[#111827] mb-5">Downloads</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {DOWNLOAD_FILES.map((file) => (
                  <a
                    key={file.title}
                    href="/SEALOX CATALOG 2026 PRINT.pdf"
                    download={`SEALOX-${file.title.replace(/\s+/g, '-')}.pdf`}
                    className="group rounded-[12px] bg-white border border-slate-100 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.09)] hover:border-[#50B861]/45 hover:shadow-md p-4 flex items-center gap-3.5 no-underline transition-all relative"
                  >
                    {file.isCad ? (
                      <CadPurpleBadgeIcon className="w-11 h-14 shrink-0" />
                    ) : (
                      <PdfRedBadgeIcon className="w-11 h-14 shrink-0" />
                    )}

                    <div className="min-w-0 flex-1 pr-6">
                      <div className="text-[13.5px] font-semibold text-[#111827] group-hover:text-[#50B861] transition-colors leading-snug">
                        {file.title}
                      </div>
                      <div className="text-[11.5px] text-slate-400 mt-1">{file.type}</div>
                      <div className="text-[11px] text-slate-400">{file.size}</div>
                    </div>

                    <IconDownload
                      size={19}
                      className="text-[#50B861] absolute right-3.5 bottom-3.5 transition-transform group-hover:translate-y-0.5"
                      stroke={1.9}
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. RELATED PRODUCTS CAROUSEL */}
      <section className="py-4 pb-10 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[18px] font-bold text-[#111827]">Related Products</h2>
              <Link
                to="/catalog"
                className="text-xs font-medium text-[#50B861] hover:text-[#155C48] no-underline"
              >
                Browse Full Seal &amp; Valve Catalog →
              </Link>
            </div>
          </Reveal>

          <div className="relative">
            <button
              type="button"
              onClick={() => slideRelated('left')}
              aria-label="Previous related products"
              className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_8px_22px_-4px_rgba(0,0,0,0.16)] text-[#50B861] items-center justify-center hover:bg-[#50B861] hover:text-white transition-all cursor-pointer"
            >
              <IconChevronLeft size={19} />
            </button>

            <div
              ref={relatedScrollRef}
              className="flex lg:grid lg:grid-cols-5 gap-3.5 overflow-x-auto no-scrollbar scroll-smooth py-2 px-0.5"
            >
              {allProducts
                .filter((p) => p.slug !== product.slug)
                .slice(0, 5)
                .map((item, idx) => (
                  <Reveal
                    key={item.slug || item.id}
                    delay={idx * 45}
                    className="shrink-0 w-[235px] lg:w-auto"
                  >
                    <Link
                      to={`/products/${item.slug}`}
                      className="sealox-card group block rounded-[14px] p-4 no-underline h-full"
                    >
                      <div className="h-[175px] flex items-center justify-center overflow-hidden bg-white rounded-xl mb-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="text-[14.5px] font-semibold text-[#111827] group-hover:text-[#50B861] transition-colors line-clamp-2">
                        {item.name}
                      </h3>
                      <div className="text-[12px] text-slate-400 mt-1 line-clamp-1">
                        {item.category || item.subtitle}
                      </div>
                      <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#50B861] mt-4">
                        <span>View Product</span>
                        <IconArrowRight
                          size={15}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </div>
                    </Link>
                  </Reveal>
                ))}
            </div>

            <button
              type="button"
              onClick={() => slideRelated('right')}
              aria-label="Next related products"
              className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_8px_22px_-4px_rgba(0,0,0,0.16)] text-[#50B861] items-center justify-center hover:bg-[#50B861] hover:text-white transition-all cursor-pointer"
            >
              <IconChevronRight size={19} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. NEED HELP SELECTING THE RIGHT VALVE? GREEN BANNER */}
      <section className="py-4 pb-12 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
          <Reveal>
            <div className="relative rounded-[16px] overflow-hidden bg-gradient-to-r from-[#135C41] via-[#1C744C] to-[#2B8C57] px-6 py-9 sm:px-10 sm:py-12 shadow-[0_20px_44px_-16px_rgba(21,92,72,0.4)]">
              {/* Right-side refinery piping photo texture matching Figma */}
              <img
                src="/industry/oil.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-full lg:w-[46%] h-full object-cover mix-blend-luminosity opacity-25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#135C41] via-[#1C744C]/85 to-transparent"
              />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-[500px]">
                  <h2 className="text-[24px] sm:text-[28px] font-semibold text-white tracking-[-0.01em] leading-tight">
                    Need Help Selecting the Right Valve?
                  </h2>
                  <p className="text-[13.5px] sm:text-[14.5px] text-white/90 mt-2.5 leading-relaxed">
                    Our engineering team is here to help you find the best solution for your
                    application.
                  </p>
                </div>

                {/* 3 White Outline Icon Pillars */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-6 lg:gap-8 text-white shrink-0">
                  <div className="flex flex-col items-center text-center gap-2">
                    <IconUsersGroup size={34} stroke={1.4} />
                    <span className="text-[11px] font-medium leading-tight">
                      Expert
                      <br />
                      Consultation
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <IconClock size={34} stroke={1.4} />
                    <span className="text-[11px] font-medium leading-tight">
                      Fast
                      <br />
                      Response
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <IconBulb size={34} stroke={1.4} />
                    <span className="text-[11px] font-medium leading-tight">
                      Custom
                      <br />
                      Solutions
                    </span>
                  </div>
                </div>

                {/* Talk to Engineer White Button */}
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setQuoteModalOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-3 h-[54px] px-7 rounded-[12px] bg-white hover:bg-[#F3FAF5] text-[#111827] text-[14px] font-semibold shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer border-0"
                  >
                    <span>Talk to Engineer</span>
                    <IconArrowRight size={17} className="text-[#50B861]" stroke={2} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive CAD Files Modal */}
      <Modal
        opened={cadModalOpen}
        onClose={() => setCadModalOpen(false)}
        title={<span className="font-semibold text-[#111827]">CAD &amp; 3D Engineering Files</span>}
        radius="lg"
        centered
      >
        <div className="space-y-3">
          <p className="text-xs text-slate-500">
            Select your preferred CAD exchange format for{' '}
            <strong className="text-[#111827]">
              {isValveDefault ? 'Floating Ball Valve Series BV-300' : product.name}
            </strong>
            .
          </p>
          {['2D Dimensional Drawing (PDF / DWG)', '3D STEP Assembly (.stp)', 'IGES Solid Model (.igs)'].map(
            (fmt) => (
              <a
                key={fmt}
                href="/SEALOX CATALOG 2026 PRINT.pdf"
                download="SEALOX-CAD-PACKAGE.pdf"
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:border-[#50B861] hover:bg-[#F4FBF6] no-underline text-[#111827] text-xs font-semibold transition-all"
              >
                <span>{fmt}</span>
                <IconDownload size={16} className="text-[#50B861]" />
              </a>
            )
          )}
        </div>
      </Modal>

      {/* Interactive Engineering Quote Modal */}
      <Modal
        opened={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        title={
          <span className="font-semibold text-[#111827]">
            Request Engineering Quote — {isValveDefault ? 'Series BV-300' : product.name}
          </span>
        }
        size="lg"
        radius="lg"
        centered
      >
        {submitted ? (
          <Alert color="teal" title="Quote Request Sent" radius="md">
            Our Sealox engineering team has received your specification and will respond within 24
            hours.
          </Alert>
        ) : (
          <form onSubmit={handleQuoteSubmit} className="space-y-3.5">
            {submitError && (
              <Alert color="red" radius="md">
                {submitError}
              </Alert>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextInput
                label="Full Name"
                placeholder="Your name"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
              <TextInput
                label="Company"
                placeholder="Organization"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
              <TextInput
                label="Work Email"
                type="email"
                placeholder="engineer@company.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <TextInput
                label="Phone"
                placeholder="+91 ..."
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <Select
                label="Nominal Size"
                data={['1/2" (DN15)', '1" (DN25)', '2" (DN50)', '4" (DN100)', '8" (DN200)', 'Custom']}
                value={formData.size}
                onChange={(val) => setFormData({ ...formData, size: val || '2" (DN50)' })}
              />
              <Select
                label="Pressure Rating"
                data={['ANSI 150', 'ANSI 300', 'ANSI 600', 'Up to 600 Bar']}
                value={formData.pressure}
                onChange={(val) => setFormData({ ...formData, pressure: val || 'ANSI 300' })}
              />
            </div>
            <Textarea
              label="Application & Media Notes"
              placeholder="Fluid media, operating temperature, end connection..."
              minRows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="sealox-btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-medium border-0 cursor-pointer disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Submitting...' : 'Submit RFQ'}</span>
                <IconArrowRight size={16} />
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
