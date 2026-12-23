import { useState } from 'react';
import { Gem } from 'lucide-react';

export default function SafeImage({ src, alt, className = '', iconSize = 32 }) {
  // Start as "failed" if there is no src at all.
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-gold-50 to-blush text-gold-300 ${className}`}
      >
        <Gem size={iconSize} strokeWidth={1} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}