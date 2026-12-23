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
      {/* =====================================
          DESKTOP BANNER
      ===================================== */}
      <div
        className="
          relative mx-auto
          hidden w-full
          overflow-hidden
          lg:block
          lg:min-h-[370px]
          lg:aspect-[1024/290]
          xl:min-h-[400px]
          2xl:min-h-[440px]
        "
      >
        {/* HANDSHAKE BACKGROUND IMAGE */}
        <div
          className="
            absolute inset-y-0 right-0
            z-0
            w-[67%]
            xl:w-[65%]
          "
        >
          <img
            src={PartnershipBanner}
            alt="Global dropshipping pharmaceutical partnership handshake"
            className="
              block h-full w-full
              object-cover object-center
              xl:object-fill
            "
          />
        </div>

        {/* LEFT BACKGROUND GRADIENT */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 z-[1]
            bg-[linear-gradient(90deg,#EDF6FF_0%,#EDF6FF_28%,rgba(237,246,255,0.98)_37%,rgba(237,246,255,0.86)_47%,rgba(237,246,255,0)_68%)]
          "
        />

        {/* DESKTOP CONTENT */}
        <div
          className="
            absolute inset-0 z-10
             mx-auto flex w-full
             items-center
             px-[5%]
          "
        >
          <div className="w-full lg:max-w-[90%] mx-auto">
            <div
              className="
                w-full
                max-w-[480px]
                lg:max-w-[47%]
                xl:max-w-[510px]
                2xl:max-w-[580px]
              "
            >
              {/* EYEBROW */}
              <div className="flex items-center gap-[10px]">
                <span
                  className="
                    h-[3px] w-[26px]
                    shrink-0
                    bg-[#FF790B]
                  "
                />

                <span
                  className="
                    text-[13px]
                    font-bold
                    text-[#F07817]
                    xl:text-[16px]
                  "
                >
                  Partnerships
                </span>
              </div>

              {/* MAIN HEADING */}
              <h1
                className="
                  mt-[12px]
                  font-serif font-bold
                  text-[clamp(31px,3.1vw,54px)]
                  leading-[1.04]
                  tracking-[-0.035em]
                  text-[#0B2F66]
                  xl:mt-[15px]
                "
              >
                Dropshipping Partnerships
                <span className="block">for Global Healthcare</span>
              </h1>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-[14px]
                  max-w-[470px]
                  text-[13px]
                  leading-[1.55]
                  text-[#243D65]
                  lg:text-[clamp(13px,1.1vw,17px)]
                  xl:mt-[18px]
                "
              >
                Partner with Keshavdas &amp; Sons to sell medicines without
                holding stock. You take orders from your customers, and we
                handle the packing and shipping directly to them, around the
                world.
              </p>

              {/* CTA BUTTON */}
              <Link
                to="/contact"
                className="
                  mt-[20px]
                  inline-flex
                  min-h-[43px]
                  items-center justify-center
                  gap-[12px]

                  rounded-full
                  bg-[#ff6f61]
                  px-[25px]

                  text-[13px]
                  font-semibold
                  text-white

                  no-underline
                  shadow-[0_5px_14px_rgba(255,111,97,0.2)]

                  transition-all duration-300
                  hover:-translate-y-[2px]
                  hover:bg-[#FF594E]
                  hover:shadow-lg

                  xl:min-h-[48px]
                  xl:px-[29px]
                  xl:text-[15px]
                "
              >
                Become a Partner
                <ArrowRight size={19} strokeWidth={1.9} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM NAVY WAVE */}
        <svg
          viewBox="0 0 1024 65"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="
            pointer-events-none
            absolute bottom-0 left-0
            z-20
            h-[16%] w-full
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

      {/* =====================================
          MOBILE AND TABLET BANNER
      ===================================== */}
      <div className="relative block lg:hidden">
        {/* MOBILE CONTENT */}
        <div
          className="
            relative z-10
            mx-auto w-full
            px-5 pt-[42px] pb-[32px]
            sm:px-8
            sm:pt-[55px]
            sm:pb-[40px]
            md:px-10
          "
        >
          <div className="w-full max-w-[650px]">
            {/* EYEBROW */}
            <div className="flex items-center gap-[10px]">
              <span
                className="
                  h-[3px] w-[26px]
                  shrink-0 bg-[#FF790B]
                "
              />

              <span
                className="
                  text-[13px] font-bold
                  text-[#F07817]
                  sm:text-[15px]
                "
              >
                Partnerships
              </span>
            </div>

            {/* HEADING */}
            <h1
              className="
                mt-[16px]
                font-serif font-bold
                text-[clamp(30px,7vw,49px)]
                leading-[1.08]
                tracking-[-0.035em]
                text-[#0B2F66]
              "
            >
              Dropshipping Partnerships
              <span className="block">for Global Healthcare</span>
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-[18px]
                max-w-[560px]
                text-[14px]
                leading-[1.65]
                text-[#243D65]
                sm:text-[16px]
              "
            >
              Partner with Keshavdas &amp; Sons to sell medicines without
              holding stock. You take orders from your customers, and we handle
              the packing and shipping directly to them, around the world.
            </p>

            {/* CTA */}
            <Link
              to="/contact"
              className="
                mt-[23px]
                inline-flex min-h-[45px]
                items-center justify-center
                gap-[12px]

                rounded-full
                bg-[#ff6f61]
                px-[25px]

                text-[13px]
                font-semibold text-white

                transition-all duration-300
                hover:bg-[#FF594E]

                sm:min-h-[49px]
                sm:px-[29px]
                sm:text-[15px]
              "
            >
              Become a Partner
              <ArrowRight size={18} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* MOBILE HANDSHAKE IMAGE */}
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
            alt="Business handshake representing global pharmaceutical dropshipping"
            className="
              h-full w-full
              object-cover object-center
            "
          />

          {/* TOP IMAGE BLEND */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-x-0 top-0
              h-[45px]
              bg-gradient-to-b
              from-[#EDF6FF]
              to-transparent
            "
          />
        </div>

        {/* MOBILE BOTTOM NAVY WAVE */}
        <svg
          viewBox="0 0 1024 65"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="
            pointer-events-none
            absolute bottom-0 left-0
            z-20
            h-[38px] w-full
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
