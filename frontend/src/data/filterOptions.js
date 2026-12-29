const toOptions = (pairs) => pairs.map(([value, label]) => ({ value, label }));

export const filterGroups = [
    { key: 'category', title: 'Category', options: toOptions([['rings', 'Rings'], ['earrings', 'Earrings'], ['necklaces', 'Necklaces'], ['pendants', 'Pendants'], ['bangles', 'Bangles'], ['bracelets', 'Bracelets'], ['mangalsutra', 'Mangalsutra'], ['chains', 'Chains'], ['bands', 'Bands']]) },

    { key: 'metal', title: 'Metal Type', options: toOptions([['gold', 'Gold'], ['platinum', 'Platinum']]) },

    { key: 'purity', title: 'Purity', options: toOptions([['22k', '22 Karat'], ['18k', '18 Karat'], ['14k', '14 Karat'], ['950', 'Platinum 950']]) },

    { key: 'diamond', title: 'Diamond Type', options: toOptions([['yes', 'Any Diamond'], ['solitaire', 'Solitaire'], ['cluster', 'Cluster'], ['eternity', 'Eternity']]) },

    { key: 'occasion', title: 'Occasion', options: toOptions([['daily', 'Daily Wear'], ['wedding', 'Wedding'], ['festive', 'Festive'], ['engagement', 'Engagement'], ['anniversary', 'Anniversary'], ['party', 'Party Wear'], ['couple', 'Couple']]) },
    
    { key: 'collection', title: 'Collection', options: toOptions([['bridal-bloom', 'Bridal Bloom'], ['heritage-gold', 'Heritage Gold'], ['everyday-glow', 'Everyday Glow'], ['temple', 'Temple'], ['floral', 'Floral'], ['minimal', 'Minimal'], ['noor-signature', 'Noor Signature'], ['solitaire-atelier', 'Solitaire Atelier'], ['pearl-petal', 'Pearl & Petal'], ['platinum-edit', 'Platinum Edit']]) },
    { key: 'gift', title: 'Gifts', options: toOptions([['her', 'For Her'], ['him', 'For Him'], ['kids', 'For Kids'], ['birthday', 'Birthday'], ['anniversary', 'Anniversary'], ['wedding', 'Wedding']]) },
];

export const priceOptions = toOptions([['0-10000', 'Under ₹10,000'], ['10000-30000', '₹10,000 - ₹30,000'], ['30000-50000', '₹30,000 - ₹50,000'], ['50000-999999', 'Above ₹50,000']]);

export const sortOptions = toOptions([['popular', 'Popularity'], ['newest', 'Newest First'], ['price-asc', 'Price: Low to High'], ['price-desc', 'Price: High to Low']]);