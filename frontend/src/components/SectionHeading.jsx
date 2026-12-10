export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignCls = align === 'left' ? 'text-left' : 'text-center mx-auto';
  return (
    <div className={`max-w-2xl ${alignCls} mb-10`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-medium text-ink leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-earth leading-relaxed">{subtitle}</p>}
    </div>
  );
}
