import { Link } from "react-router-dom";
import Container from "../common/Container.jsx";
import Button from "../common/Button.jsx";
import { promoBanners } from "../../data/content.js";

export default function PromoBanners() {
  return (
    <section className="py-14">
      <Container className=" grid gap-6 md:grid-cols-2">
        {promoBanners.map((banner) => (
          <div
            key={banner.id}
            className={`rounded-sm bg-linear-to-br ${banner.bg} p-8 sm:p-10`}
          >
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-700">
              {banner.eyebrow}
            </p>
            <h3 className="mt-3 text-3xl font-semibold leading-snug">
              {banner.title}
            </h3>
            <p className="mt-2 text-ink/70">{banner.text}</p>

            <Link to={banner.path} className="mt-6 inline-block">
              <Button variant="dark" btnName={banner.cta} />
            </Link>
          </div>
        ))}
      </Container>
    </section>
  );
}
