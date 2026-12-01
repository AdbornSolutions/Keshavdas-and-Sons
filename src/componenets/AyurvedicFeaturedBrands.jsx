import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Baidyanath from "../assets/baidyanath.webp";
import Dabur from "../assets/daburtree.webp";
import Dhootapapeshwar from "../assets/dhootapapeshwar.webp";
import Himalaya from "../assets/himalaya1930.webp";
import JivaAyurveda from "../assets/jiva-ayurveda.webp";
import KeralaAyurveda from "../assets/kerala-ayurveda.webp";
import SriSriTattva from "../assets/sri-sri-tattva.webp";

const brands = [
  {
    id: 1,
    name: "Dabur",
    image: Dabur,
    category: "Churna, oils, avaleha",
    link: "/brands/dabur",
  },
  {
    id: 2,
    name: "Baidyanath",
    image: Baidyanath,
    category: "Classical formulations",
    link: "/brands/baidyanath",
  },
  {
    id: 3,
    name: "Dhootapapeshwar",
    image: Dhootapapeshwar,
    category: "Vati, bhasma, asava",
    link: "/brands/dhootapapeshwar",
  },
  {
    id: 4,
    name: "Himalaya",
    image: Himalaya,
    category: "Tablets, syrups, care",
    link: "/brands/himalaya",
  },
  {
    id: 5,
    name: "Jiva Ayurveda",
    image: JivaAyurveda,
    category: "Herbal supplements",
    link: "/brands/jiva-ayurveda",
  },
  {
    id: 6,
    name: "Kerala Ayurveda",
    image: KeralaAyurveda,
    category: "Thailam, kashayam",
    link: "/brands/kerala-ayurveda",
  },
  {
    id: 7,
    name: "Sri Sri Tattva",
    image: SriSriTattva,
    category: "Wellness & personal care",
    link: "/brands/sri-sri-tattva",
  },
];

// =====================================
// INDIVIDUAL BRAND CARD
// =====================================
function BrandCard({ brand }) {
  return (
    <article
      className="
        group flex h-full min-w-0
        flex-col items-center text-center
      "
    >
      {/* BRAND IMAGE */}
      <Link
        to={brand.link}
        aria-label={`Explore ${brand.name}`}
        className="
          flex h-[110px] w-full
          items-center justify-center
          overflow-hidden rounded-[12px]
          bg-[#F8FAFC]
          p-[12px]
          transition-all duration-300
          hover:bg-[#F2F6FA]
          sm:h-[130px]
          sm:p-[15px]
          lg:h-[145px]
          xl:h-[160px]
        "
      >
        <img
          src={brand.image}
          alt={`${brand.name} logo`}
          loading="lazy"
          className="
            block h-full w-full
            object-contain object-center
            transition-transform duration-300
            group-hover:scale-[1.05]
          "
        />
      </Link>

      {/* BRAND NAME */}
      <h3
        className="
          mt-[16px]
          text-[13px] font-semibold
          leading-[1.4]
          text-[#153462]
          sm:text-[14px]
          lg:mt-[18px]
          xl:text-[16px]
        "
      >
        {brand.name}
      </h3>

      {/* BRAND CATEGORY */}
      <p
        className="
          mt-[6px]
          min-h-[34px]
          text-[10px] font-normal
          leading-[1.5]
          text-[#728197]
          sm:text-[11px]
          xl:text-[12px]
        "
      >
        {brand.category}
      </p>

      {/* EXPLORE BRAND */}
      <Link
        to={brand.link}
        className="
          mt-[15px]
          inline-flex items-center
          justify-center gap-[6px]
          whitespace-nowrap
          text-[11px] font-semibold
          text-[#244A3C]
          transition-colors duration-300
          hover:text-[#FF9436]
          xl:text-[12px]
        "
      >
        Explore Brand
        <ArrowRight size={13} strokeWidth={2} />
      </Link>
    </article>
  );
}

// =====================================
// MAIN AYURVEDIC FEATURED BRANDS
// =====================================
export default function AyurvedicFeaturedBrands() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(6);

  // Responsive visible cards
  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setVisibleCount(2);
      } else if (width < 1024) {
        setVisibleCount(3);
      } else {
        setVisibleCount(6);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  // Slider position
  const maxSlide = Math.max(0, brands.length - visibleCount);

  const currentSlide = Math.min(slideIndex, maxSlide);

  const nextSlide = () => {
    setSlideIndex((prev) => Math.min(prev + 1, maxSlide));
  };

  const previousSlide = () => {
    setSlideIndex((prev) => Math.max(prev - 1, 0));
  };

  // Progress percentage
  const progress = ((currentSlide + visibleCount) / brands.length) * 100;

  return (
    <section
      id="featured-ayurvedic-brands"
      className="
        w-full bg-white
        text-[#153462]
      "
    >
      <div
        className="
          mx-auto flex w-full
          max-w-[1440px]
          flex-col
          px-5 py-[45px]
          sm:px-8 sm:py-[65px]
          lg:max-w-[90%]
          lg:px-[65px]
          xl:min-h-[700px]
          xl:px-[78px]
          xl:pt-[90px]
          xl:pb-[75px]
        "
      >
        {/* SECTION HEADING */}
        <div
          className="
            flex flex-col
            justify-between gap-6
            sm:flex-row sm:items-end
          "
        >
          {/* HEADING CONTENT */}
          <div className="max-w-[760px]">
            <p
              className="
                text-[11px] font-semibold
                text-[#254C3C]
                sm:text-[12px]
                xl:text-[13px]
              "
            >
              Featured Ayurvedic Brands
            </p>

            <h2
              className="
                mt-[15px]
                text-[30px] font-bold
                leading-[1.16]
                tracking-[-0.8px]
                text-[#153462]
                sm:text-[39px]
                lg:text-[44px]
                xl:text-[46px]
              "
            >
              Traditional Wellness,
              <br className="hidden sm:block" /> Trusted Names
            </h2>

            <p
              className="
                mt-[20px]
                max-w-[680px]
                text-[13px]
                leading-[1.6]
                text-[#718097]
                sm:text-[15px]
                xl:text-[17px]
              "
            >
              Explore Ayurvedic and herbal product ranges from established
              Indian brands.
            </p>
          </div>

          {/* SLIDER NAVIGATION */}
          <div
            className="
              flex shrink-0
              items-center gap-[10px]
              sm:mb-[4px]
            "
          >
            <button
              type="button"
              onClick={previousSlide}
              disabled={currentSlide === 0}
              aria-label="Previous brands"
              className="
                flex h-[44px] w-[44px]
                items-center justify-center
                rounded-full
                bg-[#153462] text-white
                transition-all duration-300
                hover:bg-[#FF9436]
                disabled:cursor-not-allowed
                disabled:bg-[#AEB8C8]
              "
            >
              <ArrowLeft size={17} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              disabled={currentSlide >= maxSlide}
              aria-label="Next brands"
              className="
                flex h-[44px] w-[44px]
                items-center justify-center
                rounded-full
                bg-[#153462] text-white
                transition-all duration-300
                hover:bg-[#FF9436]
                disabled:cursor-not-allowed
                disabled:bg-[#AEB8C8]
              "
            >
              <ArrowRight size={17} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* BRAND SLIDER */}
        <div
          className="
            mt-[45px] w-full
            overflow-hidden
            sm:mt-[60px]
            lg:mt-[70px]
            xl:mt-[80px]
          "
        >
          <div
            className="
              flex w-full
              transition-transform
              duration-500 ease-in-out
            "
            style={{
              transform: `translateX(-${currentSlide * (100 / visibleCount)}%)`,
            }}
          >
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="
                  min-w-0 shrink-0
                  px-[6px]
                  sm:px-[10px]
                  lg:px-[11px]
                "
                style={{
                  width: `${100 / visibleCount}%`,
                }}
              >
                <BrandCard brand={brand} />
              </div>
            ))}
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div
          className="
            relative mt-[50px]
            h-[2px] w-full
            bg-[#E6EDE6]
            sm:mt-[60px]
          "
        >
          <div
            className="
              absolute left-0 top-0
              h-full bg-[#E7A516]
              transition-[width] duration-500
            "
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        {/* BOTTOM CONTENT */}
        <div
          className="
            mt-[38px]
            flex flex-col
            items-start justify-between
            gap-5
            sm:flex-row sm:items-center
          "
        >
          <p
            className="
              max-w-[650px]
              text-[11px]
              leading-[1.6]
              text-[#718097]
              sm:text-[12px]
              xl:text-[13px]
            "
          >
            Brand names and logos are shown for identification. Product
            availability is subject to the approved catalogue.
          </p>

          <Link
            to="/ayurveda/brands"
            className="
              inline-flex h-[47px]
              shrink-0 items-center
              justify-center gap-[12px]
              rounded-full
              bg-[#153462]
              px-[24px]
              text-[12px] font-semibold
              text-white
              transition-all duration-300
              hover:bg-[#FF9436]
              sm:text-[13px]
            "
          >
            View All Ayurvedic Brands
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </section>
  );
}
