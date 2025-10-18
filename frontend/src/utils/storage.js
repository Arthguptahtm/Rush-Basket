// Simple localStorage-backed stores for products and orders

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

// Products storage (custom products created via admin)
const PRODUCTS_KEY = 'custom_products_v1';

export function getCustomProducts() {
  return readJSON(PRODUCTS_KEY, []);
}

export function addCustomProduct(product) {
  const next = [...getCustomProducts(), product];
  writeJSON(PRODUCTS_KEY, next);
  return product;
}

export function updateCustomProduct(id, update) {
  const next = getCustomProducts().map(p => (p.id === id ? { ...p, ...update } : p));
  writeJSON(PRODUCTS_KEY, next);
}

export function deleteCustomProduct(id) {
  const next = getCustomProducts().filter(p => p.id !== id);
  writeJSON(PRODUCTS_KEY, next);
}

// Orders storage
const ORDERS_KEY = 'orders_v1';

export function getOrders() {
  return readJSON(ORDERS_KEY, []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

export function addOrder(order) {
  const withMeta = { ...order, createdAt: Date.now() };
  const next = [withMeta, ...readJSON(ORDERS_KEY, [])];
  writeJSON(ORDERS_KEY, next);
  return withMeta;
}

export function updateOrder(id, update) {
  const next = readJSON(ORDERS_KEY, []).map(o => (o.id === id ? { ...o, ...update } : o));
  writeJSON(ORDERS_KEY, next);
}
