import { useCallback, useEffect, useState } from 'react';
import type { ProductItem } from '../features/products/productData';
import { API_BASE_URL, resolveImageUrl } from './apiConfig';

function normalizeProductMedia(product: ProductItem): ProductItem {
  const primaryImage = resolveImageUrl(product.image);
  const rawImages = Array.isArray(product.images) ? product.images : [];
  const normalizedImages = rawImages
    .map((img) => resolveImageUrl(img))
    .filter((img): img is string => Boolean(img));

  return {
    ...product,
    image: primaryImage,
    images: normalizedImages.length > 0 ? normalizedImages : [primaryImage],
  };
}

let inFlightProductsPromise: Promise<ProductItem[]> | null = null;
let cachedProducts: { data: ProductItem[]; timestamp: number } | null = null;
const CACHE_TTL_MS = 15_000;

export function clearProductsCache(): void {
  cachedProducts = null;
  inFlightProductsPromise = null;
}

/**
 * Fetches all active catalog products strictly from the Django REST API.
 * Never falls back to hardcoded static product data.
 */
export async function fetchProducts(forceRefresh = false): Promise<ProductItem[]> {
  if (!forceRefresh && cachedProducts && Date.now() - cachedProducts.timestamp < CACHE_TTL_MS) {
    return cachedProducts.data;
  }
  if (!forceRefresh && inFlightProductsPromise) {
    return inFlightProductsPromise;
  }

  inFlightProductsPromise = (async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/`, {
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`API error ${response.status}: ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(`Expected JSON from ${API_BASE_URL}/, received non-JSON response.`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected catalog payload format from backend.');
      }

      const normalized = data.map(normalizeProductMedia);
      cachedProducts = { data: normalized, timestamp: Date.now() };
      return normalized;
    } finally {
      inFlightProductsPromise = null;
    }
  })();

  return inFlightProductsPromise;
}

/**
 * Fetches a single product by slug strictly from the Django REST API.
 */
export async function fetchProductBySlug(slug: string): Promise<ProductItem> {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(slug)}/`, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (response.status === 404) {
    throw new Error('Product not found.');
  }

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(`Expected JSON from backend for product '${slug}'.`);
  }

  const data: ProductItem = await response.json();
  return normalizeProductMedia(data);
}

/**
 * Custom React Hook for fetching the full product catalog strictly from backend.
 */
export function useProducts() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    try {
      const data = await fetchProducts(forceRefresh);
      setProducts(data);
      setError(null);
    } catch (err) {
      setProducts([]);
      setError(err instanceof Error ? err.message : 'Failed to load products from backend.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const data = await fetchProducts();
        if (active) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setProducts([]);
          setError(err instanceof Error ? err.message : 'Failed to load products from backend.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  return { products, loading, error, refetch: () => load(true) };
}

/**
 * Custom React Hook for fetching a single product by slug strictly from backend.
 */
export function useProduct(slug?: string) {
  const [product, setProduct] = useState<ProductItem | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(slug));
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!slug) {
      setProduct(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    try {
      const data = await fetchProductBySlug(slug);
      setProduct(data);
      setError(null);
    } catch (err) {
      setProduct(null);
      setError(err instanceof Error ? err.message : 'Failed to load product from backend.');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (!slug) {
      setProduct(null);
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;
    (async () => {
      setLoading(true);
      try {
        const data = await fetchProductBySlug(slug);
        if (active) {
          setProduct(data);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setProduct(null);
          setError(err instanceof Error ? err.message : 'Failed to load product from backend.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [slug]);

  return { product, loading, error, refetch: load };
}
