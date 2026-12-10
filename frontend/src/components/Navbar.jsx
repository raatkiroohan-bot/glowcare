import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const linkCls = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-ink' : 'text-earth hover:text-ink'}`;

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-ivory text-center text-xs tracking-wide py-2 px-4">
        Free shipping on orders over ₹999 &nbsp;·&nbsp; Dermatologist tested &nbsp;·&nbsp; Cruelty free
      </div>
      <nav className="bg-ivory/95 backdrop-blur border-b border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-ink">
            Glow<span className="text-terracotta">Care</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={linkCls}>Home</NavLink>
            <NavLink to="/shop" className={linkCls}>Shop</NavLink>
            <NavLink to="/shop?category=Serum" className={linkCls}>Serums</NavLink>
            <NavLink to="/shop?category=Moisturizer" className={linkCls}>Moisturisers</NavLink>
            <NavLink to="/shop?category=Sunscreen" className={linkCls}>Sunscreen</NavLink>
          </div>

          <div className="flex items-center gap-2">
            <Link to="/shop" aria-label="Search products" className="p-2 rounded-full hover:bg-sand transition-colors">
              <Search className="w-5 h-5 text-ink" />
            </Link>
            <Link to="/cart" aria-label="Shopping bag" className="relative p-2 rounded-full hover:bg-sand transition-colors">
              <ShoppingBag className="w-5 h-5 text-ink" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-terracotta text-white text-[11px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <button
              className="md:hidden p-2 rounded-full hover:bg-sand transition-colors"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-sand px-4 py-4 flex flex-col gap-3 bg-ivory">
            <NavLink to="/" onClick={() => setOpen(false)} className="text-sm font-medium py-1">Home</NavLink>
            <NavLink to="/shop" onClick={() => setOpen(false)} className="text-sm font-medium py-1">Shop All</NavLink>
            <NavLink to="/shop?category=Serum" onClick={() => setOpen(false)} className="text-sm font-medium py-1">Serums</NavLink>
            <NavLink to="/shop?category=Moisturizer" onClick={() => setOpen(false)} className="text-sm font-medium py-1">Moisturisers</NavLink>
            <NavLink to="/shop?category=Sunscreen" onClick={() => setOpen(false)} className="text-sm font-medium py-1">Sunscreen</NavLink>
            <NavLink to="/shop?category=Cleanser" onClick={() => setOpen(false)} className="text-sm font-medium py-1">Cleansers</NavLink>
            <NavLink to="/shop?category=Toner" onClick={() => setOpen(false)} className="text-sm font-medium py-1">Toners</NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}
