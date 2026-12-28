import { Link } from "react-router-dom";
import SafeImage from "../common/SafeImage";

export default function CollectionCard({ collection }) {
  return (
    <Link
      to={collection.path}
      className="group relative block overflow-hidden rounded-sm"
    >
      <SafeImage
        src={collection.image}
        alt={collection.title}
        iconSize={50}
        className="aspect-[4/5] w-full  transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-2xl font-semibold">{collection.title}</h3>
        <p className="mt-1 text-sm text-white/80">{collection.tagline}</p>
        <span className="mt-3 inline-block border-b border-gold-300 text-xs uppercase tracking-widest text-gold-300">
          Explore
        </span>
      </div>
    </Link>
  );
}
