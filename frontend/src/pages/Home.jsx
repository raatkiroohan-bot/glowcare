import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Leaf, Rabbit, Truck } from 'lucide-react';
import { getProducts } from '../services/api.js';
import fallbackProducts from '../data/fallbackProducts.js';
import ProductCard from '../components/ProductCard.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const CATEGORIES = [
  { category: 'Cleanser', blurb: 'Gentle daily washes', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop' },
  { category: 'Serum', blurb: 'Targeted treatments', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
  { category: 'Moisturizer', blurb: 'Deep, lasting hydration', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop' },
  { category: 'Sunscreen', blurb: 'Invisible daily SPF', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=800&auto=format&fit=crop' },
];

const BENEFITS = [
  { icon: FlaskConical, title: 'Dermatologist Tested', text: 'Every formula is tested by dermatologists on Indian skin tones and climates.' },
  { icon: Leaf, title: 'Clean Ingredients', text: 'No parabens, sulphates or artificial dyes. Only what your skin actually needs.' },
  { icon: Rabbit, title: 'Cruelty Free', text: 'Never tested on animals. Certified cruelty free, always.' },
  { icon: Truck, title: 'Free Shipping over ₹999', text: 'Fast, careful delivery across India — free on orders above ₹999.' },
];

const TESTIMONIALS = [
  { quote: 'The Vitamin C serum gave me a glow I had not seen in years. My dark spots faded in about a month, and it never irritated my skin.', name: 'Ananya Sharma', detail: 'Mumbai · Verified buyer' },
  { quote: 'Finally a sunscreen with zero white cast that sits well under makeup. I wear it every single day, even indoors.', name: 'Rohan Mehta', detail: 'Bengaluru · Verified buyer' },
  { quote: 'My barrier was wrecked from over-exfoliating. The Ceramide Night Cream repaired it in two weeks. This is my third jar.', name: 'Priya Nair', detail: 'Kochi · Verified buyer' },
];

export default function Home() {
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((list) => { if (list.length) setProducts(list); })
      .catch(() => { /* fall back to local catalogue */ })
      .finally(() => setLoading(false));
  }, []);

  const featured = products.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-4">
              Clean · Honest · Effective
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-medium leading-[1.05] text-ink">
              Skin first.<br />Glow always.
            </h1>
            <p className="text-earth text-lg mt-5 leading-relaxed max-w-lg">
              Premium skincare made for Indian skin — clean ingredients, honest labels and
              formulas that actually work. No noise, no nonsense.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/shop" className="inline-flex items-center gap-2 bg-ink text-ivory px-7 py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors">
                Shop Skincare <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/shop?bestSeller=true" className="inline-flex items-center gap-2 bg-white border border-beige text-ink px-7 py-3.5 rounded-full text-sm font-medium hover:border-accent transition-colors">
                Best Sellers
              </Link>
            </div>
            <div className="flex gap-8 mt-10">
              <div><p className="font-display text-2xl font-semibold">12</p><p className="text-sm text-earth">Hero products</p></div>
              <div><p className="font-display text-2xl font-semibold">4.6★</p><p className="text-sm text-earth">Average rating</p></div>
              <div><p className="font-display text-2xl font-semibold">2,500+</p><p className="text-sm text-earth">Happy customers</p></div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1000&auto=format&fit=crop"
              alt="GlowCare skincare products"
              className="rounded-3xl w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-5 left-5 bg-white rounded-2xl shadow-lg px-5 py-4 flex items-center gap-3">
              <span className="font-display text-3xl font-semibold text-terracotta">4.8</span>
              <span className="text-sm text-earth leading-tight">Average rating<br />across 2,500+ reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading eyebrow="Shop by Category" title="Find your ritual" subtitle="Simple, focused categories — each product earns its place on your shelf." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((c) => <CategoryCard key={c.category} {...c} />)}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <SectionHeading eyebrow="Featured" title="Loved by skin experts" />
        {loading && products.length === 0 ? (
          <p className="text-center text-earth">Loading products…</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        )}
      </section>

      {/* Best sellers */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <SectionHeading eyebrow="Best Sellers" title="The ones everyone repurchases" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellers.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading eyebrow="Why GlowCare" title="Honest skincare, end to end" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((b) => (
            <div key={b.title} className="bg-white rounded-2xl border border-sand p-6 text-center">
              <b.icon className="w-8 h-8 text-terracotta mx-auto mb-4" />
              <h3 className="font-display text-lg font-medium">{b.title}</h3>
              <p className="text-sm text-earth mt-2 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <SectionHeading eyebrow="Real Results" title="What our customers say" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => <TestimonialCard key={t.name} {...t} />)}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <Newsletter />
      </section>
    </div>
  );
}
