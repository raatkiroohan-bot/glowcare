const express = require('express');
const Subscriber = require('../models/Subscriber');
const { isConnected } = require('../config/db');
const store = require('../store');
const { isValidEmail } = require('../middleware/validate');

const router = express.Router();

// POST /api/newsletter
router.post('/', async (req, res, next) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      const err = new Error('Please enter a valid email address');
      err.status = 400;
      throw err;
    }
    if (isConnected()) {
      const existing = await Subscriber.findOne({ email });
      if (existing) {
        return res.json({ success: true, message: 'You are already subscribed. Welcome back!' });
      }
      await Subscriber.create({ email });
    } else {
      const existing = store.getSubscribers().find((s) => s.email === email);
      if (existing) {
        return res.json({ success: true, message: 'You are already subscribed. Welcome back!' });
      }
      store.getSubscribers().push({ email, subscribedAt: new Date().toISOString() });
    }
    res.status(201).json({ success: true, message: 'Subscribed! Welcome to the GlowCare family.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
