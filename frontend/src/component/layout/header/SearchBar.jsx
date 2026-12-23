import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the browser's default page reload
    const term = query.trim();
    if (!term) return;
    navigate(`/products?search=${encodeURIComponent(term)}`);
    setQuery('');
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex items-center rounded-full border border-gold-100 bg-cream px-4 focus-within:border-gold-500"
    >
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search rings, necklaces, diamonds..."
        aria-label="Search jewellery"
        className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-ink/40"
      />
      <button type="submit" aria-label="Search" className="text-gold-700 hover:text-gold-500">
        <Search size={18} />
      </button>
    </form>
  );
}