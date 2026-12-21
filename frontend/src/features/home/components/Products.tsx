import { IconArrowRight, IconRefresh, IconPackageOff } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/ui/Reveal';
import { useProducts } from '../../../api/productsApi';

export function Products() {
  const { products, loading, error, refetch } = useProducts();

  return (
    <section className="py-10 bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex items-center justify-between gap-4 mb-7">
            <h2 className="text-[18px] sm:text-[20px] font-bold tracking-[0.01em] text-[#111827]">
              OUR <span className="text-[#50B861]">PRODUCT RANGE</span>
            </h2>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#50B861] hover:text-[#155C48] transition-colors no-underline group"
            >
              <span>View All Products</span>
              <IconArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-3.5">
            {Array.from({ length: 7 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-[14px] border border-slate-100 p-4 animate-pulse bg-slate-50/70"
              >
                <div className="h-[108px] rounded-lg bg-slate-200/70 mb-3" />
                <div className="h-3.5 bg-slate-200/70 rounded w-3/4 mb-2" />
                <div className="h-2.5 bg-slate-200/60 rounded w-full mb-1.5" />
                <div className="h-2.5 bg-slate-200/60 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-[14px] border border-red-200 bg-red-50/70 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-red-700 m-0">
              Unable to load products from the backend right now. ({error})
            </p>
            <button
              type="button"
              onClick={refetch}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 transition-colors cursor-pointer"
            >
              <IconRefresh size={14} />
              <span>Retry</span>
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-[14px] border border-slate-200 bg-slate-50/70 p-8 text-center">
            <IconPackageOff size={28} className="text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-700 m-0">
              No active products available yet.
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-0">
              Add products in the Admin Catalog to display them here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product, idx) => (
              <Reveal key={product.slug || product.id} delay={idx * 45} className="flex">
                <Link
                  to={`/products/${product.slug}`}
                  className="sealox-card group w-full rounded-[14px] p-4 flex flex-col justify-between no-underline"
                >
                  <div>
                    <div className="h-[132px] flex items-center justify-center mb-3 overflow-hidden rounded-lg bg-slate-50/80 p-2">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {product.category && (
                      <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#50B861] mb-1">
                        {product.category}
                      </p>
                    )}

                    <h3 className="text-[14px] font-semibold text-[#111827] group-hover:text-[#50B861] transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-[11.5px] text-[#000000]/60 leading-[1.45] mt-1.5 line-clamp-2">
                      {product.subtitle || product.description}
                    </p>
                  </div>

                  <div className="flex justify-end mt-3">
                    <span className="w-8 h-8 rounded-full border border-slate-200 text-[#50B861] flex items-center justify-center transition-all duration-300 group-hover:bg-[#50B861] group-hover:border-[#50B861] group-hover:text-white group-hover:translate-x-0.5 shadow-2xs">
                      <IconArrowRight size={15} stroke={1.8} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
