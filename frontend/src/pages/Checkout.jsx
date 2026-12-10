import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { createOrder } from '../services/api.js';
import { formatPrice } from '../components/ProductCard.jsx';

const initialForm = {
  name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '',
};

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [serverError, setServerError] = useState(null);
  const [placing, setPlacing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-medium">Nothing to check out</h1>
        <p className="text-earth mt-3">Your bag is empty — add a product first.</p>
        <Link to="/shop" className="inline-block mt-7 bg-ink text-ivory px-8 py-3.5 rounded-full text-sm font-medium">
          Shop Skincare
        </Link>
      </div>
    );
  }

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Please enter a valid email address';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) e.phone = 'Please enter a valid 10-digit mobile number';
    if (form.address.trim().length < 5) e.address = 'Please enter your full address';
    if (form.city.trim().length < 2) e.city = 'Please enter your city';
    if (form.state.trim().length < 2) e.state = 'Please enter your state';
    if (!/^[1-9][0-9]{5}$/.test(form.pincode.trim())) e.pincode = 'Please enter a valid 6-digit pincode';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setPlacing(true);
    try {
      const order = await createOrder({
        customer: form,
        items: items.map((i) => ({
          productId: i.productId,
          slug: i.slug,
          quantity: i.quantity,
        })),
      });
      clearCart();
      navigate(`/order-success/${order.orderId}`);
    } catch (err) {
      setServerError(err.message || 'Could not place your order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  const inputCls = (key) =>
    `w-full bg-white border rounded-xl px-4 py-3 text-sm focus:border-accent ${
      errors[key] ? 'border-red-400' : 'border-beige'
    }`;

  const field = (key, label, props = {}) => (
    <div className={props.full ? '' : ''}>
      <label className="block text-sm font-medium mb-1.5" htmlFor={key}>{label}</label>
      <input
        id={key}
        value={form[key]}
        onChange={(e) => setField(key, e.target.value)}
        className={inputCls(key)}
        {...props}
      />
      {errors[key] && <p className="text-xs text-red-600 mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl md:text-4xl font-medium">Checkout</h1>
      <p className="text-earth mt-2 text-sm">Demo checkout — no real payment is processed.</p>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10 mt-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl border border-sand p-6">
            <h2 className="font-display text-xl font-medium mb-5">Delivery details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {field('name', 'Full name', { placeholder: 'Ananya Sharma', full: true })}
              {field('email', 'Email', { type: 'email', placeholder: 'you@example.com' })}
              {field('phone', 'Phone', { type: 'tel', placeholder: '98765 43210' })}
              <div className="sm:col-span-2">
                {field('address', 'Address', { placeholder: 'Flat, street, area' })}
              </div>
              {field('city', 'City', { placeholder: 'Mumbai' })}
              {field('state', 'State', { placeholder: 'Maharashtra' })}
              {field('pincode', 'Pincode', { placeholder: '400001', maxLength: 6, inputMode: 'numeric' })}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-sand p-6">
            <h2 className="font-display text-xl font-medium mb-1">Payment method</h2>
            <p className="text-xs text-earth mb-4">Demo only — no real payment is taken for any option.</p>
            <div className="space-y-3">
              {[
                { id: 'COD', label: 'Cash on Delivery', desc: 'Pay when your order arrives' },
                { id: 'UPI', label: 'UPI (Demo)', desc: 'Simulated UPI payment' },
                { id: 'CARD', label: 'Card (Demo)', desc: 'Simulated card payment' },
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex items-start gap-3 border rounded-xl px-4 py-3.5 cursor-pointer ${
                    paymentMethod === m.id ? 'border-accent bg-cream' : 'border-beige'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id)}
                    className="mt-1 accent-[#7A6A58]"
                  />
                  <span>
                    <span className="block text-sm font-medium">{m.label}</span>
                    <span className="block text-xs text-earth">{m.desc}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="bg-white rounded-2xl border border-sand p-6 h-fit lg:sticky lg:top-32">
          <h2 className="font-display text-xl font-medium mb-5">Order Summary</h2>
          <ul className="space-y-3 mb-5">
            {items.map((item) => (
              <li key={item.slug} className="flex gap-3 items-center">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-earth">Qty {item.quantity}</p>
                </div>
                <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-2 text-sm border-t border-sand pt-4">
            <div className="flex justify-between"><span className="text-earth">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-earth">Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
            <div className="flex justify-between font-semibold text-base pt-2 border-t border-sand"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
          {serverError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 mt-4">{serverError}</p>
          )}
          <button
            type="submit"
            disabled={placing}
            className="w-full mt-5 bg-ink text-ivory py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors disabled:opacity-60"
          >
            {placing ? 'Placing your order…' : `Place Order · ${formatPrice(total)}`}
          </button>
          <p className="text-xs text-earth text-center mt-3">Prices are verified on the server before your order is confirmed.</p>
        </div>
      </form>
    </div>
  );
}
