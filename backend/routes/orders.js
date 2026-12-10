const express = require('express');
const { createOrder, getOrderById } = require('../services/orderService');

const router = express.Router();

/**
 * POST /api/orders
 * Creates an order. Prices are recomputed server-side — the request
 * body's total/price fields are ignored. Returns the order summary
 * (orderId, total, currency, items, status, createdAt) so the client
 * can show a confirmation and, later, emit a purchase event.
 */
router.post('/', async (req, res, next) => {
  try {
    const order = await createOrder(req.body);
    res.status(201).json({
      success: true,
      orderId: order.orderId,
      total: order.total,
      subtotal: order.subtotal,
      shipping: order.shipping,
      currency: order.currency,
      items: order.items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      status: order.status,
      createdAt: order.createdAt,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:orderId', async (req, res, next) => {
  try {
    const order = await getOrderById(req.params.orderId);
    if (!order) {
      const err = new Error('Order not found');
      err.status = 404;
      throw err;
    }
    res.json({ success: true, order });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
