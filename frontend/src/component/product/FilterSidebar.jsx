import { useId } from 'react';
import { filterGroups, priceOptions } from '../../data/filterOptions';

export default function FilterSidebar({ filters, toggle, apply, clearAll }) {
  const radioName = useId();

  return (
    <div className="text-sm">
      <div className="flex items-center justify-between pb-3">
        <h2 className="text-2xl font-semibold">Filters</h2>
        <button type="button" onClick={clearAll} className="text-gold-700 underline">Clear all</button>
      </div>

      <details open className="border-t border-gold-100 py-3">
        <summary className="cursor-pointer font-medium">Price Range</summary>
        {[{ value: '', label: 'Any price' }, ...priceOptions].map((o) => (
          <label key={o.label} className="mt-2 flex items-center gap-2">
            <input type="radio" name={radioName} checked={filters.price === o.value} onChange={() => apply({ price: o.value })} className="accent-gold-500" />
            {o.label}
          </label>
        ))}
      </details>

      {filterGroups.map((group) => (
        <details key={group.key} open className="border-t border-gold-100 py-3">
          <summary className="cursor-pointer font-medium">{group.title}</summary>
          {group.options.map((o) => (
            <label key={o.value} className="mt-2 flex items-center gap-2">
              <input type="checkbox" checked={filters[group.key].includes(o.value)} onChange={() => toggle(group.key, o.value)} className="accent-gold-500" />
              {o.label}
            </label>
          ))}
        </details>
      ))}
    </div>
  );
}