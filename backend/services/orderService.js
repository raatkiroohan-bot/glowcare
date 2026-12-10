/**
 * Order service — the single place orders are created.
 *
 * PRICE INTEGRITY: the client never sets prices. Every item's price is
 * looked up from the database (or the in-memory store when MongoDB is
 * down) and the subtotal / shipping / total are recalculated server-side.
 * Any `total` / `price` sent by the client is ignored.
 *
 * The returned order object is deliberately shaped for marketing
 * integrations (orderId, total, currency, items with productId/name/
 * price/quantity) so a purchase event can be emitted later by the
 * frontend — no tracking code lives in this codebase.
 */
const Order = require('../models/Order');
const Product = require('../models/Product');
const { isConnected } = require('../config/db');
const store = require('../store');
const { isValidEmail, isValidPincode, isValidPhone } = require('../middleware/validate');

const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;

function generateOrderId() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `GC-${ymd}-${rand}`;
}

function validateCustomer(customer) {
  const errors = {};
  if (!customer || typeof customer !== 'object') return { _all: 'Customer details are required' };
  if (!customer.name || customer.name.trim().length < 2) errors.name = 'Please enter your full name';
  if (!isValidEmail(customer.email)) errors.email = 'Please enter a valid email address';
  if (!isValidPhone(customer.phone)) errors.phone = 'Please enter a valid 10-digit Indian mobile number';
  if (!customer.address || customer.address.trim().length < 5) errors.address = 'Please enter your full address';
  if (!customer.city || customer.city.trim().length < 2) errors.city = 'Please enter your city';
  if (!customer.state || customer.state.trim().length < 2) errors.state = 'Please enter your state';
  if (!isValidPincode(customer.pincode)) errors.pincode = 'Please enter a valid 6-digit pincode';
  return errors;
}

async function findProductById(id) {
  if (isConnected()) {
    // id may be a Mongo ObjectId or a slug
    let doc = null;
    try { doc = await Product.findById(id); } catch (e) { /* not an ObjectId */ }
    if (!doc) doc = await Product.findOne({ slug: id });
    return doc;
  }
  return store.getProducts().find((p) => p._id === id || p.slug === id) || null;
}

async function createOrder(payload) {
  const { customer, items } = payload || {};
  const errors = validateCustomer(customer);
  if (Object.keys(errors).length) {
    const err = new Error('Invalid customer details');
    err.status = 400; err.errors = errors;
    throw err;
  }
  if (!Array.isArray(items) || items.length === 0) {
    const err = new Error('Order must contain at least one item');
    err.status = 400;
    throw err;
  }

  // Re-price every item from the server's own catalogue. Frontend
  // prices/totals are ignored entirely.
  const pricedItems = [];
  for (const item of items) {
    const productId = item.productId || item.product || item.slug;
    const quantity = Number(item.quantity);
    if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      const err = new Error('Invalid order item');
      err.status = 400;
      throw err;
    }
    const product = await findProductById(productId);
    if (!product) {
      const err = new Error(`Product not found: ${productId}`);
      err.status = 400;
      throw err;
    }
    if (product.stock != null && product.stock < quantity) {
      const err = new Error(`Insufficient stock for ${product.name}`);
      err.status = 400;
      throw err;
    }
    pricedItems.push({
      product: product._id || product.slug,
      productId: String(product._id || product.slug),
      name: product.name,
      price: product.price, // server-side price — never from the client
      quantity,
      image: product.image,
    });
  }

  const subtotal = pricedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const orderData = {
    orderId: generateOrderId(),
    customer: {
      name: customer.name.trim(),
      email: customer.email.trim().toLowerCase(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      city: customer.city.trim(),
      state: customer.state.trim(),
      pincode: customer.pincode.trim(),
    },
    items: pricedItems,
    subtotal,
    shipping,
    total,
    currency: 'INR',
    paymentMethod: 'demo',
    status: 'confirmed',
  };

  if (isConnected()) {
    const saved = await Order.create(orderData);
    return saved.toObject();
  }
  const record = { ...orderData, createdAt: new Date().toISOString(), _id: orderData.orderId };
  store.getOrders().push(record);
  return record;
}

async function getOrderById(orderId) {
  if (isConnected()) {
    return Order.findOne({ orderId }).lean();
  }
  return store.getOrders().find((o) => o.orderId === orderId) || null;
}

module.exports = { createOrder, getOrderById, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE };
