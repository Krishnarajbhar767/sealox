import { Link } from 'react-router-dom';
import {
  IconBrandFacebook,
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMapPin,
  IconPhone,
  IconMail,
  IconWorld,
} from '@tabler/icons-react';

const PRODUCT_LINKS = [
  { label: 'O-Rings', href: '/products' },
  { label: 'Oil Seals', href: '/products' },
  { label: 'Hydraulic Seals', href: '/products' },
  { label: 'Pneumatic Seals', href: '/products' },
  { label: 'PTFE Seals', href: '/products/ptfe-wedge-chemical-process-seal' },
  { label: 'Mechanical Seals', href: '/products/close-stock-type-elastomer-unbalanced-seal' },
  { label: 'Gaskets', href: '/products' },
  { label: 'Custom Seals', href: '/contact' },
];

const INDUSTRY_LINKS = [
  { label: 'Automotive', href: '/#industries' },
  { label: 'Oil & Gas', href: '/#industries' },
  { label: 'Chemical', href: '/#industries' },
  { label: 'Pharmaceutical', href: '/#industries' },
  { label: 'Marine', href: '/#industries' },
  { label: 'Aerospace', href: '/#industries' },
  { label: 'Mining', href: '/#industries' },
  { label: 'Food & Beverage', href: '/#industries' },
];

const RESOURCE_LINKS = [
  { label: 'Product Catalogue', href: '/SEALOX CATALOG 2026 PRINT.pdf', download: true },
  { label: 'Technical Articles', href: '/#resources' },
  { label: 'Material Guide', href: '/#materials' },
  { label: 'CAD Downloads', href: '/#resources' },
  { label: 'Installation Guide', href: '/#resources' },
  { label: 'FAQs', href: '/#resources' },
  { label: 'Blog', href: '/#resources' },
];

const COMPANY_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Capabilities', href: '/#process' },
  { label: 'Quality', href: '/#process' },
  { label: 'Certifications', href: '/about' },
  { label: 'Careers', href: '/contact' },
  { label: 'Contact Us', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-white pt-12 pb-24 md:pb-8 border-t border-slate-100">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Top 6-Column Footer Layout Matching Figma Exact Proportions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr_0.95fr_1.3fr] gap-8 lg:gap-6 pb-10">
          {/* Brand + Description + 4 Green Circle Social Icons */}
          <div className="pr-2">
            <Link to="/" className="inline-block no-underline mb-4">
              <img
                src="/logo.png"
                alt="Sealox Engineering"
                className="h-[44px] w-auto object-contain"
              />
            </Link>
            <p className="text-[12.5px] text-slate-600 leading-[1.7] max-w-[260px]">
              Delivering premium sealing solutions that ensure performance, reliability and
              long-lasting protection.
            </p>

            <div className="flex items-center gap-3 mt-5">
              {[
                { Icon: IconBrandFacebook, label: 'Facebook', href: 'https://facebook.com' },
                { Icon: IconBrandYoutube, label: 'YouTube', href: 'https://youtube.com' },
                { Icon: IconBrandInstagram, label: 'Instagram', href: 'https://instagram.com' },
                { Icon: IconBrandLinkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-[30px] h-[30px] rounded-full border border-[#50B861] text-[#50B861] flex items-center justify-center hover:bg-[#50B861] hover:text-white transition-all duration-200 hover:scale-105"
                >
                  <Icon size={15} stroke={1.8} />
                </a>
              ))}
            </div>
          </div>

          {/* PRODUCTS */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#111827] mb-3.5">
              PRODUCTS
            </h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.label}>
                  <FooterLink label={item.label} href={item.href} />
                </li>
              ))}
            </ul>
          </div>

          {/* INDUSTRIES */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#111827] mb-3.5">
              INDUSTRIES
            </h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {INDUSTRY_LINKS.map((item) => (
                <li key={item.label}>
                  <FooterLink label={item.label} href={item.href} />
                </li>
              ))}
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#111827] mb-3.5">
              RESOURCES
            </h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.label}>
                  <FooterLink label={item.label} href={item.href} download={item.download} />
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#111827] mb-3.5">
              COMPANY
            </h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <FooterLink label={item.label} href={item.href} />
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT US */}
          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#111827] mb-3.5">
              CONTACT US
            </h4>
            <div className="space-y-3 text-[12px] text-slate-600">
              <div className="flex items-start gap-2.5">
                <IconMapPin size={17} className="text-[#50B861] shrink-0 mt-0.5" stroke={1.8} />
                <span className="leading-[1.5]">
                  Plot No. 121, Industrial Area, Phase 2, APPL, INDIA
                </span>
              </div>
              <a
                href="tel:+912012345678"
                className="flex items-center gap-2.5 text-slate-600 hover:text-[#155C48] no-underline transition-colors"
              >
                <IconPhone size={16} className="text-[#50B861] shrink-0" stroke={1.8} />
                <span>+91 20 1234 5678</span>
              </a>
              <a
                href="mailto:info@sealox.com"
                className="flex items-center gap-2.5 text-slate-600 hover:text-[#155C48] no-underline transition-colors"
              >
                <IconMail size={16} className="text-[#50B861] shrink-0" stroke={1.8} />
                <span>info@sealox.com</span>
              </a>
              <a
                href="https://www.sealox.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-slate-600 hover:text-[#155C48] no-underline transition-colors"
              >
                <IconWorld size={16} className="text-[#50B861] shrink-0" stroke={1.8} />
                <span>www.sealox.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policy Bar */}
        <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3 text-[12.5px] font-medium text-[#111827]/75">
          <span>© 2026 Sealox Valve Solutions. All Rights Reserved.</span>
          <div className="flex items-center gap-3">
            <Link to="/about" className="text-[#111827]/75 hover:text-[#50B861] no-underline">
              Privacy Policy
            </Link>
            <span className="text-slate-300">|</span>
            <Link to="/contact" className="text-[#111827]/75 hover:text-[#50B861] no-underline">
              Terms &amp; Conditions
            </Link>
            <span className="text-slate-300">|</span>
            <Link to="/admin" className="text-slate-400 hover:text-[#50B861] no-underline text-xs">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  label,
  href,
  download,
}: Readonly<{ label: string; href: string; download?: boolean }>) {
  if (download) {
    return (
      <a
        href={href}
        download="SEALOX CATALOG 2026 PRINT.pdf"
        className="text-[12px] text-slate-600 hover:text-[#50B861] transition-colors no-underline inline-block"
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      to={href}
      className="text-[12px] text-slate-600 hover:text-[#50B861] transition-colors no-underline inline-block"
    >
      {label}
    </Link>
  );
}
