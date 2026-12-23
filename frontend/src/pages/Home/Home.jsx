import HeroBanner from '../../component/home/HeroBanner';
import CategorySection from '../../component/home/CategorySection';
import ProductSection from '../../component/home/ProductSection';

export default function Home() {
  return (
    <>
      <HeroBanner />
      <CategorySection />
      <ProductSection
        title="Trending Jewellery"
        subtitle="What everyone is wearing right now"
        tag="trending"
        tinted
      />
      <ProductSection
        title="New Arrivals"
        subtitle="Fresh designs, just landed"
        tag="new"
        viewAllPath="/products?sort=newest"
      />
      <ProductSection
        title="Best Sellers"
        subtitle="Loved by our customers"
        tag="bestseller"
        viewAllPath="/products?sort=popular"
        tinted
      />
    </>
  );
}