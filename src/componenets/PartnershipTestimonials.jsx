
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    quote:
      "Keshavdas & Sons has been a reliable partner for our distribution business. Their product quality, timely supply, and responsive support make a real difference.",
    author: "Global Distribution Partner",
    location: "Asia Region",
  },
  {
    id: 2,
    quote:
      "Their team understands international pharmaceutical sourcing requirements and maintains clear communication throughout the entire process.",
    author: "Pharmaceutical Distributor",
    location: "United Kingdom",
  },
  {
    id: 3,
    quote:
      "We appreciate their professional approach, transparent coordination, and commitment to building strong, long-term business relationships.",
    author: "Healthcare Business Partner",
    location: "Australia",
  },
  {
    id: 4,
    quote:
      "From initial product enquiries to sourcing discussions, the communication has been helpful, organized, and focused on our business requirements.",
    author: "Wholesale Pharmaceutical Partner",
    location: "Canada",
  },
  {
    id: 5,
    quote:
      "Their broad pharmaceutical portfolio and collaborative business approach have made sourcing discussions more convenient for our team.",
    author: "International Sourcing Partner",
    location: "Japan",
  },
];

export default function PartnershipTestimonials() {
  return (
    <section
      id="partnership-testimonials"
      className="
        relative w-full overflow-hidden
        bg-[#FFF1E4]
      "
    >
      {/* SOFT PEACH BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(115deg,#FFE9D4_0%,#FFF5EB_52%,#FFEAD9_100%)]
        "
      />

      {/* DECORATIVE BACKGROUND SHAPES */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-[180px] -left-[140px]
          h-[400px] w-[400px]
          rounded-full bg-[#FFD9B7]/35
          blur-[60px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-[120px] -top-[160px]
          h-[360px] w-[360px]
          rounded-full bg-white/35
          blur-[60px]
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative z-10 mx-auto grid w-full
          max-w-[1440px]
          lg:min-w-[90%]
          grid-cols-1 items-center
          gap-[30px]
          px-5 py-[45px]
          sm:px-8 sm:py-[65px]
          lg:grid-cols-[245px_minmax(0,1fr)]
          lg:gap-[35px]
          lg:px-[65px] lg:py-[45px]
          xl:min-h-[225px]
          xl:grid-cols-[270px_minmax(0,1fr)]
          xl:gap-[45px]
          xl:px-[78px]
          xl:py-[35px]
        "
      >
        {/* LEFT HEADING */}
        <div className="min-w-0">
          <h2
            className="
              font-serif text-[30px] font-bold
              leading-[1.12] tracking-[-0.5px]
              text-[#0B326A]
              sm:text-[36px]
              lg:text-[35px]
              xl:text-[40px]
            "
          >
            What Our
            <br className="hidden lg:block" />
            {" "}Partners Say
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-[12px] block
              h-[3px] w-[65px]
              bg-[#FF790B]
            "
          />
        </div>

        {/* TESTIMONIAL SLIDER */}
        <div className="min-w-0 w-full">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            speed={800}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: false,
            }}
            className="partnership-testimonial-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide
                key={testimonial.id}
                className="!h-auto"
              >
                {/* TESTIMONIAL CARD */}
                <article
                  className="
                    relative flex h-full w-full
                    flex-col justify-center
                    rounded-[17px]
                    border border-[#FFE0C4]
                    bg-white/80
                    px-[25px] py-[35px]
                    shadow-[0_4px_16px_rgba(181,102,35,0.06)]
                    sm:px-[35px]
                    lg:min-h-[135px]
                    lg:flex-row
                    lg:items-center
                    lg:gap-[28px]
                    lg:px-[35px]
                    lg:py-[23px]
                    xl:min-h-[145px]
                    xl:px-[40px]
                  "
                >
                  {/* OPENING QUOTATION MARK */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute left-[19px] top-[-20px]
                      font-serif text-[75px] font-bold
                      leading-none text-[#FF790B]
                      sm:left-[25px] sm:top-[-23px]
                      sm:text-[85px]
                    "
                  >
                    “
                  </span>

                  {/* TESTIMONIAL TEXT */}
                  <div className="min-w-0 flex-1">
                    <p
                      className="
                        mt-[12px] max-w-[620px]
                        text-[14px] font-normal italic
                        leading-[1.55] text-[#142E58]
                        sm:text-[16px]
                        lg:mt-0
                        xl:text-[17px]
                      "
                    >
                      “{testimonial.quote}”
                    </p>
                  </div>

                  {/* AUTHOR INFORMATION */}
                  <div
                    className="
                      mt-[25px] flex min-w-0
                      flex-col justify-center
                      border-[#FFBC84] border-t
                      pt-[18px]
                      lg:mt-0
                      lg:min-h-[68px]
                      lg:w-[225px]
                      lg:shrink-0
                      lg:border-l
                      lg:border-t-0
                      lg:pl-[30px]
                      lg:pt-0
                    "
                  >
                    <h3
                      className="
                        text-[14px] font-bold
                        leading-[1.35] text-[#0B326A]
                        sm:text-[15px]
                        xl:text-[16px]
                      "
                    >
                      {testimonial.author}
                    </h3>

                    <p
                      className="
                        mt-[4px] text-[12px]
                        text-[#415779]
                        sm:text-[13px]
                      "
                    >
                      {testimonial.location}
                    </p>
                  </div>

                  {/* CLOSING QUOTATION MARK */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute bottom-[-36px] right-[17px]
                      font-serif text-[75px] font-bold
                      leading-none text-[#FF790B]
                      sm:right-[25px] sm:text-[85px]
                    "
                  >
                    ”
                  </span>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* SWIPER CUSTOM STYLING */}
      <style>{`
        .partnership-testimonial-swiper {
          width: 100%;
          padding-top: 22px;
          padding-bottom: 35px;
        }

        .partnership-testimonial-swiper .swiper-pagination {
          bottom: 4px !important;
        }

        .partnership-testimonial-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #d6ad8b;
          opacity: 0.7;
          transition: all 0.3s ease;
        }

        .partnership-testimonial-swiper .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 20px;
          background: #ff790b;
          opacity: 1;
        }

        @media (max-width: 640px) {
          .partnership-testimonial-swiper {
            padding-top: 24px;
            padding-bottom: 38px;
          }
        }
      `}</style>
    </section>
  );
}
