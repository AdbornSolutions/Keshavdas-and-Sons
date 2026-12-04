import { ArrowRight } from "lucide-react";

import QualityBanner from "../assets/quality-compliance-banner.webp";

export default function QualityHero() {
  const scrollToApproach = () => {
    document.getElementById("quality-commitment")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="quality-hero"
      aria-labelledby="quality-hero-heading"
      className="
        relative isolate w-full
        overflow-hidden bg-[#EDF6FF]
      "
    >
      {/* =====================================
          DESKTOP BANNER
          1024px AND ABOVE
      ===================================== */}
      <div
        className="
          relative hidden w-full
          overflow-hidden lg:block
          lg:min-h-[400px]
          lg:aspect-[1024/440]
          xl:min-h-[470px]
          2xl:min-h-[520px]
        "
      >
        {/* PHARMACEUTICAL LABORATORY IMAGE */}
        <div
          className="
            absolute inset-y-0 right-0 z-0
            w-[68%]
            xl:w-[66%]
          "
        >
          <img
            src={QualityBanner}
            alt="Pharmaceutical quality control scientist inspecting a medicine vial in a modern laboratory"
            fetchPriority="high"
            className="
              block h-full w-full
              object-cover object-center
            "
          />
        </div>

        {/* GRADIENT BLEND */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 z-[1]
            bg-[linear-gradient(90deg,#EDF6FF_0%,#EDF6FF_24%,rgba(237,246,255,0.98)_33%,rgba(237,246,255,0.78)_43%,rgba(237,246,255,0.28)_56%,transparent_70%)]
          "
        />

        {/* LEFT CONTENT */}
        <div
          className="
            absolute inset-0 z-10
            mx-auto flex w-full
            max-w-[1920px]
            items-center
            px-[5%]
            lg:px-[6%]
            xl:px-[6.45%]
          "
        >
          <div className="w-full lg:max-w-[90%]">
            <div
              className="
                w-full max-w-[560px]
                lg:max-w-[49%]
                xl:max-w-[48%]
                2xl:max-w-[600px]
              "
            >
              {/* EYEBROW */}
              <div className="flex items-center gap-[10px]">
                <span
                  className="
                    h-[3px] w-[28px]
                    shrink-0 bg-[#ff6f61]
                    xl:w-[34px]
                  "
                />

                <span
                  className="
                    text-[13px] font-semibold
                    text-[#ff6f61]
                    xl:text-[16px]
                  "
                >
                  Quality &amp; Compliance
                </span>
              </div>

              {/* HEADING */}
              <h1
                id="quality-hero-heading"
                className="
                  mt-[16px]
                  font-serif font-bold
                  text-[clamp(35px,3.45vw,64px)]
                  leading-[1.08]
                  tracking-[-0.9px]
                  text-[#0B2F66]
                  xl:mt-[20px]
                  xl:tracking-[-1.2px]
                "
              >
                Built on Quality,
                <span className="block">Driven by Compliance</span>
              </h1>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-[16px]
                  max-w-[520px]
                  text-[clamp(14px,1.15vw,19px)]
                  leading-[1.6]
                  text-[#243D65]
                  xl:mt-[20px]
                "
              >
                At Keshavdas &amp; Sons, quality and regulatory compliance are
                at the core of everything we do. We ensure safe, effective, and
                reliable pharmaceutical products for global markets.
              </p>

              {/* CTA */}
              <button
                type="button"
                onClick={scrollToApproach}
                className="
                  mt-[23px]
                  inline-flex min-h-[44px]
                  cursor-pointer items-center
                  justify-center gap-[12px]
                  rounded-[12px] bg-[#ff6f61]
                  px-[25px]
                  text-[14px] font-semibold
                  text-white
                  shadow-[0_4px_12px_rgba(255,121,11,0.15)]
                  transition-all duration-300
                  hover:-translate-y-[2px]
                  hover:bg-[#ff5f61]
                  hover:shadow-[0_8px_20px_rgba(255,121,11,0.25)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#FF790B]
                  xl:min-h-[48px]
                  xl:px-[30px]
                  xl:text-[16px]
                "
              >
                Our Quality Approach
                <ArrowRight size={19} strokeWidth={1.9} />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP BOTTOM BLUE CURVE */}
        <svg
          viewBox="0 0 1024 65"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="
            pointer-events-none
            absolute bottom-0 left-0
            z-20 h-[15%] w-full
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

          <path
            d="
              M0 18
              C240 58 390 63 512 62
              C660 63 825 50 1024 18
            "
            fill="none"
            stroke="#1374BA"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* =====================================
          MOBILE & TABLET BANNER
          BELOW 1024px
      ===================================== */}
      <div className="relative block lg:hidden">
        {/* TEXT CONTENT */}
        <div
          className="
            relative z-10
            mx-auto w-full
            px-5 pt-[48px] pb-[32px]
            sm:px-8 sm:pt-[58px]
            md:px-10
          "
        >
          <div className="w-full max-w-[90%]">
            {/* EYEBROW */}
            <div className="flex items-center gap-[10px]">
              <span
                className="
                  h-[3px] w-[27px]
                  shrink-0 bg-[#FF790B]
                "
              />

              <span
                className="
                  text-[13px] font-semibold
                  text-[#FF790B]
                  sm:text-[15px]
                "
              >
                Quality &amp; Compliance
              </span>
            </div>

            {/* HEADING */}
            <h1
              className="
                mt-[18px]
                max-w-[680px]
                font-serif font-bold
                text-[clamp(32px,6vw,54px)]
                leading-[1.1]
                tracking-[-0.8px]
                text-[#0B2F66]
              "
            >
              Built on Quality,
              <span className="block">Driven by Compliance</span>
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-[18px]
                max-w-[600px]
                text-[14px]
                leading-[1.65]
                text-[#243D65]
                sm:text-[16px]
                md:text-[18px]
              "
            >
              At Keshavdas &amp; Sons, quality and regulatory compliance are at
              the core of everything we do. We ensure safe, effective, and
              reliable pharmaceutical products for global markets.
            </p>

            {/* CTA */}
            <button
              type="button"
              onClick={scrollToApproach}
              className="
                mt-[25px]
                inline-flex min-h-[45px]
                cursor-pointer items-center
                justify-center gap-[12px]
                rounded-full bg-[#FF790B]
                px-[24px]
                text-[14px] font-semibold
                text-white
                transition-all duration-300
                hover:bg-[#E86B00]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#FF790B]
                sm:min-h-[48px]
                sm:px-[28px]
              "
            >
              Our Quality Approach
              <ArrowRight size={19} strokeWidth={1.9} />
            </button>
          </div>
        </div>

        {/* FULL LABORATORY IMAGE */}
        <div
          className="
            relative w-full
            overflow-hidden bg-[#EDF6FF]
          "
        >
          <img
            src={QualityBanner}
            alt="Scientist examining a medicine vial in a pharmaceutical quality-control laboratory"
            fetchPriority="high"
            className="
              block h-auto w-full
              object-contain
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
            z-20 h-[30px] w-full
            sm:h-[40px]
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
