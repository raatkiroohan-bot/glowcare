const express = require('express');
const Product = require('../models/Product');
const { isConnected } = require('../config/db');
const store = require('../store');

const router = express.Router();

function applyFilters(list, q) {
  let out = [...list];
  if (q.category) out = out.filter((p) => p.category.toLowerCase() === q.category.toLowerCase());
  if (q.search) {
    const s = q.search.toLowerCase();
    out = out.filter((p) =>
      p.name.toLowerCase().includes(s) ||
      p.description.toLowerCase().includes(s) ||
      p.category.toLowerCase().includes(s)
    );
  }
  if (q.minPrice != null) out = out.filter((p) => p.price >= Number(q.minPrice));
  if (q.maxPrice != null) out = out.filter((p) => p.price <= Number(q.maxPrice));
  if (q.featured === 'true') out = out.filter((p) => p.isFeatured);
  if (q.bestSeller === 'true') out = out.filter((p) => p.isBestSeller);
  switch (q.sort) {
    case 'price-asc': out.sort((a, b) => a.price - b.price); break;
    case 'price-desc': out.sort((a, b) => b.price - a.price); break;
    case 'rating': out.sort((a, b) => b.rating - a.rating); break;
    case 'newest': out.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)); break;
    default: break;
  }
  return out;
}

// GET /api/products?category&search&minPrice&maxPrice&sort&featured&bestSeller
router.get('/', async (req, res, next) => {
  try {
    let products;
    if (isConnected()) {
      const query = {};
      if (req.query.category) query.category = req.query.category;
      if (req.query.search) {
        query.$or = [
          { name: { $regex: req.query.search, $options: 'i' } },
          { description: { $regex: req.query.search, $options: 'i' } },
        ];
      }
      if (req.query.minPrice || req.query.maxPrice) {
        query.price = {};
        if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
        if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
      }
      if (req.query.featured === 'true') query.isFeatured = true;
      if (req.query.bestSeller === 'true') query.isBestSeller = true;
      const sortMap = {
        'price-asc': { price: 1 },
        'price-desc': { price: -1 },
        rating: { rating: -1 },
        newest: { createdAt: -1 },
      };
      products = await Product.find(query).sort(sortMap[req.query.sort] || {}).lean();
    } else {
      products = applyFilters(store.getProducts(), req.query);
    }
    res.json({ success: true, count: products.length, products });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    let product = null;
    if (isConnected()) {
      product = await Product.findOne({ slug: req.params.slug }).lean();
    } else {
      product = store.getProducts().find((p) => p.slug === req.params.slug) || null;
    }
    if (!product) {
      const err = new Error('Product not found');
      err.status = 404;
      throw err;
    }
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
