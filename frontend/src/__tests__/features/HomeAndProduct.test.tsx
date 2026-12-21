import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { renderWithProviders } from '../testUtils';
import { Home } from '../../features/home/Home';
import { ProductDetail } from '../../features/products/ProductDetail';
import type { ProductItem } from '../../features/products/productData';
import * as productsApi from '../../api/productsApi';

const mockProducts: ProductItem[] = [
  {
    id: 'bv-300',
    slug: 'floating-ball-valve-bv-300',
    name: 'Floating Ball Valve',
    category: 'Ball Valves',
    subtitle: 'Series BV-300',
    image: '/products/bv-300-sealox.jpg',
    images: ['/products/bv-300-sealox.jpg', '/products/bv-300.jpg'],
    description: 'High-pressure floating ball valve engineered for zero leakage.',
    operatingLimits: [
      { label: 'Pressure', value: 'Up to 600 Bar' },
      { label: 'Temperature', value: '-20°C to +250°C' },
      { label: 'Size', value: '1/2" to 24"' },
    ],
    faceMaterials: [{ label: 'Seat', value: 'PTFE / PEEK' }],
    secondarySealMaterials: ['Viton', 'PTFE'],
    metalParts: ['SS316', 'CF8M'],
    sealComponents: [{ code: 1, name: 'Floating Ball' }],
    applications: ['Oil & Gas', 'Chemical'],
  },
  {
    id: 'close-seal',
    slug: 'close-stock-type-elastomer-unbalanced-seal',
    name: 'Close Stock Type Seal',
    category: 'Mechanical Seals',
    subtitle: 'Elastomer Unbalanced Seal',
    image: '/products/close-seal-photo.png',
    images: ['/products/close-seal-photo.png'],
    description: 'Reliable rotary shaft seal for industrial pumps.',
    operatingLimits: [{ label: 'Pressure', value: 'Up to 10 Bar' }],
    faceMaterials: [{ label: 'Face', value: 'Carbon vs SiC' }],
    secondarySealMaterials: ['NBR', 'Viton'],
    metalParts: ['SS316'],
    sealComponents: [{ code: 1, name: 'Rotary Face' }],
    applications: ['Centrifugal Pump'],
  },
];

describe('Home Page & Product Page (Live Backend API)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(productsApi, 'useProducts').mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });
    vi.spyOn(productsApi, 'useProduct').mockReturnValue({
      product: mockProducts[0],
      loading: false,
      error: null,
      refetch: vi.fn(),
    });
  });

  it('renders all sections of the Home Page with backend products', () => {
    renderWithProviders(<Home />);

    expect(screen.getByText(/ENGINEERED TO SEAL\. BUILT TO PERFORM\./i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/PRECISION\s*THAT\s*PERFORMS\./i);
    expect(screen.getByText(/RIGHT SEAL IN 30 SECONDS/i)).toBeInTheDocument();
    expect(screen.getByText(/PRODUCT RANGE/i)).toBeInTheDocument();
    expect(screen.getByText('Floating Ball Valve')).toBeInTheDocument();
    expect(screen.getByText('Close Stock Type Seal')).toBeInTheDocument();
  });

  it('shows live AI seal recommendation from backend products when AI Recommended is clicked', () => {
    renderWithProviders(<Home />);

    const aiBtn = screen.getByRole('button', { name: /AI Recommended/i });
    fireEvent.click(aiBtn);

    expect(screen.getByText(/Top Match|\d+\.\d% Match/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Specification/i })).toBeInTheDocument();
  });

  it('renders the Product Page strictly from backend data with specs, downloads, and related products', () => {
    renderWithProviders(
      <Routes>
        <Route path="/products" element={<ProductDetail />} />
      </Routes>,
      { initialEntries: ['/products'] }
    );

    expect(screen.getByText('BESTSELLER')).toBeInTheDocument();
    expect(screen.getAllByText(/Floating Ball Valve/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Series BV-300/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Technical Specifications')).toBeInTheDocument();
    expect(screen.getByText('Materials of Construction')).toBeInTheDocument();
    expect(screen.getByText('Applications')).toBeInTheDocument();
    expect(screen.getByText('Downloads')).toBeInTheDocument();
    expect(screen.getByText('Related Products')).toBeInTheDocument();
    expect(screen.getByText('Close Stock Type Seal')).toBeInTheDocument();
  });
});
