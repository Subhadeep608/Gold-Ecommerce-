import { Link } from 'react-router-dom';
import Container from '../../common/Container';

export default function MegaMenu({ data, onNavigate }) {
  return (
    <div className="absolute inset-x-0 top-full border-t border-gold-100 bg-white shadow-xl">
      <Container className="grid grid-cols-4 gap-8 py-8">
        {data.columns.map((column) => (
          <div key={column.title}>
            <h3 className="mb-3 font-title text-lg font-semibold text-gold-700">
              {column.title}
            </h3>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    onClick={onNavigate}
                    className="text-sm text-ink/70 hover:text-gold-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col justify-center rounded-sm bg-linear-to-br from-blush to-gold-50 p-6">
          <p className="text-xs uppercase tracking-widest text-gold-700">
            {data.featured.eyebrow}
          </p>
          <h3 className="mt-2 font-title text-xl font-semibold leading-snug">
            {data.featured.title}
          </h3>
          <Link
            to={data.featured.path}
            onClick={onNavigate}
            className="mt-4 text-sm font-medium text-gold-700 underline underline-offset-4"
          >
            {data.featured.cta}
          </Link>
        </div>
      </Container>
    </div>
  );
}