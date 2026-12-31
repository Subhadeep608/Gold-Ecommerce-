import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Container from '../common/Container';
import Button from '../common/Button';
import SafeImage from '../common/SafeImage';
import { heroSlides } from '../../data/banners.js';

export default function HeroBanner() {
  
  return (
    <section aria-label="Featured promotions">
      <Swiper
        modules={[Autoplay, Pagination]}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        style={{ '--swiper-pagination-color': '#b8923a' }}
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`bg-linear-to-br ${slide.bg}`}>
              <Container className="grid min-h-[420px] items-center gap-8 py-12 md:min-h-[520px] md:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-700">
                    {slide.eyebrow}
                  </p>
                  <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-4 max-w-md text-ink/70">{slide.text}</p>
                  <Link to={slide.path} className="mt-8 inline-block">
                    {/* <Button>{slide.cta}</Button> */}
                    <Button btnName={slide.cta} />
                  </Link>
                </div>

                <SafeImage
                  src={slide.image}
                  alt={slide.title}
                  iconSize={64}
                  className="hidden h-[380px] w-full rounded-sm md:block"
                />
              </Container>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}