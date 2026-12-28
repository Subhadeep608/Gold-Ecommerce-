import HeroBanner from "../../component/home/HeroBanner";
import CategorySection from "../../component/home/CategorySection";
import CollectionSection from "../../component/home/CollectionSection";
import ProductSection from "../../component/home/ProductSection";
import PromoBanners from "../../component/home/PromoBanners";
import BridalGallery from "../../component/home/BridalGallery";
import Testimonials from "../../component/home/Testimonials";
import BrandBenefits from "../../component/home/BrandBenefits";
import ArticlesSection from "../../component/home/ArticlesSection";
import Certifications from "../../component/home/Certifications";
import Reveal from "../../component/common/Reveal";
import {
  featuredCollections,
  exclusiveCollections,
} from "../../data/collections";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <Reveal>
        <CategorySection />
      </Reveal>

      <Reveal>
        <CollectionSection
          title="Featured Collections"
          subtitle="Curated stories in gold and diamonds"
          items={featuredCollections}
          columns="sm:grid-cols-3"
        />
      </Reveal>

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

      <Reveal>
        <CollectionSection
          title="Exclusive Collections"
          subtitle="Rare designs, available for a limited time"
          items={exclusiveCollections}
          columns="sm:grid-cols-2 lg:grid-cols-4"
          dark
        />
      </Reveal>

      <Reveal>
        <PromoBanners />
      </Reveal>

      <ProductSection
        title="Wedding Jewellery"
        subtitle="Heirloom pieces for the big day"
        tag="wedding"
        viewAllPath="/products?occasion=wedding"
        tinted
      />

      <Reveal>
        <BridalGallery />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <BrandBenefits />
      </Reveal>
      <Reveal>
        <ArticlesSection />
      </Reveal>
      <Reveal>
        <Certifications />
      </Reveal>
    </>
  );
}
