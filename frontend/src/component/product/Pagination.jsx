export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const base = 'min-w-10 rounded-sm border border-gold-100 px-3 py-2 text-sm disabled:opacity-40';

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
      <button type="button" className={base} disabled={page === 1} onClick={() => onChange(page - 1)}>Prev</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
          className={`${base} ${n === page ? 'bg-gold-500 text-white' : 'bg-white'}`}
        >
          {n}
        </button>
      ))}
      <button type="button" className={base} disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}