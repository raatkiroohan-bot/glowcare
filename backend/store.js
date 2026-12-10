/**
 * In-memory fallback store, used when MongoDB is unavailable.
 * Holds the same 12 seed products as data/products.js, plus orders
 * and newsletter subscribers created during the session.
 */
const seedProducts = require('./data/products');

let products = JSON.parse(JSON.stringify(seedProducts));
const orders = [];
const subscribers = [];

function getProducts() { return products; }
function setProducts(list) { products = list; }
function getOrders() { return orders; }
function getSubscribers() { return subscribers; }

module.exports = { getProducts, setProducts, getOrders, getSubscribers };
