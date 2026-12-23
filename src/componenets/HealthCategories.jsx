import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import steroids from "../data/products/steroids";

export default function HealthCategories() {
  return (
    <section className="w-full py-8 sm:py-10" aria-label="Steroid products">
      <div className="w-full px-0">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={14}
          loop
          speed={4500}
          autoplay={{ delay: 0, disableOnInteraction: false }}
          breakpoints={{
            480: { slidesPerView: 3, spaceBetween: 16 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 6, spaceBetween: 22 },
          }}
          className="w-full [&_.swiper-wrapper]:!ease-linear"
        >
          {steroids.products.map((product) => (
            <SwiperSlide key={product.slug} className="!flex justify-center py-1">
              <a
                href={`/product/steroids/${product.slug}`}
                aria-label={`View ${product.name}`}
                className="group flex h-[185px] w-full flex-col items-center bg-transparent p-3"
              >
                <div className="flex h-[135px] w-full items-center justify-center overflow-hidden rounded-[9px] bg-[#FAFBFC]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <span className="mt-auto pt-2 text-center text-xs font-semibold text-[#123B66]">
                  {product.name}
                </span>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
