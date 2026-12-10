import { useState } from 'react';
import { Mail } from 'lucide-react';
import { subscribeNewsletter } from '../services/api.js';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      const data = await subscribeNewsletter(email.trim());
      setMessage(data.message || 'Subscribed! Welcome to GlowCare.');
      setEmail('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-sand/60 rounded-3xl px-6 py-12 md:p-14 text-center">
      <Mail className="w-8 h-8 text-terracotta mx-auto mb-4" />
      <h2 className="font-display text-3xl font-medium text-ink">Join the Glow List</h2>
      <p className="text-earth mt-2 max-w-md mx-auto">
        Skincare tips, early access to new launches and 10% off your first order. One thoughtful email a week — no spam.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 max-w-md mx-auto flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="flex-1 bg-white border border-beige rounded-full px-5 py-3 text-sm focus:border-accent"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-ink text-ivory text-sm font-medium px-7 py-3 rounded-full hover:bg-accent transition-colors disabled:opacity-60"
        >
          {loading ? 'Subscribing…' : 'Subscribe'}
        </button>
      </form>
      {message && <p className="text-sm text-sage mt-3 font-medium">{message}</p>}
      {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
    </section>
  );
}
