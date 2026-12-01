
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import InsightsBanner from "../assets/insights-banner.webp";

export default function InsightsHero() {
  return (
    <section
      id="insights-hero"
      aria-labelledby="insights-hero-heading"
      className="
        relative isolate w-full
        overflow-hidden bg-[#EAF5FF]
      "
    >
      {/* =====================================
          DESKTOP HERO
          1024px AND ABOVE
      ===================================== */}
      <div
        className="
          relative mx-auto hidden w-full
          overflow-hidden lg:block
          lg:min-h-[440px]
          xl:min-h-[500px]
          2xl:min-h-[550px]
        "
      >
        {/* RIGHT LABORATORY IMAGE */}
        <div
          className="
            absolute inset-y-0 right-0 z-0
            w-[64%]
            xl:w-[62%]
          "
        >
          <img
            src={InsightsBanner}
            alt="Pharmaceutical scientist in a modern laboratory reviewing research information on a tablet"
            fetchPriority="high"
            className="
              block h-full w-full
              object-cover object-center
            "
          />
        </div>

        {/* LIGHT BLUE LEFT BACKGROUND */}
        <svg
          viewBox="0 0 1440 550"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            z-[1] h-full w-full
          "
        >
          <defs>
            <linearGradient
              id="insightsHeroGradient"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#EAF5FF" />
              <stop offset="75%" stopColor="#F3FAFF" />
              <stop offset="100%" stopColor="#D8ECFF" />
            </linearGradient>

            <linearGradient
              id="insightsHeroRibbon"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#D8EDFF" />
              <stop offset="100%" stopColor="#A4D1F5" />
            </linearGradient>
          </defs>

          {/* Main curved surface */}
          <path
            d="
              M0 0
              H790
              C745 95 680 170 620 245
              C565 320 520 420 470 550
              H0 Z
            "
            fill="url(#insightsHeroGradient)"
          />

          {/* Soft blue ribbon */}
          <path
            d="
              M790 0
              C745 95 680 170 620 245
              C565 320 520 420 470 550
              L520 550
              C575 420 615 325 670 255
              C730 175 790 95 830 0
              Z
            "
            fill="url(#insightsHeroRibbon)"
            opacity="0.8"
          />

          {/* White curved highlight */}
          <path
            d="
              M790 0
              C745 95 680 170 620 245
              C565 320 520 420 470 550
            "
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeOpacity="0.65"
          />
        </svg>

        {/* LEFT TEXT CONTENT */}
        <div
          className="
            relative z-10 mx-auto flex w-full
            max-w-[1440px] items-center
            lg:min-h-[440px]
            xl:min-h-[500px]
            2xl:min-h-[550px]
            px-[6%]
          "
        >
          <div
            className="
              w-full max-w-[570px]
              lg:max-w-[43%]
              xl:max-w-[44%]
            "
          >
            {/* EYEBROW */}
            <div className="flex items-center gap-[11px]">
              <span
                className="
                  h-[3px] w-[31px]
                  shrink-0 bg-[#FF790B]
                "
              />

              <span
                className="
                  text-[14px] font-semibold
                  text-[#F07817]
                  xl:text-[16px]
                "
              >
                Insights
              </span>
            </div>

            {/* HEADING */}
            <h1
              id="insights-hero-heading"
              className="
                mt-[15px] font-serif
                text-[37px] font-bold
                leading-[1.08]
                tracking-[-0.8px]
                text-[#0B2F66]
                lg:text-[clamp(37px,3.4vw,54px)]
                xl:mt-[19px]
              "
            >
              Insights &amp; Industry
              <span className="block">
                Perspectives
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-[17px] max-w-[490px]
                text-[15px] leading-[1.65]
                text-[#243D65]
                lg:text-[clamp(15px,1.15vw,18px)]
                xl:mt-[22px]
              "
            >
              Stay updated with expert articles, market
              trends, regulatory updates and knowledge
              resources from the pharmaceutical and
              Ayurveda industry.
            </p>

            {/* CTA */}
            <Link
              to="/insights#featured-insights"
              className="
                mt-[24px]
                inline-flex min-h-[46px]
                items-center justify-center
                gap-[13px] rounded-full
                bg-[#FF790B]
                px-[27px]
                text-[14px] font-semibold
                text-white no-underline
                shadow-[0_4px_12px_rgba(255,121,11,0.14)]
                transition-all duration-300
                hover:bg-[#E86B00]
                hover:shadow-[0_8px_20px_rgba(255,121,11,0.22)]
                xl:min-h-[49px]
                xl:px-[30px]
                xl:text-[16px]
              "
            >
              Explore Insights
              <ArrowRight size={19} strokeWidth={1.9} />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================
          MOBILE & TABLET HERO
          BELOW 1024px
      ===================================== */}
      <div className="relative block lg:hidden">
        {/* TEXT CONTENT */}
        <div
          className="
            relative z-10 px-5
            pt-[48px] pb-[36px]
            sm:px-10 sm:pt-[60px]
            md:px-12
          "
        >
          <div className="w-full max-w-[90%]">
            {/* EYEBROW */}
            <div className="flex items-center gap-[10px]">
              <span className="h-[3px] w-[28px] bg-[#FF790B]" />

              <span
                className="
                  text-[13px] font-semibold
                  text-[#F07817]
                  sm:text-[15px]
                "
              >
                Insights
              </span>
            </div>

            {/* HEADING */}
            <h1
              className="
                mt-[19px] font-serif
                text-[clamp(32px,6vw,54px)]
                font-bold leading-[1.1]
                tracking-[-0.8px]
                text-[#0B2F66]
              "
            >
              Insights &amp; Industry
              <span className="block">
                Perspectives
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-[18px] max-w-[610px]
                text-[15px] leading-[1.65]
                text-[#243D65]
                sm:text-[17px]
              "
            >
              Stay updated with expert articles, market
              trends, regulatory updates and knowledge
              resources from the pharmaceutical and
              Ayurveda industry.
            </p>

            {/* CTA */}
            <Link
              to="/insights#featured-insights"
              className="
                mt-[25px]
                inline-flex min-h-[46px]
                items-center justify-center
                gap-[12px] rounded-full
                bg-[#FF790B]
                px-[25px]
                text-[14px] font-semibold
                text-white no-underline
                transition-colors duration-300
                hover:bg-[#E86B00]
              "
            >
              Explore Insights
              <ArrowRight size={18} strokeWidth={1.9} />
            </Link>
          </div>
        </div>

        {/* FULL IMAGE - NO CROPPING ON MOBILE */}
        <div className="relative w-full overflow-hidden">
          <img
            src={InsightsBanner}
            alt="Pharmaceutical scientist using a tablet in a modern laboratory"
            fetchPriority="high"
            className="
              block h-auto w-full
              object-contain
            "
          />
        </div>
      </div>
    </section>
  );
}
