import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

// Updated pharmaceutical brand logos
import Centurion from "../assets/centurion.webp";
import DrMorepen from "../assets/dr-morepen.webp";
import Healing from "../assets/healing.webp";
import Jeerima from "../assets/jeerima.webp";
import Signature from "../assets/signature.webp";

const brands = [
  {
    id: 1,
    name: "Jeerima",
    logo: Jeerima,
  },
  {
    id: 2,
    name: "Centurion",
    logo: Centurion,
  },
  {
    id: 3,
    name: "Healing",
    logo: Healing,
  },
  {
    id: 4,
    name: "Signature",
    logo: Signature,
  },
  {
    id: 5,
    name: "Dr. Morepen",
    logo: DrMorepen,
  },
];

export default function FeaturedBrands() {
  return (
    <section
      className="
        w-full
        xl:h-[345px]
      "
    >
      <div
        className="
          mx-auto flex h-full w-full
          max-w-[1440px] lg:min-w-[90%] flex-col
          px-4 py-8
          sm:px-8
          lg:px-[60px]
          xl:px-[80px]
          xl:pt-[8px]
          xl:pb-0
        "
      >
        {/* Heading and button */}
        <div
          className="
            flex flex-col
            items-start justify-between
            gap-5
            sm:flex-row sm:items-end
            xl:items-start
          "
        >
          {/* Left content */}
          <div className="max-w-[560px]">
            <h2
              className="
                text-[27px] font-bold
                leading-[1.42]
                tracking-[-0.6px]
                text-[#111111]
                sm:text-[31px]
                xl:text-[35px]
              "
            >
              Featured Pharmaceutical
              <br />
              <span className="text-[#ff6f61]">Brands</span>
            </h2>

            <p
              className="
                mt-[7px] max-w-[525px]
                text-[13px] font-normal
                leading-[1.7]
                text-[#77889D]
                sm:text-[15px]
                xl:text-[16px]
              "
            >
              Discover a wide selection of pharmaceutical and healthcare brands
              <br className="hidden sm:block" /> in one place.
            </p>
          </div>
        </div>

        {/* Brand logos - responsive slider */}
        <div className="relative left-1/2 mt-[24px] w-screen -translate-x-1/2 pb-3 xl:static xl:mt-[30px] xl:w-full xl:translate-x-0 xl:pb-0">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={2}
            spaceBetween={18}
            loop
            speed={4500}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              480: { slidesPerView: 3, spaceBetween: 20 },
              768: { slidesPerView: 4, spaceBetween: 24 },
              1280: { slidesPerView: 5, spaceBetween: 24 },
            }}
            onBreakpoint={(swiper) => {
              if (swiper.params.breakpoints) {
                const breakpoint = Number(swiper.currentBreakpoint);
                if (breakpoint >= 1280) swiper.autoplay.stop();
                else swiper.autoplay.start();
              }
            }}
            className="w-full [&_.swiper-wrapper]:!ease-linear xl:!overflow-visible"
          >
            {brands.map((brand) => (
              <SwiperSlide key={brand.id} className="!flex items-center justify-center">
                <div
                  aria-label={brand.name}
                  className="group flex h-[110px] w-[110px] items-center justify-center overflow-hidden rounded-full transition-transform duration-300 hover:-translate-y-1 sm:h-[130px] sm:w-[130px] xl:h-[160px] xl:w-[160px]"
                >
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    loading="lazy"
                    className="block h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
