import { sizeOptions, weights, carats } from '../data/productDetails.js';

export const getPurityLabel = (p) =>
    p.metal === 'platinum' ? `Platinum ${p.purity}` : `${p.purity.replace('k', '')} Karat`;

export function buildProductDetails(p) {
    const purityLabel = getPurityLabel(p);
    const material = p.metal === 'gold' ? `${purityLabel} gold` : purityLabel;
    return {
        ...p,
        images: [p.image, `/images/products/${p.id}-2.jpg`, `/images/products/${p.id}-3.jpg`],
        description: `${p.name}, crafted in ${material} and finished by hand for comfortable wear and lasting shine.`,
        purityLabel,
        weight: weights[p.id],
        size: sizeOptions[p.category] || null,
        diamondInfo: p.diamond
            ? { style: p.diamond, carat: carats[p.id], clarity: 'VS', colour: 'G-H' }
            : null,
    };
}

export function getRelated(all, product, limit = 4) {
    const score = (p) =>
        (p.category === product.category ? 3 : 0) +
        (p.collection === product.collection ? 2 : 0) +
        (p.metal === product.metal ? 1 : 0);
    return all
        .filter((p) => p.id !== product.id)
        .sort((a, b) => score(b) - score(a) || b.popularity - a.popularity)
        .slice(0, limit);
}

// MOCK delivery rules
export function getDeliveryEstimate(pin) {
    if (!/^[1-9]\d{5}$/.test(pin) || pin.startsWith('9')) return { available: false };
    const local = ['75', '76', '77'].includes(pin.slice(0, 2));
    return { available: true, days: local ? 3 : 6 };
}