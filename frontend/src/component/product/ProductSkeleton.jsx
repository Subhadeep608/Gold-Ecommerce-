export default function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-sm bg-gold-100/60" />
      <div className="mt-3 h-4 w-3/4 rounded bg-gold-100/60" />
      <div className="mt-2 h-4 w-1/2 rounded bg-gold-100/60" />
    </div>
  );
}