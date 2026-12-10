import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoryCard({ category, image, blurb }) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category)}`}
      className="group relative rounded-2xl overflow-hidden block h-64"
    >
      <img
        src={image}
        alt={category}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
        <h3 className="font-display text-2xl font-medium">{category}</h3>
        {blurb && <p className="text-sm text-white/85 mt-1">{blurb}</p>}
        <span className="inline-flex items-center gap-1.5 text-sm font-medium mt-2 underline-offset-4 group-hover:underline">
          Shop {category} <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
