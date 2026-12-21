export interface SealComponent {
  code: number;
  name: string;
}

export interface KeyValueSpec {
  label: string;
  value: string;
}

export interface CustomSpecGroup {
  groupTitle: string;
  items: KeyValueSpec[];
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  image: string;
  images: string[];
  description: string;

  // Structured category blocks matching catalog specification
  operatingLimits: KeyValueSpec[];
  faceMaterials: KeyValueSpec[];
  secondarySealMaterials: string[];
  metalParts: string[];
  sealComponents: SealComponent[];
  applications: string[];

  // Optional flexible custom category groups for future catalog products
  customSpecGroups?: CustomSpecGroup[];
}

export const catalogProducts: ProductItem[] = [
  {
    id: 'close-stock-type',
    slug: 'close-stock-type-elastomer-unbalanced-seal',
    name: 'CLOSE / STOCK TYPE ELASTOMER UNBALANCED SEAL',
    category: 'Mechanical Seals • Elastomer Bellows',
    subtitle: 'Close Stock Type Elastomer Unbalanced Shaft Seal',
    image: '/products/seal-close-studio.jpg',
    images: ['/products/seal-close-studio.jpg', '/products/close-seal-diagram.png'],
    description:
      'Engineered for reliable rotary fluid containment in centrifugal pumps, agitators, and mixers. Designed with a robust elastomeric bellows drive mechanism, single helical spring, and high-integrity sealing faces for chemical, refinery, and industrial water systems.',
    operatingLimits: [
      { label: 'Seal Size', value: '12mm to 50mm' },
      { label: 'Pressure', value: '8 kg/cm²' },
      { label: 'Speed', value: '10 m/s' },
      { label: 'Temp', value: '-10°C to 120°C' },
    ],
    faceMaterials: [
      { label: 'Rotary Face', value: 'Carbon, Silicon, TC' },
      { label: 'Stationary Seats', value: 'Silicon, TC, SS, Ceramic' },
      { label: 'Type', value: 'S-60, S-50' },
    ],
    secondarySealMaterials: ['Viton', 'NBR', 'EPDM', 'Silicon'],
    metalParts: ['SS304', 'SS316'],
    sealComponents: [
      { code: 1, name: 'Elastomer Bellow' },
      { code: 2, name: 'SS Casing' },
      { code: 3, name: 'SS Spring' },
      { code: 4, name: 'Seal Face' },
      { code: 5, name: 'Stationary Seat' },
      { code: 6, name: 'Stationary Packing' },
      { code: 7, name: 'Drive Collar / Retaining Ring' },
      { code: 8, name: 'SS Corner Ring' },
    ],
    applications: ['Chemical Plant', 'Oil Refinery', 'Water'],
  },
  {
    id: 'open-type',
    slug: 'open-type-elastomer-unbalanced-seal',
    name: 'OPEN TYPE ELASTOMER UNBALANCED SEAL',
    category: 'Mechanical Seals • Elastomer Bellows',
    subtitle: 'Open Wave Spring Elastomer Unbalanced Shaft Seal',
    image: '/products/seal-open-studio.jpg',
    images: ['/products/seal-open-studio.jpg', '/products/open-seal-diagram.png'],
    description:
      'Engineered with an open profile spring arrangement for viscous, slurry-prone, or general industrial media. Features self-aligning elastomeric bellow compensation, multi-material face compatibility, and elastomer gasket protection.',
    operatingLimits: [
      { label: 'Seal Size', value: '12mm to 50mm' },
      { label: 'Pressure', value: '8 kg/cm²' },
      { label: 'Speed', value: '10 m/s' },
      { label: 'Temp', value: '-10°C to 120°C' },
    ],
    faceMaterials: [
      { label: 'Rotary Face', value: 'Ceramic, Silicon, TC' },
      { label: 'Stationary Seats', value: 'Silicon, TC, SS, Ceramic' },
      { label: 'Type', value: 'S-60, S-50, S-55, S-6' },
    ],
    secondarySealMaterials: ['Viton', 'NBR', 'EPDM', 'Silicon'],
    metalParts: ['SS304', 'SS316'],
    sealComponents: [
      { code: 1, name: 'Elastomer Bellow' },
      { code: 2, name: 'SS Casing' },
      { code: 3, name: 'SS Spring' },
      { code: 4, name: 'Seal Face' },
      { code: 5, name: 'Stationary Seat' },
      { code: 6, name: 'Stationary Packing' },
      { code: 7, name: 'Drive Collar / Retaining Ring' },
      { code: 8, name: 'SS Corner Ring' },
      { code: 21, name: 'Elastomer Gasket' },
    ],
    applications: ['Chemical Plant', 'Oil Refinery', 'Water'],
  },
  {
    id: 'single-cartridge-balanced',
    slug: 'single-cartridge-balanced-seal',
    name: 'SINGLE CARTRIDGE BALANCED SEAL',
    category: 'Cartridge Seals • Balanced',
    subtitle: 'Pre-Assembled API 610 / DIN Cartridge Mechanical Seal',
    image: '/hero_image.png',
    images: ['/hero_image.png', '/products/close-seal-diagram.png'],
    description:
      'Factory-preset single cartridge balanced seal engineered for rapid installation without shaft measurement errors. Built with isolated multi-springs outside the process media and a bi-directional pumping ring for heavy-duty refinery and chemical service.',
    operatingLimits: [
      { label: 'Seal Size', value: '25mm to 110mm' },
      { label: 'Pressure', value: '25 kg/cm²' },
      { label: 'Speed', value: '20 m/s' },
      { label: 'Temp', value: '-30°C to 200°C' },
    ],
    faceMaterials: [
      { label: 'Rotary Face', value: 'Carbon, Silicon, TC' },
      { label: 'Stationary Seats', value: 'Silicon, TC' },
      { label: 'Type', value: 'SC-100, SC-110' },
    ],
    secondarySealMaterials: ['Viton', 'FFKM', 'EPDM', 'PTFE'],
    metalParts: ['SS316', 'Hastelloy-C', 'Duplex'],
    sealComponents: [
      { code: 1, name: 'Shaft Sleeve' },
      { code: 2, name: 'Gland Plate' },
      { code: 3, name: 'Isolated Multi-Springs' },
      { code: 4, name: 'Rotary Seal Face' },
      { code: 5, name: 'Stationary Seat' },
      { code: 6, name: 'Dynamic O-Ring' },
      { code: 7, name: 'Setting Clips & Drive Collar' },
      { code: 8, name: 'Flush Port & Throttle Bushing' },
    ],
    applications: ['Oil Refinery', 'Chemical Plant', 'Petrochemical', 'Power Generation'],
  },
  {
    id: 'welded-metal-bellows',
    slug: 'welded-metal-bellows-high-temp-seal',
    name: 'WELDED METAL BELLOWS HIGH-TEMP SEAL',
    category: 'Metal Bellows • High-Temp',
    subtitle: 'Edge-Welded AM350 / Inconel 718 High-Temperature Seal',
    image: '/products/seal-bellows-studio.jpg',
    images: ['/products/seal-bellows-studio.jpg', '/products/close-seal-diagram.png'],
    description:
      'Eliminates dynamic elastomers entirely using precision edge-welded metal bellows plates. Engineered for hot oil, thermal fluid, bitumen, and cryogenic hydrocarbon services where conventional O-rings harden or degrade.',
    operatingLimits: [
      { label: 'Seal Size', value: '20mm to 100mm' },
      { label: 'Pressure', value: '20 kg/cm²' },
      { label: 'Speed', value: '23 m/s' },
      { label: 'Temp', value: '-75°C to 400°C' },
    ],
    faceMaterials: [
      { label: 'Rotary Face', value: 'Carbon, Silicon, TC' },
      { label: 'Stationary Seats', value: 'Silicon, TC' },
      { label: 'Type', value: 'MB-200, MB-210' },
    ],
    secondarySealMaterials: ['Grafoil', 'PTFE'],
    metalParts: ['AM350', 'Inconel 718', 'SS316'],
    sealComponents: [
      { code: 1, name: 'Edge-Welded Metal Bellow' },
      { code: 2, name: 'Drive Adapter' },
      { code: 3, name: 'Set Screws' },
      { code: 4, name: 'Shrink-Fitted Seal Face' },
      { code: 5, name: 'Stationary Seat' },
      { code: 6, name: 'Grafoil Secondary Packing' },
      { code: 7, name: 'Locking Collar' },
      { code: 8, name: 'Vibration Damper Tab' },
    ],
    applications: ['Oil Refinery', 'Thermic Fluid', 'Petrochemical'],
  },
  {
    id: 'ptfe-wedge-chemical',
    slug: 'ptfe-wedge-chemical-process-seal',
    name: 'PTFE WEDGE CHEMICAL PROCESS SEAL',
    category: 'PTFE Seals • Corrosive Media',
    subtitle: 'External-Mounted PTFE Bellows / Wedge Acid-Duty Seal',
    image: '/products/seal-open-studio.jpg',
    images: ['/products/seal-open-studio.jpg', '/products/open-seal-diagram.png'],
    description:
      'Specially formulated virgin and glass-filled PTFE sealing components isolate all metallic springs from aggressive acids, alkalis, and chlorinated solvents. Ideal for lined chemical pumps and ultra-pure pharmaceutical transfer lines.',
    operatingLimits: [
      { label: 'Seal Size', value: '16mm to 80mm' },
      { label: 'Pressure', value: '10 kg/cm²' },
      { label: 'Speed', value: '12 m/s' },
      { label: 'Temp', value: '-20°C to 150°C' },
    ],
    faceMaterials: [
      { label: 'Rotary Face', value: 'Glass-Filled PTFE, Carbon, Silicon' },
      { label: 'Stationary Seats', value: 'Ceramic, Silicon' },
      { label: 'Type', value: 'PT-40, PT-45' },
    ],
    secondarySealMaterials: ['PTFE', 'FEP Encapsulated'],
    metalParts: ['SS316', 'Hastelloy-C'],
    sealComponents: [
      { code: 1, name: 'PTFE Bellow / Wedge' },
      { code: 2, name: 'Retainer Housing' },
      { code: 3, name: 'External Springs' },
      { code: 4, name: 'Composite Seal Face' },
      { code: 5, name: 'Ceramic Stationary Seat' },
      { code: 6, name: 'PTFE Seat Gasket' },
      { code: 7, name: 'Clamp Ring' },
      { code: 8, name: 'Anti-Rotation Pin' },
    ],
    applications: ['Chemical Plant', 'Pharmaceutical', 'Acid Transfer'],
  },
  {
    id: 'heavy-duty-agitator',
    slug: 'heavy-duty-agitator-mixer-seal',
    name: 'HEAVY-DUTY AGITATOR & MIXER SEAL',
    category: 'Agitator Seals • Top-Entry',
    subtitle: 'Double Pressurized Cartridge Seal with Run-Out Bearing',
    image: '/hero_image.png',
    images: ['/hero_image.png', '/products/close-seal-diagram.png'],
    description:
      'Engineered for top-entry and side-entry reactor vessels experiencing significant shaft deflection and thermal expansion. Features an integrated heavy-duty spherical roller bearing and pressurized barrier fluid chamber for zero-emission containment.',
    operatingLimits: [
      { label: 'Seal Size', value: '40mm to 160mm' },
      { label: 'Pressure', value: '16 kg/cm²' },
      { label: 'Speed', value: '5 m/s' },
      { label: 'Temp', value: '-20°C to 220°C' },
    ],
    faceMaterials: [
      { label: 'Rotary Face', value: 'Carbon, Silicon, TC' },
      { label: 'Stationary Seats', value: 'Silicon, TC' },
      { label: 'Type', value: 'AG-500, AG-520' },
    ],
    secondarySealMaterials: ['Viton', 'FFKM', 'EPDM', 'PTFE'],
    metalParts: ['SS316', 'Hastelloy-C'],
    sealComponents: [
      { code: 1, name: 'Reactor Shaft Sleeve' },
      { code: 2, name: 'Bearing Housing' },
      { code: 3, name: 'Double Helical Springs' },
      { code: 4, name: 'Inboard & Outboard Faces' },
      { code: 5, name: 'Stationary Seats' },
      { code: 6, name: 'Barrier Fluid O-Rings' },
      { code: 7, name: 'Drive Collar & Key' },
      { code: 8, name: 'Cooling Jacket Flange' },
    ],
    applications: ['Chemical Plant', 'Pharmaceutical', 'Food & Beverage', 'Water'],
  },
  {
    id: 'bv-300',
    slug: 'floating-ball-valve-bv-300',
    name: 'Floating Ball Valve',
    category: 'Ball Valves',
    subtitle: 'Series BV-300',
    image: '/products/bv-300-sealox.jpg',
    images: [
      '/products/bv-300-sealox.jpg',
      '/products/bv-300.jpg',
      '/products/valve-actuator-green.jpg',
      '/products/bv-300-sealox.jpg',
    ],
    description:
      'High-performance forged steel ball valve designed for high-pressure industrial applications with zero leakage and long service life.',
    operatingLimits: [
      { label: 'Pressure Rating', value: 'Up to 600 Bar' },
      { label: 'Temperature Range', value: '-20°C to +250°C' },
      { label: 'Connection', value: 'Flanged' },
      { label: 'Material', value: 'SS316 / CF8M' },
      { label: 'Size Range', value: '1/2" to 24"' },
    ],
    faceMaterials: [
      { label: 'Body', value: 'SS316' },
      { label: 'Ball', value: 'SS316' },
      { label: 'Seat', value: 'PTFE' },
      { label: 'Stem', value: 'SS304' },
      { label: 'Packing', value: 'Graphite' },
    ],
    secondarySealMaterials: ['PTFE', 'RPTFE', 'PEEK'],
    metalParts: ['CF8M', 'WCB', 'LCB', 'SS316', 'SS304'],
    sealComponents: [
      { code: 1, name: 'Full bore for minimal pressure drop' },
      { code: 2, name: 'Blow-out proof stem design' },
      { code: 3, name: 'Fire safe design to API 607' },
      { code: 4, name: 'Anti-static device' },
      { code: 5, name: 'Low operating torque' },
      { code: 6, name: 'ISO 5211 mounting pad' },
    ],
    applications: [
      'Oil & Gas',
      'Chemical',
      'Power Generation',
      'Marine',
      'Water Treatment',
      'Mining',
    ],
  },
];

export function getProductBySlug(slug?: string): ProductItem {
  if (!slug) {
    return (
      catalogProducts.find((p) => p.slug === 'floating-ball-valve-bv-300') ?? catalogProducts[0]
    );
  }
  const found = catalogProducts.find(
    (p) => p.slug.toLowerCase() === slug.toLowerCase() || p.id.toLowerCase() === slug.toLowerCase(),
  );
  return found ?? catalogProducts[0];
}

export function getAllProducts(): ProductItem[] {
  return catalogProducts;
}
