import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import Container from '../common/Container';
import NewsletterForm from '../forms/NewsletterForm';
import { footerColumns, socialLinks } from '../../data/footer';
import { config } from '../../utilis/config';

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-title text-3xl font-semibold text-gold-300">{config.appName}</p>
          <p className="mt-3 max-w-sm text-sm text-white/60">
            Fine jewellery crafted with care. Subscribe for new collections and exclusive offers.
          </p>
          <div className="mt-5 max-w-sm">
            <NewsletterForm />
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="font-title text-xl font-semibold text-gold-300">{column.title}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="hover:text-gold-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {config.appName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li className="flex items-center gap-1.5"><Phone size={13} /> +91 00000 00000</li>
            <li className="flex items-center gap-1.5"><Mail size={13} /> care@example.com</li>
            <li className="flex items-center gap-1.5"><MapPin size={13} /> India</li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}