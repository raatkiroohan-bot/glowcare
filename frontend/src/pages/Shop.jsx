import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getProducts } from '../services/api.js';
import fallbackProducts from '../data/fallbackProducts.js';
import ProductCard from '../components/ProductCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const CATEGORIES = ['All', 'Cleanser', 'Moisturizer', 'Serum', 'Sunscreen', 'Toner'];

function filterFallback(list, { category, search, minPrice, maxPrice, sort }) {
  let out = [...list];
  if (category && category !== 'All') out = out.filter((p) => p.category === category);
  if (search) {
    const s = search.toLowerCase();
    out = out.filter((p) => p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
  }
  if (minPrice) out = out.filter((p) => p.price >= Number(minPrice));
  if (maxPrice) out = out.filter((p) => p.price <= Number(maxPrice));
  if (sort === 'price-asc') out.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') out.sort((a, b) => b.price - a.price);
  if (sort === 'rating') out.sort((a, b) => b.rating - a.rating);
  return out;
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [apiDown, setApiDown] = useState(false);

  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'featured';
  const priceRange = searchParams.get('price') || 'all';

  const params = useMemo(() => {
    const p = {};
    if (category !== 'All') p.category = category;
    if (search) p.search = search;
    if (sort !== 'featured') p.sort = sort;
    if (priceRange === 'under-600') { p.minPrice = 0; p.maxPrice = 600; }
    if (priceRange === '600-900') { p.minPrice = 600; p.maxPrice = 900; }
    if (priceRange === 'over-900') { p.minPrice = 900; }
    return p;
  }, [category, search, sort, priceRange]);

  useEffect(() => {
    setLoading(true);
    getProducts(params)
      .then((list) => { setProducts(list); setApiDown(false); })
      .catch(() => {
        setApiDown(true);
        setProducts(filterFallback(fallbackProducts, {
          category, search, minPrice: params.minPrice, maxPrice: params.maxPrice, sort,
        }));
      })
      .finally(() => setLoading(false));
  }, [params, category, search, sort]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All' || value === 'featured' || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeading eyebrow="Shop All" title="Skincare that earns its shelf" align="left" />

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => updateParam('category', c)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                category === c ? 'bg-ink text-ivory border-ink' : 'bg-white border-beige text-earth hover:border-accent'
              }`}
            >
              {c === 'Moisturizer' ? 'Moisturisers' : c === 'All' ? 'All Products' : c}
            </button>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-earth" />
            <input
              type="text"
              value={search}
              onChange={(e) => updateParam('search', e.target.value)}
              placeholder="Search products…"
              className="bg-white border border-beige rounded-full pl-10 pr-4 py-2.5 text-sm w-full sm:w-56 focus:border-accent"
            />
          </div>
          <select
            value={priceRange}
            onChange={(e) => updateParam('price', e.target.value)}
            className="bg-white border border-beige rounded-full px-4 py-2.5 text-sm focus:border-accent"
          >
            <option value="all">All prices</option>
            <option value="under-600">Under ₹600</option>
            <option value="600-900">₹600 – ₹900</option>
            <option value="over-900">Above ₹900</option>
          </select>
          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="bg-white border border-beige rounded-full px-4 py-2.5 text-sm focus:border-accent"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {apiDown && (
        <p className="text-sm text-earth bg-cream border border-sand rounded-xl px-4 py-3 mb-6">
          Showing the offline catalogue — the server is unreachable, so filters are applied locally.
        </p>
      )}

      {loading ? (
        <p className="text-center text-earth py-16">Loading products…</p>
      ) : products.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-display text-2xl">No products found</p>
          <p className="text-earth mt-2">Try a different search or category.</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-earth mb-5">{products.length} product{products.length !== 1 ? 's' : ''}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </>
      )}
    </div>
  );
}
