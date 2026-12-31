import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../../common/Button";

export default function PurchasePanel({ product }) {
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (product.size && !size) {
      setError("Please select a size");
      return;
    }
    toast.success(`${quantity} × ${product.name} added (demo)`);
  };

  return (
    <div className="mt-6">
      {product.size && (
        <fieldset>
          <legend className="text-sm font-medium">{product.size.label}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.size.values.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={size === v}
                onClick={() => {
                  setSize(v);
                  setError("");
                }}
                className={`min-w-11 rounded-sm border px-3 py-2 text-sm ${size === v ? "border-gold-500 bg-gold-500 text-white" : "border-gold-100 bg-white"}`}
              >
                {v}
              </button>
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {error}
            </p>
          )}
        </fieldset>
      )}

      <div className="mt-5 flex items-center gap-3">
        <span className="text-sm font-medium">Quantity</span>
        <button
          type="button"
          aria-label="Decrease quantity"
          disabled={quantity === 1}
          onClick={() => setQuantity((q) => q - 1)}
          className="rounded-sm border border-gold-100 p-2 disabled:opacity-40"
        >
          <Minus size={14} />
        </button>
        <span className="w-6 text-center">{quantity}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          disabled={quantity === 5}
          onClick={() => setQuantity((q) => q + 1)}
          className="rounded-sm border border-gold-100 p-2 disabled:opacity-40"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={handleAdd} btnName={` Add to Cart`}>
          <ShoppingBag size={16} />
        </Button>
        <Button
          variant="outline"
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} />{" "}
          {liked ? "Wishlisted" : "Add to Wishlist"}
        </Button>
      </div>
    </div>
  );
}
