import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Container from '../../common/Container.jsx';
import MegaMenu from './MegaMenu.jsx';
import { navItems } from '../../../data/navigation.js';

export default function NavBar() {
  const [activeIndex, setActiveIndex] = useState(null);
  const close = () => setActiveIndex(null);

  // Close the open menu when Escape is pressed.
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey); // cleanup
  }, []);

  const linkClass =
    'flex items-center gap-1 py-3 text-[13px] font-medium uppercase tracking-wide text-ink hover:text-gold-700';

  return (
    <div className="hidden border-t border-gold-100 xl:block" onMouseLeave={close}>
      <nav aria-label="Main navigation">
        <Container>
          <ul className="flex items-center justify-between">
            {navItems.map((item, index) => {
              const hasMega = Boolean(item.mega);
              const isActive = activeIndex === index;

              return (
                <li
                  key={item.label}
                  onMouseEnter={() => setActiveIndex(hasMega ? index : null)}
                >
                  {hasMega ? (
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveIndex(isActive ? null : index)}
                      className={`${linkClass} ${isActive ? 'text-gold-700' : ''}`}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${isActive ? 'rotate-180' : ''}`}
                      />
                    </button>
                  ) : (
                    <Link to={item.path} className={linkClass}>
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </nav>

      {activeIndex !== null && (
        <MegaMenu data={navItems[activeIndex].mega} onNavigate={close} />
      )}
    </div>
  );
}