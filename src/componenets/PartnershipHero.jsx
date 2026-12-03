
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import PartnershipBanner from "../assets/partnership-banner.webp";

export default function PartnershipHero() {
  return (
    <section
      id="partnership-hero"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#EDF6FF]
      "
    >
      {/* DESKTOP BANNER */}
      <div
        className="
          relative mx-auto
          hidden w-full
          overflow-hidden
          lg:block
          lg:min-h-[350px]
          lg:aspect-[1024/290]
          xl:min-h-0
        "
      >
        {/* Handshake image */}
        <div
          className="
            absolute inset-y-0 right-0
            z-0 w-[64%]
            lg:w-[67%]
            xl:w-[64%]
          "
        >
          <img
            src={PartnershipBanner}
            alt="Two business professionals shaking hands"
            className="
              block h-full w-full
              object-cover object-center
              xl:object-fill
            "
          />
        </div>

        {/* Smooth blend into left background */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 z-[1]
            bg-[linear-gradient(90deg,#EDF6FF_0%,#EDF6FF_29%,rgba(237,246,255,0.98)_39%,rgba(237,246,255,0.8)_49%,rgba(237,246,255,0)_68%)]
          "
        />

        {/* Desktop content container */}
        <div
          className="
            absolute inset-0 z-10
            mx-auto flex w-full
            items-center
            px-[5%]
            lg:px-[6%]
            xl:px-[6.45%]
          "
        >
          {/* LEFT CONTENT */}
          <div
            className="
              w-full
              lg:max-w-[90%]
            "
          >
            {/* Content width control */}
            <div
              className="
                max-w-[570px]
                lg:max-w-[52%]
                xl:max-w-[55%]
                2xl:max-w-[600px]
              "
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-[9px]">
                <span
                  className="
                    h-[2px] w-[25px]
                    shrink-0 bg-[#FF790B]
                  "
                />

                <span
                  className="
                    text-[12px] font-semibold
                    text-[#F07817]
                    xl:text-[15px]
                  "
                >
                  Partnerships
                </span>
              </div>

              {/* Heading */}
              <h1
                className="
                  mt-[13px]
                  font-serif font-bold
                  text-[34px]
                  leading-[1.05]
                  tracking-[-0.8px]
                  text-[#0B2F66]
                  lg:text-[clamp(34px,3.1vw,52px)]
                  xl:mt-[15px]
                "
              >
                Grow Together
                <span className="block">
                  in Global Healthcare
                </span>
              </h1>

              {/* Description */}
              <p
                className="
                  mt-[13px]
                  max-w-[480px]
                  text-[13px]
                  leading-[1.55]
                  text-[#243D65]
                  lg:text-[clamp(13px,1.1vw,17px)]
                  xl:mt-[15px]
                "
              >
                Partner with Keshavdas &amp; Sons to access
                quality pharmaceutical products, reliable
                supply, and long-term business opportunities
                across global markets.
              </p>

              {/* CTA */}
              <Link
                to="/contact"
                className="
                  mt-[18px]
                  inline-flex min-h-[42px]
                  items-center justify-center
                  gap-[12px]
                  rounded-[12px]
                  bg-[#FF790B]
                  px-[23px]
                  text-[13px] font-semibold
                  text-white
                  no-underline
                  transition-all duration-300
                  hover:bg-[#E86B00]
                  hover:shadow-lg
                  xl:min-h-[46px]
                  xl:px-[27px]
                  xl:text-[15px]
                "
              >
                Become a Partner

                <ArrowRight
                  size={18}
                  strokeWidth={1.9}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom navy wave */}
        <svg
          viewBox="0 0 1024 65"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="
            pointer-events-none
            absolute bottom-0 left-0
            z-20 h-[17%] w-full
          "
        >
          <path
            d="
              M0 18
              C240 58 390 63 512 62
              C660 63 825 50 1024 18
              V65 H0 Z
            "
            fill="#0E3C75"
          />
        </svg>
      </div>

      {/* MOBILE & TABLET BANNER */}
      <div className="relative block lg:hidden">
        {/* Mobile content */}
        <div
          className="
            relative z-10
            mx-auto w-full
            px-5 pt-[40px] pb-[30px]
            sm:px-8
            sm:pt-[50px]
            sm:pb-[35px]
            md:px-10
          "
        >
          <div className="w-full max-w-[90%] sm:max-w-[90%]">
            {/* Eyebrow */}
            <div className="flex items-center gap-[10px]">
              <span
                className="
                  h-[2px] w-[26px]
                  shrink-0 bg-[#FF790B]
                "
              />

              <span
                className="
                  text-[12px] font-semibold
                  text-[#F07817]
                  sm:text-[14px]
                "
              >
                Partnerships
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
                mt-[17px]
                font-serif font-bold
                text-[clamp(30px,7vw,47px)]
                leading-[1.08]
                tracking-[-0.7px]
                text-[#0B2F66]
              "
            >
              Grow Together
              <span className="block">
                in Global Healthcare
              </span>
            </h1>

            {/* Description */}
            <p
              className="
                mt-[17px]
                max-w-[560px]
                text-[14px]
                leading-[1.6]
                text-[#243D65]
                sm:text-[16px]
              "
            >
              Partner with Keshavdas &amp; Sons to access
              quality pharmaceutical products, reliable
              supply, and long-term business opportunities
              across global markets.
            </p>

            {/* CTA */}
            <Link
              to="/contact"
              className="
                mt-[22px]
                inline-flex min-h-[44px]
                items-center justify-center
                gap-[12px]
                rounded-full
                bg-[#FF790B]
                px-[24px]
                text-[13px] font-semibold
                text-white
                transition-colors
                hover:bg-[#E86B00]
                sm:min-h-[48px]
                sm:text-[14px]
              "
            >
              Become a Partner

              <ArrowRight
                size={18}
                strokeWidth={1.9}
              />
            </Link>
          </div>
        </div>

        {/* Mobile handshake image */}
        <div
          className="
            relative w-full
            aspect-[599/245]
            overflow-hidden
            bg-[#EDF6FF]
          "
        >
          <img
            src={PartnershipBanner}
            alt="Business partnership handshake"
            className="
              h-full w-full
              object-contain object-center
            "
          />

          {/* Top image blend */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-x-0 top-0
              h-[35px]
              bg-gradient-to-b
              from-[#EDF6FF]
              to-transparent
            "
          />
        </div>

        {/* Mobile navy wave */}
        <svg
          viewBox="0 0 1024 65"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="
            pointer-events-none
            absolute bottom-0 left-0
            z-20 h-[38px] w-full
          "
        >
          <path
            d="
              M0 18
              C240 58 390 63 512 62
              C660 63 825 50 1024 18
              V65 H0 Z
            "
            fill="#0E3C75"
          />
        </svg>
      </div>
    </section>
  );
}
