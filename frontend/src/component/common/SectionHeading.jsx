export default function SectionHeading({ title, subtitle, align = 'center' }) {
  return (
    <div className={`mb-8 ${align === 'center' ? 'text-center' : ''}`}>
      <h2 className="text-3xl font-semibold text-gold-700 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-ink/60 sm:text-base">{subtitle}</p>}
      <span className="mx-auto mt-4 block h-px w-16 bg-gold-300" />
    </div>
  );
}