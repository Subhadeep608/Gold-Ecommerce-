import { products } from '../data/products';
import { filterProducts, sortProducts, paginate } from '../utilis/productUtils';

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Used by the homepage sections (Trending, New Arrivals, Best Sellers, Wedding)
export async function getProductsByTag(tag, limit = 4) {
  await delay();
  return products.filter((p) => p.tags.includes(tag)).slice(0, limit);
}

// Used by the product listing page
// MOCK: later GET /api/products?<query>
export async function getProducts(filters, perPage = 12) {
  await delay();
  const list = sortProducts(filterProducts(products, filters), filters.sort);
  return paginate(list, filters.page, perPage);
}