import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { checkDelivery } from "../../../services/productService";

const schema = z.object({
  pin: z.string().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit PIN code"),
});

export default function PincodeChecker() {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { pin: "" },
  });

  const onSubmit = async ({ pin }) => setResult(await checkDelivery(pin));

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6">
      <label htmlFor="pin" className="text-sm font-medium">
        Check delivery
      </label>
      <div className="mt-2 flex max-w-xs gap-2">
        <input
          id="pin"
          inputMode="numeric"
          maxLength={6}
          placeholder="PIN code"
          className="w-full rounded-sm border border-gold-100 bg-white px-3 py-2 text-sm outline-none focus:border-gold-500"
          {...register("pin", { onChange: () => setResult(null) })}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="text-sm font-medium text-gold-700 disabled:opacity-50"
        >
          {isSubmitting ? "Checking..." : "Check"}
        </button>
      </div>
      <p aria-live="polite" className="mt-1 text-sm">
        {errors.pin ? (
          <span className="text-red-600">{errors.pin.message}</span>
        ) : (
          result &&
          (result.available
            ? `Delivery in about ${result.days} days`
            : "Sorry, we do not deliver to this PIN yet")
        )}
      </p>
    </form>
  );
}
