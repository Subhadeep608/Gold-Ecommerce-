// Full class names are written out (not built from pieces) so Tailwind can detect them.
const variants = {
  primary: 'bg-gold-500 text-white hover:bg-gold-700',
  outline: 'border border-gold-500 text-gold-700 hover:bg-gold-50',
  dark: 'bg-ink text-white hover:bg-black',
};

export default function Button({
  btnName,
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest // ...rest passes extra props such as onClick and disabled straight to the <button>.
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-medium uppercase tracking-wider transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...rest}
    >
      {btnName}
    </button>
  );
}