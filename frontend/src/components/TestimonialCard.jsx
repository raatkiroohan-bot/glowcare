import { Star } from 'lucide-react';

export default function TestimonialCard({ quote, name, detail }) {
  return (
    <figure className="bg-white rounded-2xl border border-sand p-6 flex flex-col h-full">
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <blockquote className="text-ink/90 leading-relaxed flex-1">“{quote}”</blockquote>
      <figcaption className="mt-4">
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-sm text-earth">{detail}</p>
      </figcaption>
    </figure>
  );
}
