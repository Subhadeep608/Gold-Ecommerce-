import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import SafeImage from '../common/SafeImage';
import { articles } from '../../data/content';

export default function ArticlesSection() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          title="Jewellery Guides"
          subtitle="Tips and stories from our experts"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="group overflow-hidden rounded-sm bg-white shadow-sm">
              <Link to={`/guides/${article.slug}`} className="block overflow-hidden">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="p-5">
                <p className="text-xs uppercase tracking-widest text-gold-700">
                  {article.category} · {article.date}
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug">
                  <Link to={`/guides/${article.slug}`} className="hover:text-gold-700">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-ink/60">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}