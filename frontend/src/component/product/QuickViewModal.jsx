import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import SafeImage from '../common/SafeImage';
import useOverlay from '../../hooks/useOverlay';
import { formatPrice } from '../../utilis/priceUtils';

export default function QuickViewModal({ product, onClose }) {
  useOverlay(Boolean(product), onClose);
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-full w-full max-w-2xl gap-6 overflow-y-auto rounded-sm bg-white p-5 sm:grid-cols-2"
      >
        <button type="button" autoFocus onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-white p-1">
          <X size={20} />
        </button>
        <SafeImage src={product.image} alt={product.name} className="aspect-square w-full rounded-sm" />
        <div className="self-center">
          <h2 className="text-2xl font-semibold">{product.name}</h2>
          <p className="mt-2 text-xl font-semibold text-gold-700">{formatPrice(product.price)}</p>
          <p className="mt-2 text-sm capitalize text-ink/60">
            {product.metal} · {product.purity} · {product.category}
          </p>
          <Link to={`/product/${product.id}`} className="mt-5 inline-block text-sm font-medium text-gold-700 underline">
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}