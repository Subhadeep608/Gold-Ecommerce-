import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../product/ProductCard';
import useAsync from '../../hooks/useAsync';
import { getProductsByTag } from '../../services/productService';

function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-sm bg-gold-100/60" />
      <div className="mt-3 h-4 w-3/4 rounded bg-gold-100/60" />
      <div className="mt-2 h-4 w-1/2 rounded bg-gold-100/60" />
    </div>
  );
}

export default function ProductSection({ title, subtitle, tag, viewAllPath = '/products', tinted = false }) {
  const { data: products, loading, error } = useAsync(() => getProductsByTag(tag), [tag]);

  return (
    <section className={`py-14 ${tinted ? 'bg-white' : ''}`}>
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />

        {error && (
          <p className="text-center text-sm text-red-600">
            Could not load products. Please try again later.
          </p>
        )}

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {/* Array.from({ length: 4 }, (_, i) => ...) builds four skeleton items without writing them by hand. */}
          {loading && Array.from({ length: 4 }, (_, i) => <ProductSkeleton key={i} />)}
          {!loading && !error && products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>

        <div className="mt-10 text-center">
          <Link
            to={viewAllPath}
            className="text-sm font-medium uppercase tracking-wider text-gold-700 underline underline-offset-4"
          >
            View All
          </Link>
        </div>
      </Container>
    </section>
  );
}