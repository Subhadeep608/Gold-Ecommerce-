function Section({ title, children, open = false }) {
  return (
    <details open={open} className="border-b border-gold-100 py-4">
      <summary className="cursor-pointer font-title text-xl font-semibold">
        {title}
      </summary>
      <div className="mt-3 text-sm text-ink/70">{children}</div>
    </details>
  );
}

export default function ProductInfo({ product }) {
  const { diamondInfo } = product;
  const specs = [
    ["Product code", product.id.toUpperCase()],
    ["Metal", product.metal],
    ["Purity", product.purityLabel],
    ["Approx. weight", `${product.weight} g`],
    ...(diamondInfo
      ? [
          ["Diamond style", diamondInfo.style],
          ["Carat", diamondInfo.carat],
          [
            "Clarity / Colour",
            `${diamondInfo.clarity} / ${diamondInfo.colour}`,
          ],
        ]
      : []),
  ];

  return (
    <div className="mt-12">
      <Section title="Product Details" open>
        {product.description}
      </Section>
      <Section title="Specifications">
        <dl className="grid max-w-md grid-cols-2 gap-2">
          {specs.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-medium">{label}</dt>
              <dd className="capitalize">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Shipping Information">
        Insured delivery, usually within 3 to 6 days.
      </Section>
      <Section title="Return Policy">
        Unused items can be returned within 7 days with the invoice and
        certificate.
      </Section>
    </div>
  );
}
