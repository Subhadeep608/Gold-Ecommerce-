import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { certifications } from '../../data/content';

export default function Certifications() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          title="Trust, Certified"
          subtitle="Quality and authenticity behind every piece"
        />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {certifications.map(({ id, icon: Icon, title, text }) => (
            <li
              key={id}
              className="flex flex-col items-center rounded-sm border border-gold-100 bg-white p-6 text-center"
            >
              <Icon className="text-gold-700" size={30} strokeWidth={1.25} />
              <h3 className="mt-3 text-base font-semibold">{title}</h3>
              <p className="mt-1 text-xs text-ink/60">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}