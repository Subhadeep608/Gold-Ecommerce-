import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import CollectionCard from "./CollectionCard";

export default function CollectionSection({
  title,
  subtitle,
  items,
  columns = "sm:grid-cols-3",
  dark = false,
}) {
  return (
    <section className={`py-14 ${dark ? "bg-ink" : ""}`}>
      <Container>
        <SectionHeading title={title} subtitle={subtitle} light={dark} />
        <div className={`grid grid-cols-1 gap-6 ${columns}`}>
          {items.map((item) => (
            <CollectionCard key={item.id} collection={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
