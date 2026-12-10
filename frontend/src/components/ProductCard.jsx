import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export function formatPrice(n) {
  return `₹${Number(n).toLocaleString('en-IN')}`;
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const discount = product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl border border-sand overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link to={`/product/${product.slug}`} className="block relative overflow-hidden bg-cream">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-terracotta text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {discount}% off
          </span>
        )}
        {product.isBestSeller && (
          <span className="absolute top-3 right-3 bg-ink text-ivory text-xs font-medium px-2.5 py-1 rounded-full">
            Best Seller
          </span>
        )}
      </Link>
      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-earth">{product.category}</p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-display text-lg font-medium text-ink mt-1 leading-snug hover:text-terracotta transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1.5">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-earth">({product.reviewsCount})</span>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-lg font-semibold text-ink">{formatPrice(product.price)}</span>
          {product.mrp > product.price && (
            <span className="text-sm text-earth line-through">{formatPrice(product.mrp)}</span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full flex items-center justify-center gap-2 bg-ink text-ivory text-sm font-medium py-2.5 rounded-full hover:bg-accent transition-colors"
        >
          <ShoppingBag className="w-4 h-4" /> Add to Bag
        </button>
      </div>
    </div>
  );
}
