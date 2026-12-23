import { Link } from 'react-router-dom';
import { User, Heart, ShoppingBag } from 'lucide-react';

export default function HeaderActions({ wishlistCount = 0, cartCount = 0 }) {
  const actions = [
    { to: '/login', label: 'Account', icon: User, count: 0 },
    { to: '/wishlist', label: 'Wishlist', icon: Heart, count: wishlistCount },
    { to: '/cart', label: 'Cart', icon: ShoppingBag, count: cartCount },
  ];

  return (
    <div className="flex items-center gap-1 sm:gap-3">
      {actions.map(({ to, label, icon: Icon, count }) => (
        <Link
          key={label}
          to={to}
          aria-label={count > 0 ? `${label}, ${count} items` : label}
          className="relative rounded-full p-2 text-ink hover:bg-gold-50 hover:text-gold-700"
        >
          <Icon size={22} strokeWidth={1.5} />
          {count > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-medium text-white">
              {count}
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}