import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import SafeImage from '../common/SafeImage';
import { formatPrice, getDiscountPercent } from '../../utilis/priceUtils';

export default function ProductCard({ product, onQuickView }) {
  const [liked, setLiked] = useState(false); // Phase 7 replaces this
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="group relative">
      <div className="relative overflow-hidden rounded-sm">
        <Link to={`/product/${product.id}`} className="block">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="aspect-square w-full transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute inset-x-2 bottom-2 flex items-center justify-center gap-2 rounded-sm bg-white/95 py-2 text-xs font-medium uppercase tracking-wider lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
          >
            <Eye size={14} /> Quick View
          </button>
        )}
      </div>

      {product.badge && (
        <span className="absolute left-2 top-2 rounded-sm bg-gold-500 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white">
          {product.badge}
        </span>
      )}

      <button
        type="button"
        onClick={() => setLiked((prev) => !prev)}
        aria-pressed={liked}
        aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        className="absolute right-2 top-2 rounded-full bg-white/90 p-2 text-gold-700 shadow-sm hover:bg-white"
      >
        <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
      </button>

      <div className="mt-3">
        <Link to={`/product/${product.id}`} className="text-sm font-medium hover:text-gold-700">
          {product.name}
        </Link>
        <div className="mt-1 flex flex-wrap items-baseline gap-2">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          {discount > 0 && (
            <>
              <span className="text-xs text-ink/50 line-through">{formatPrice(product.originalPrice)}</span>
              <span className="text-xs font-medium text-green-700">{discount}% off</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}