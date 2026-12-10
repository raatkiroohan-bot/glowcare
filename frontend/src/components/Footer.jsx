import { Link } from 'react-router-dom';
import { useState } from 'react';
import { subscribeNewsletter } from '../services/api.js';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await subscribeNewsletter(email.trim());
      setNote(data.message);
      setEmail('');
    } catch (err) {
      setNote(err.message);
    }
  };

  return (
    <footer className="bg-ink text-ivory mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold">Glow<span className="text-terracotta">Care</span></p>
          <p className="text-sm text-white/70 mt-3 leading-relaxed">
            Premium skincare, honestly made. Clean ingredients, dermatologist tested, cruelty free — made for Indian skin.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/shop" className="hover:text-white">All Products</Link></li>
            <li><Link to="/shop?category=Serum" className="hover:text-white">Serums</Link></li>
            <li><Link to="/shop?category=Moisturizer" className="hover:text-white">Moisturisers</Link></li>
            <li><Link to="/shop?category=Sunscreen" className="hover:text-white">Sunscreen</Link></li>
            <li><Link to="/shop?category=Cleanser" className="hover:text-white">Cleansers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Help</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/cart" className="hover:text-white">Your Bag</Link></li>
            <li><span>Shipping — free over ₹999</span></li>
            <li><span>Returns within 15 days</span></li>
            <li><span>hello@glowcare.in</span></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Stay in the glow</h4>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 min-w-0 bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-sm placeholder:text-white/50 focus:border-white/60"
            />
            <button type="submit" className="bg-terracotta text-white text-sm font-medium px-4 py-2.5 rounded-full hover:opacity-90">
              Join
            </button>
          </form>
          {note && <p className="text-xs text-white/70 mt-2">{note}</p>}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row gap-2 items-center justify-between text-xs text-white/60">
          <p>© 2026 GlowCare. All rights reserved.</p>
          <p>Demo checkout — no real payments are processed.</p>
        </div>
      </div>
    </footer>
  );
}
