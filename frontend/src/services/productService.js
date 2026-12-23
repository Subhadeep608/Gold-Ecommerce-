import { products } from '../data/products.js';

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// MOCK: later replace the body with
//   const res = await fetch(`${config.apiBaseUrl}/products?tag=${tag}&limit=${limit}`);
//   return res.json();
export async function getProductsByTag(tag, limit = 4) {
  await delay();
  return products.filter((p) => p.tags.includes(tag)).slice(0, limit);
}