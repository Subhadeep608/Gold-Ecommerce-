export default function SectionHeading({ title, subtitle, align = "center", light=false}) {
  return (
    <div className={`mb-8 ${align === "center" ? "text-center" : ""}`}>
      <h2
        className={`text-3xl font-semibold sm:text-4xl ${light ? "text-gold-300" : "text-gold-700"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-sm sm:text-base ${light ? "text-white/70" : "text-ink/60"}`}
        >
          {subtitle}
        </p>
      )}
      <span className="mx-auto mt-4 block h-px w-16 bg-gold-300" />
    </div>
  );
}
