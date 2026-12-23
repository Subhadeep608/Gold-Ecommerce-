import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import SafeImage from '../common/SafeImage';
import { categories } from '../../data/categories.js';

export default function CategorySection() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          title="Shop by Category"
          subtitle="Find the perfect piece for every moment"
        />
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                to={`/products?category=${category.slug}`}
                className="group flex flex-col items-center gap-3"
              >
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  className="aspect-square w-full rounded-full border border-gold-100 transition-transform duration-300 group-hover:scale-105"
                />
                <span className="text-sm font-medium group-hover:text-gold-700">
                  {category.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}