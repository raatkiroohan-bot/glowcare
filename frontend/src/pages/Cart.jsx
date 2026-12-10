import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../components/ProductCard.jsx';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, shipping, total, count } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-14 h-14 text-beige mx-auto mb-5" />
        <h1 className="font-display text-3xl font-medium">Your bag is empty</h1>
        <p className="text-earth mt-3">Add a little glow to it — your skin will thank you.</p>
        <Link to="/shop" className="inline-block mt-7 bg-ink text-ivory px-8 py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl md:text-4xl font-medium">Your Bag ({count})</h1>

      <div className="grid lg:grid-cols-3 gap-10 mt-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.slug} className="bg-white rounded-2xl border border-sand p-4 flex gap-4">
              <Link to={`/product/${item.slug}`} className="shrink-0">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-xl object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-earth">{item.category}</p>
                    <Link to={`/product/${item.slug}`}>
                      <h3 className="font-display text-lg font-medium leading-snug hover:text-terracotta">{item.name}</h3>
                    </Link>
                  </div>
                  <button onClick={() => removeFromCart(item.slug)} aria-label="Remove item" className="text-earth hover:text-red-600 h-fit">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-beige rounded-full bg-ivory">
                    <button onClick={() => updateQuantity(item.slug, item.quantity - 1)} className="p-2" aria-label="Decrease quantity">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-7 text-center text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.slug, item.quantity + 1)} className="p-2" aria-label="Increase quantity">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                </div>
                <p className="text-sm text-earth mt-1">{formatPrice(item.price)} each</p>
              </div>
            </div>
          ))}
          <Link to="/shop" className="inline-block text-sm font-medium text-terracotta underline underline-offset-4">
            ← Continue shopping
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-sand p-6 h-fit lg:sticky lg:top-32">
          <h2 className="font-display text-xl font-medium mb-5">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-earth">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between">
              <span className="text-earth">Shipping</span>
              <span>{shipping === 0 ? <span className="text-sage font-medium">FREE</span> : formatPrice(shipping)}</span>
            </div>
            <div className="border-t border-sand pt-3 flex justify-between font-semibold text-base">
              <span>Total</span><span>{formatPrice(total)}</span>
            </div>
          </div>
          <div className="flex items-start gap-2 bg-cream rounded-xl px-3.5 py-3 mt-5 text-xs text-earth">
            <Truck className="w-4 h-4 shrink-0 mt-0.5" />
            {subtotal > 999
              ? 'You have unlocked FREE shipping.'
              : `Add ${formatPrice(1000 - subtotal)} more to unlock free shipping.`}
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full mt-5 bg-ink text-ivory py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors"
          >
            Proceed to Checkout
          </button>
          <p className="text-xs text-earth text-center mt-3">Demo checkout — no real payment is taken.</p>
        </div>
      </div>
    </div>
  );
}
