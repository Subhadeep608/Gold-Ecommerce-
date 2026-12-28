import Container from "../common/Container";
import { benefits } from "../../data/content";

export default function BrandBenefits() {
  return (
    <section className="border-y border-gold-100 bg-white py-12">
      <Container>
        <ul className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {benefits.map(({ id, icon: Icon, title, text }) => (
            <li key={id} className="text-center">
              <Icon
                className="mx-auto text-gold-500"
                size={34}
                strokeWidth={1.25}
              />
              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-ink/60">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
