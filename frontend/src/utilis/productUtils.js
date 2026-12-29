export const LIST_KEYS = ['category', 'metal', 'purity', 'diamond', 'occasion', 'collection', 'gift'];

// URL query -> one clean filters object
export function parseFilters(params) {
    const filters = {};
    LIST_KEYS.forEach((key) => { filters[key] = [...new Set(params.getAll(key))]; });
    // The header links to ?metal=diamond. Diamond is a stone, not a metal.
    if (filters.metal.includes('diamond')) {
        filters.metal = filters.metal.filter((m) => m !== 'diamond');
        if (!filters.diamond.includes('yes')) filters.diamond.push('yes');
    }
    filters.price = params.get('price') || '';
    filters.search = params.get('search') || '';
    filters.sort = params.get('sort') || 'popular';
    filters.page = Math.max(1, parseInt(params.get('page'), 10) || 1);
    return filters;
}

// filters object -> URL query
export function toSearchParams(filters) {
    const params = new URLSearchParams();
    LIST_KEYS.forEach((key) => filters[key].forEach((v) => params.append(key, v)));
    if (filters.price) params.set('price', filters.price);
    if (filters.search) params.set('search', filters.search);
    if (filters.sort !== 'popular') params.set('sort', filters.sort);
    if (filters.page > 1) params.set('page', String(filters.page));
    return params;
}

const matchesAny = (selected, values) =>
    selected.length === 0 || values.some((v) => selected.includes(v));

// Matches the start of words, so "ring" does not match "earrings".
function matchesSearch(product, search) {
    const words = [product.name, product.category, product.metal, product.collection, product.diamond && 'diamond']
        .filter(Boolean).join(' ').toLowerCase().split(/[\s-]+/);
    return search.toLowerCase().split(/\s+/).filter(Boolean)
        .map((t) => (t.length > 3 ? t.replace(/s$/, '') : t))
        .every((term) => words.some((w) => w.startsWith(term)));
}

export function filterProducts(products, f) {
    const [min, max] = f.price ? f.price.split('-').map(Number) : [0, Infinity];
    return products.filter((p) =>
        matchesAny(f.category, [p.category]) &&
        matchesAny(f.metal, [p.metal]) &&
        matchesAny(f.purity, [p.purity]) &&
        matchesAny(f.diamond, p.diamond ? [p.diamond, 'yes'] : []) &&
        matchesAny(f.occasion, p.occasions) &&
        matchesAny(f.collection, [p.collection]) &&
        matchesAny(f.gift, p.gifts) &&
        p.price >= min && p.price <= max &&
        matchesSearch(p, f.search));
}

const sorters = {
    popular: (a, b) => b.popularity - a.popularity,
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
};
// Copy first: sort() changes the array it is called on.
export const sortProducts = (list, sort) => [...list].sort(sorters[sort] || sorters.popular);

export function paginate(list, page, perPage) {
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    const current = Math.min(page, totalPages);
    const start = (current - 1) * perPage;
    return { items: list.slice(start, start + perPage), page: current, totalPages, total: list.length };
}