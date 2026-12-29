import { useState, useCallback } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import Container from '../../component/common/Container';
import Button from '../../component/common/Button';
import ProductCard from '../../component/product/ProductCard';
import ProductSkeleton from '../../component/product/ProductSkeleton';
import FilterSidebar from '../../component/product/FilterSidebar';
import Pagination from '../../component/product/Pagination';
import QuickViewModal from '../../component/product/QuickViewModal';
import useAsync from '../../hooks/useAsync';
import useOverlay from '../../hooks/useOverlay';
import useProductFilters from '../../hooks/useProductFilters';
import { getProducts } from '../../services/productService';
import { sortOptions } from '../../data/filterOptions';

export default function Products() {
  const { filters, queryString, apply, toggle, clearAll } = useProductFilters();
  const { data, loading, error } = useAsync(() => getProducts(filters), [queryString]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);
  useOverlay(drawerOpen, closeDrawer);

  const changePage = (page) => {
    apply({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sidebarProps = { filters, toggle, apply, clearAll };
  const grid = 'grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3';

  return (
    <Container className="py-8">
      <h1 className="text-4xl font-semibold text-gold-700">
        {filters.search ? `Results for “${filters.search}”` : 'Our Jewellery'}
      </h1>

      <div className="mt-6 flex gap-8">
        <aside className="hidden w-60 shrink-0 lg:block">
          <FilterSidebar {...sidebarProps} />
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => setDrawerOpen(true)} className="flex items-center gap-2 text-sm font-medium lg:hidden">
              <SlidersHorizontal size={16} /> Filters
            </button>
            <p className="text-sm text-ink/60" aria-live="polite">
              {loading || !data ? 'Loading...' : `${data.total} products`}
            </p>
            <label className="flex items-center gap-2 text-sm">
              Sort by
              <select value={filters.sort} onChange={(e) => apply({ sort: e.target.value })} className="rounded-sm border border-gold-100 bg-white px-2 py-1.5">
                {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>

          {error ? (
            <p className="py-16 text-center text-red-600">Could not load products. Please try again.</p>
          ) : loading || !data ? (
            <div className={grid}>
              {Array.from({ length: 6 }, (_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : data.total === 0 ? (
            <div className="py-16 text-center">
              <p className="mb-4">No jewellery matches these filters.</p>
              <Button onClick={clearAll}>Clear Filters</Button>
            </div>
          ) : (
            <>
              <div className={grid}>
                {data.items.map((p) => <ProductCard key={p.id} product={p} onQuickView={setQuickView} />)}
              </div>
              <Pagination page={data.page} totalPages={data.totalPages} onChange={changePage} />
            </>
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={closeDrawer}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            onClick={(e) => e.stopPropagation()}
            className="h-full w-80 max-w-[85%] overflow-y-auto bg-white p-4"
          >
            <button type="button" onClick={closeDrawer} aria-label="Close filters" className="mb-2 ml-auto block">
              <X size={22} />
            </button>
            <FilterSidebar {...sidebarProps} />
            <Button onClick={closeDrawer} className="mt-4 w-full">Show Results</Button>
          </div>
        </div>
      )}

      <QuickViewModal product={quickView} onClose={closeQuickView} />
    </Container>
  );
}