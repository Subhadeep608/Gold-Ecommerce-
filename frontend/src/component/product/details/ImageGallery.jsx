import { useState } from "react";
import SafeImage from "../../common/SafeImage";

export default function ImageGallery({ images, name }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const handleMove = (e) => {
    // e.currentTarget. Refers to the specific element the event listener was attached to—unlike e.target, which points to the exact inner child element that triggered the event (such as clicking an icon inside a button).
    // .getBoundingClientRect(). A built-in browser method that measures the element's rendered box (including padding and borders) and returns a DOMRect object
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div>
      <div
        className="cursor-zoom-in overflow-hidden rounded-sm border border-gold-100"
        onPointerEnter={() => setZoom(true)}
        onPointerLeave={() => setZoom(false)}
        onPointerMove={handleMove}
      >
        <div
          className="transition-transform duration-200"
          style={{
            transform: zoom ? "scale(2)" : "scale(1)",
            transformOrigin: origin,
          }}
        >
          {/* key resets the error state when the image changes */}
          <SafeImage
            key={images[active]}
            src={images[active]}
            alt={name}
            iconSize={72}
            className="aspect-square w-full"
          />
        </div>
      </div>

      <div className="mt-3 flex gap-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}`}
            aria-pressed={i === active}
            className={`w-20 overflow-hidden rounded-sm border-2 ${i === active ? "border-gold-500" : "border-transparent"}`}
          >
            <SafeImage
              src={src}
              alt=""
              iconSize={20}
              className="aspect-square w-full"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
