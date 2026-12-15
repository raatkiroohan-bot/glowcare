import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Package } from 'lucide-react';
import { getOrder } from '../services/api.js';
import { formatPrice } from '../components/ProductCard.jsx';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getOrder(orderId)
      .then((o) => setOrder(o))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [orderId]);

  useEffect(() => {
    if (!order || !window.fbq) return;

    const trackedKey = `meta_purchase_${order.orderId}`;
    if (sessionStorage.getItem(trackedKey)) return;

    window.fbq(
      'track',
      'Purchase',
      {
        value: order.total,
        currency: order.currency || 'INR',
        content_type: 'product',
        content_ids: order.items.map((item) => item.productId),
        contents: order.items.map((item) => ({
          id: item.productId,
          quantity: item.quantity,
          item_price: item.price,
        })),
      },
      { eventID: order.orderId }
    );

    sessionStorage.setItem(trackedKey, '1');
  }, [order]);

  if (loading) return <p className="text-center text-earth py-20">Loading your order…</p>;

  if (error || !order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="w-14 h-14 text-sage mx-auto mb-5" />
        <h1 className="font-display text-3xl font-medium">Thank you — your order is placed!</h1>
        <p className="text-earth mt-3">Order ID: <span className="font-semibold text-ink">{orderId}</span></p>
        <p className="text-sm text-earth mt-2">We could not reload the full order details just now, but your order was confirmed. A confirmation email is on its way.</p>
        <Link to="/shop" className="inline-block mt-7 bg-ink text-ivory px-8 py-3.5 rounded-full text-sm font-medium">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center">
        <CheckCircle2 className="w-16 h-16 text-sage mx-auto mb-5" />
        <h1 className="font-display text-3xl md:text-4xl font-medium">Thank you, {order.customer.name.split(' ')[0]}!</h1>
        <p className="text-earth mt-3">Your order is confirmed. We will email the delivery updates to {order.customer.email}.</p>
        <p className="mt-4 inline-block bg-cream border border-sand rounded-full px-5 py-2 text-sm">
          Order ID: <span className="font-semibold">{order.orderId}</span>
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-sand p-6 mt-10">
        <div className="flex items-center gap-2 mb-5">
          <Package className="w-5 h-5 text-accent" />
          <h2 className="font-display text-xl font-medium">Order summary</h2>
        </div>
        <ul className="divide-y divide-sand">
          {order.items.map((item, i) => (
            <li key={i} className="flex gap-3 items-center py-3">
              {item.image && <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.name}</p>
                <p className="text-xs text-earth">Qty {item.quantity} × {formatPrice(item.price)}</p>
              </div>
              <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-sm border-t border-sand pt-4 mt-2">
          <div className="flex justify-between"><span className="text-earth">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
          <div className="flex justify-between"><span className="text-earth">Shipping</span><span>{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span></div>
          <div className="flex justify-between font-semibold text-base pt-2 border-t border-sand"><span>Total</span><span>{formatPrice(order.total)}</span></div>
        </div>
        <p className="text-xs text-earth mt-4">
          Delivering to: {order.customer.address}, {order.customer.city}, {order.customer.state} {order.customer.pincode}
        </p>
      </div>

      <div className="text-center mt-8">
        <Link to="/shop" className="inline-block bg-ink text-ivory px-8 py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
