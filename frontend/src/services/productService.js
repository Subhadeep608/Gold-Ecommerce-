import { products } from '../data/products';
import { filterProducts, sortProducts, paginate } from '../utilis/productUtils.js';
import { buildProductDetails, getRelated, getDeliveryEstimate } from '../utilis/productDetailUtils.js';

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProductsByTag(tag, limit = 4) {
  await delay();
  return products.filter((p) => p.tags.includes(tag)).slice(0, limit);
}

export async function getProducts(filters, perPage = 12) {
  await delay();
  const list = sortProducts(filterProducts(products, filters), filters.sort);
  return paginate(list, filters.page, perPage);
}

export async function getProductDetails(id) {
  await delay();
  const product = products.find((p) => p.id === id);
  if (!product) return null;
  return { product: buildProductDetails(product), related: getRelated(products, product) };
}

export async function checkDelivery(pin) {
  await delay(400);
  return getDeliveryEstimate(pin);
}