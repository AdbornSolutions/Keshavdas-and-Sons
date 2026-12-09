import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import Baidyanath from "../assets/baidyanath.webp";
import Dabur from "../assets/daburtree.webp";
import Dhootapapeshwar from "../assets/dhootapapeshwar.webp";
import Himalaya from "../assets/himalaya1930.webp";

const brands = [
  {
    id: 1,
    name: "Dabur",
    logo: Dabur,
    link: "/brands/dabur",
  },
  {
    id: 2,
    name: "Baidyanath",
    logo: Baidyanath,
    link: "/brands/baidyanath",
  },
  {
    id: 3,
    name: "Dhootapapeshwar",
    logo: Dhootapapeshwar,
    link: "/brands/dhootapapeshwar",
  },
  {
    id: 4,
    name: "Himalaya",
    logo: Himalaya,
    link: "/brands/himalaya",
  },
  {
    id: 5,
    name: "Dabur",
    logo: Dabur,
    link: "/brands/dabur",
  },
  {
    id: 6,
    name: "Baidyanath",
    logo: Baidyanath,
    link: "/brands/baidyanath",
  },
  {
    id: 7,
    name: "Dhootapapeshwar",
    logo: Dhootapapeshwar,
    link: "/brands/dhootapapeshwar",
  },
  {
    id: 8,
    name: "Himalaya",
    logo: Himalaya,
    link: "/brands/himalaya",
  },
];

export default function AyurvedicBrands() {
  return (
    <section className="w-full">
      <div
        className="
          relative mx-auto flex h-full w-full
          flex-col
          py-7
          xl:h-[357px]
          xl:pt-[8px]
          xl:pb-0
          "
      >
        {/* Heading and button */}
        <div
          className="
            max-w-[1440px] lg:min-w-[90%] 
            flex flex-col
            items-start justify-between
            gap-5
            px-4 
            sm:flex-row sm:items-end
            sm:px-8
            lg:px-[60px]
            xl:px-[78px]
            xl:items-start
          "
        >
          {/* Left content */}
          <div className="max-w-[560px]">
            <h2
              className="
                text-[27px] font-bold
                leading-[1.45]
                tracking-[-0.6px]
                text-[#111111]
                sm:text-[30px]
                xl:text-[35px]
              "
            >
              Discover Trusted Ayurvedic
              <br />
              <span className="text-[#ff6f61]">Brands</span>
            </h2>

            <p
              className="
                mt-[6px] max-w-[535px]
                text-[16px] font-normal
                leading-[1.7]
                text-[#64748B]
                sm:text-[16px]
                xl:text-[16px]
              "
            >
              Explore a wide range of Ayurvedic and herbal wellness products
              from India's leading brands, bringing traditional wellness to
              global markets.
            </p>
          </div>
        </div>

        {/* Brand logos - Responsive infinite slider */}
        <div
          className="
            mt-[30px] w-full overflow-hidden py-1
            xl:mt-[30px]
          "
        >
          <Swiper
            modules={[Autoplay]}
            slidesPerView={2}
            spaceBetween={18}
            loop
            speed={4500}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            breakpoints={{
              480: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 24,
              },
              1280: {
                slidesPerView: 6,
                spaceBetween: 24,
              },
            }}
            className="w-full [&_.swiper-wrapper]:!ease-linear"
          >
            {brands.map((brand) => (
              <SwiperSlide
                key={brand.id}
                className="!flex items-center justify-center"
              >
                <a
                  href={brand.link}
                  aria-label={`Explore ${brand.name}`}
                  className="
                    group flex h-[105px] w-[105px]
                    items-center justify-center
                    overflow-hidden rounded-full
                    transition-all duration-300
                    hover:-translate-y-[4px]
                    sm:h-[120px] sm:w-[120px]
                    xl:h-[133px] xl:w-[133px]
                  "
                >
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    loading="lazy"
                    className="
                      block h-full w-full
                      object-contain
                      transition-transform duration-300
                      group-hover:scale-105
                    "
                  />
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
