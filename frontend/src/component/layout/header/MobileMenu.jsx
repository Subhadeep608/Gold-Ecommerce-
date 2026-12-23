import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, ChevronDown } from 'lucide-react';
import { navItems } from '../../../data/navigation';

export default function MobileMenu({ isOpen, onClose }) {
  const [openIndex, setOpenIndex] = useState(null); // which accordion section is expanded

  // Lock page scroll while the drawer is open, and close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-50 bg-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}

      {isOpen && (
        <motion.aside
          key="drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85%] flex-col bg-white shadow-xl"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'tween', duration: 0.25 }}
        >
          <div className="flex items-center justify-between border-b border-gold-100 px-4 py-4">
            <span className="font-title text-xl font-semibold text-gold-700">Menu</span>
            <button type="button" onClick={onClose} aria-label="Close menu" className="p-1">
              <X size={22} />
            </button>
          </div>

          <ul className="flex-1 overflow-y-auto">
            {navItems.map((item, index) => {
              const expanded = openIndex === index;

              return (
                <li key={item.label} className="border-b border-gold-100/60">
                  {item.mega ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setOpenIndex(expanded ? null : index)}
                        className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-medium uppercase tracking-wide"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {expanded && (
                        <div className="bg-cream px-4 pb-4">
                          {item.mega.columns.map((column) => (
                            <div key={column.title} className="pt-3">
                              <p className="text-xs uppercase tracking-widest text-gold-700">
                                {column.title}
                              </p>
                              <ul className="mt-2 space-y-2">
                                {column.links.map((link) => (
                                  <li key={link.label}>
                                    <Link
                                      to={link.path}
                                      onClick={onClose}
                                      className="text-sm text-ink/80"
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          <Link
                            to={item.path}
                            onClick={onClose}
                            className="mt-4 inline-block text-sm font-medium text-gold-700 underline"
                          >
                            View all {item.label}
                          </Link>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={onClose}
                      className="block px-4 py-3.5 text-sm font-medium uppercase tracking-wide"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}