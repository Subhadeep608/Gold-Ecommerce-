import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import SafeImage from "../common/SafeImage";
import { bridalGallery } from "../../data/content";

export default function BridalGallery() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          title="Bridal Inspiration"
          subtitle="Moments and looks to inspire your big day"
        />
        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4">
          {bridalGallery.map((item) => (
            <figure
              key={item.id}
              className={`group relative overflow-hidden rounded-sm ${item.span}`}
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                iconSize={40}
                className="h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-3 text-sm text-white md:translate-y-full md:transition-transform md:duration-300 md:group-hover:translate-y-0">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
