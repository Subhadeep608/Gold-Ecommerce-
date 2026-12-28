import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { Star, Quote } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import { testimonials } from "../../data/content.js";

export default function Testimonials() {
  return (
    <section className="py-14 bg-blush/50">
      <Container>
        <SectionHeading
          title="Loved by Our Customers"
          subtitle="Real stories, real sparkle"
        />

        <Swiper
          modules={[Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          style={{
            "--swiper-pagination-color": "#b8923a",
            paddingBottom: "3rem",
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id} className="h-auto">

              <figure className="flex h-full flex-col rounded-sm bg-white p-6 shadow-sm">
                <Quote className="text-gold-300" size={28} />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">
                  {t.text}
                </blockquote>
                <div
                  className="mt-4 flex gap-0.5 text-gold-500"
                  role="img"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < t.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <figcaption className="mt-2 text-sm font-medium">
                  {t.name}{" "}
                  <span className="font-normal text-ink/50">· {t.city}</span>
                </figcaption>
              </figure>

            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}
