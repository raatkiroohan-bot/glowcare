import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, Minus, Plus, ShoppingBag, Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { getProducts, getProduct } from '../services/api.js';
import fallbackProducts from '../data/fallbackProducts.js';
import { useCart } from '../context/CartContext.jsx';
import ProductCard, { formatPrice } from '../components/ProductCard.jsx';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    setActiveImage(0);
    getProduct(slug)
      .then((p) => {
        setProduct(p);
        return getProducts({ category: p.category });
      })
      .then((list) => setRelated(list.filter((p) => p.slug !== slug).slice(0, 4)))
      .catch(() => {
        const found = fallbackProducts.find((p) => p.slug === slug);
        setProduct(found || null);
        if (found) {
          setRelated(fallbackProducts.filter((p) => p.category === found.category && p.slug !== slug).slice(0, 4));
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p className="text-center text-earth py-20">Loading product…</p>;
  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="font-display text-2xl">Product not found</p>
        <Link to="/shop" className="text-terracotta underline mt-3 inline-block">Back to shop</Link>
      </div>
    );
  }

  const images = product.images && product.images.length ? product.images : [product.image];
  const discount = product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  const buyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-sm text-earth mb-6">
        <Link to="/" className="hover:text-ink">Home</Link> /{' '}
        <Link to="/shop" className="hover:text-ink">Shop</Link> /{' '}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <div className="bg-cream rounded-3xl overflow-hidden">
            <img src={images[activeImage]} alt={product.name} className="w-full aspect-square object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 mt-3">
              {images.map((src, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`rounded-xl overflow-hidden border-2 ${activeImage === i ? 'border-accent' : 'border-transparent'}`}>
                  <img src={src} alt={`${product.name} view ${i + 1}`} className="w-20 h-20 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">{product.category}</p>
          <h1 className="font-display text-3xl md:text-4xl font-medium mt-2 leading-tight">{product.name}</h1>
          <div className="flex items-center gap-2 mt-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-beige'}`} />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-earth">· {product.reviewsCount} reviews</span>
          </div>

          <div className="flex items-baseline gap-3 mt-5">
            <span className="text-3xl font-semibold">{formatPrice(product.price)}</span>
            {product.mrp > product.price && (
              <>
                <span className="text-lg text-earth line-through">{formatPrice(product.mrp)}</span>
                <span className="text-sm font-semibold text-terracotta">{discount}% off</span>
              </>
            )}
          </div>
          <p className="text-xs text-earth mt-1">Inclusive of all taxes</p>

          <p className="text-earth leading-relaxed mt-5">{product.description}</p>

          <div className="mt-6 space-y-2 text-sm">
            <p><span className="font-semibold">Skin type:</span> {product.skinType}</p>
            <p>
              <span className="font-semibold">Availability:</span>{' '}
              {product.stock > 0 ? (
                <span className="text-sage font-medium">In stock ({product.stock} left)</span>
              ) : (
                <span className="text-red-600 font-medium">Out of stock</span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-4 mt-7">
            <div className="flex items-center border border-beige rounded-full bg-white">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3" aria-label="Decrease quantity">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="p-3" aria-label="Increase quantity">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => addToCart(product, quantity)}
              disabled={product.stock === 0}
              className="flex-1 flex items-center justify-center gap-2 bg-ink text-ivory py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Bag
            </button>
          </div>
          <button
            onClick={buyNow}
            disabled={product.stock === 0}
            className="w-full mt-3 bg-terracotta text-white py-3.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            Buy Now
          </button>

          <div className="grid grid-cols-3 gap-3 mt-7 text-center">
            <div className="bg-cream rounded-xl py-3 px-2">
              <Truck className="w-5 h-5 mx-auto text-accent" />
              <p className="text-xs mt-1.5 leading-tight">Free shipping over ₹999</p>
            </div>
            <div className="bg-cream rounded-xl py-3 px-2">
              <ShieldCheck className="w-5 h-5 mx-auto text-accent" />
              <p className="text-xs mt-1.5 leading-tight">Dermatologist tested</p>
            </div>
            <div className="bg-cream rounded-xl py-3 px-2">
              <RotateCcw className="w-5 h-5 mx-auto text-accent" />
              <p className="text-xs mt-1.5 leading-tight">15-day easy returns</p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-medium mb-3">Key ingredients</h2>
            <ul className="flex flex-wrap gap-2">
              {(product.ingredients || []).map((ing) => (
                <li key={ing} className="bg-cream border border-sand rounded-full px-3.5 py-1.5 text-sm">{ing}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-medium mb-3">Benefits</h2>
            <ul className="space-y-2">
              {(product.benefits || []).map((b) => (
                <li key={b} className="flex items-start gap-2 text-earth">
                  <Check className="w-4 h-4 text-sage mt-0.5 shrink-0" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl md:text-3xl font-medium mb-8">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
