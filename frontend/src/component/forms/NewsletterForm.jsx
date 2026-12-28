import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";

const schema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
});

export default function NewsletterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  const onSubmit = async () => {
    // MOCK: later replace with an API call, for example POST /api/newsletter
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success("Thank you for subscribing!");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex">
        <input
          id="newsletter-email"
          type="email"
          placeholder="Your email address"
          aria-invalid={errors.email ? "true" : "false"}
          className="w-full rounded-l-sm border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-gold-300"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-r-sm bg-gold-500 px-4 text-sm font-medium text-white hover:bg-gold-700 disabled:opacity-60"
        >
          {isSubmitting ? "..." : "Join"}
        </button>
      </div>
      {errors.email && (
        <p role="alert" className="mt-1 text-xs text-red-300">
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
