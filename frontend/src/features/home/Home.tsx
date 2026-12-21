import { Hero } from './components/Hero';
import { SealFinderAndCutaway } from './components/SealFinderAndCutaway';
import { Industries } from './components/Industries';
import { Products } from './components/Products';
import { ManufacturingProcess } from './components/ManufacturingProcess';
import { TechAndGlobal } from './components/TechAndGlobal';
import { ResourcesAndCta } from './components/ResourcesAndCta';

export function Home() {
  return (
    <div className="w-full max-w-full overflow-x-hidden min-w-0 bg-white">
      <Hero />
      <SealFinderAndCutaway />
      <Industries />
      <Products />
      <ManufacturingProcess />
      <TechAndGlobal />
      <ResourcesAndCta />
    </div>
  );
}
