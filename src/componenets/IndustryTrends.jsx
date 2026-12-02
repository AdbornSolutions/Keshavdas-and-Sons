import { ChartNoAxesCombined, Globe2, Target } from "lucide-react";

import IndustryTrendsImage from "../assets/industry-trends.webp";

// =====================================
// INDUSTRY TREND HIGHLIGHTS
// =====================================
const trendHighlights = [
  {
    id: 1,
    title: "Market Movements",
    icon: ChartNoAxesCombined,
  },
  {
    id: 2,
    title: "Global Opportunities",
    icon: Globe2,
  },
  {
    id: 3,
    title: "Future Outlook",
    icon: Target,
  },
];

// =====================================
// INDIVIDUAL TREND ITEM
// =====================================
function TrendItem({ item, index }) {
  const Icon = item.icon;

  return (
    <div
      className={`
        flex min-w-0 items-center
        gap-[12px]
        py-[9px]
        sm:gap-[15px]
        lg:gap-[10px]
        xl:gap-[15px]

        ${
          index !== 0
            ? "lg:border-l lg:border-[#B7CFE5] lg:pl-[17px] xl:pl-[25px]"
            : ""
        }
      `}
    >
      {/* ORANGE OUTLINE ICON */}
      <Icon
        strokeWidth={1.8}
        className="
          h-[34px] w-[34px]
          shrink-0
          text-[#FF790B]
          sm:h-[39px] sm:w-[39px]
          lg:h-[32px] lg:w-[32px]
          xl:h-[43px] xl:w-[43px]
        "
      />

      {/* TITLE */}
      <h3
        className="
          text-[13px] font-bold
          leading-[1.3]
          text-[#0B2F66]
          sm:text-[15px]
          lg:text-[13px]
          xl:text-[16px]
        "
      >
        {item.title}
      </h3>
    </div>
  );
}

// =====================================
// MAIN INDUSTRY TRENDS SECTION
// =====================================
export default function IndustryTrends() {
  return (
    <section
      id="industry-trends"
      aria-labelledby="industry-trends-heading"
      className="
        relative isolate w-full
        overflow-hidden
        bg-[#EAF5FF]
      "
    >
      {/* MAIN TWO-COLUMN LAYOUT */}
      <div
        className="
          mx-auto grid w-full
          grid-cols-1
          lg:min-h-[420px]
          lg:grid-cols-[44%_minmax(0,1fr)]
          xl:min-h-[480px]
          2xl:min-h-[540px]
        "
      >
        {/* =====================================
            LEFT SHIPPING PORT IMAGE
        ===================================== */}
        <div
          className="
            relative w-full
            overflow-hidden
            aspect-[16/10]
            sm:aspect-[16/8]
            lg:aspect-auto
            lg:h-full
          "
        >
          <img
            src={IndustryTrendsImage}
            alt="Container ship at an international cargo port representing global pharmaceutical trade"
            loading="lazy"
            className="
              absolute inset-0
              block h-full w-full
              object-cover object-center
            "
          />

          {/* DESKTOP WHITE ANGLED DIVIDER */}
          <svg
            viewBox="0 0 100 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-y-0 right-0
              hidden h-full w-[55px]
              lg:block
              xl:w-[70px]
            "
          >
            <path d="M100 0 L100 500 L0 500 Z" fill="#EAF5FF" />
          </svg>
        </div>

        {/* =====================================
            RIGHT CONTENT
        ===================================== */}
        <div
          className="
            relative flex min-w-0
            flex-col justify-center
            bg-[#EAF5FF]
            px-5 py-[48px]
            sm:px-10 sm:py-[60px]
            lg:px-[35px] lg:py-[45px]
            xl:pl-[45px] xl:pr-[65px]
            2xl:pl-[65px]
          "
        >
          {/* HEADING */}
          <h2
            id="industry-trends-heading"
            className="
              font-serif
              text-[30px] font-bold
              leading-[1.12]
              tracking-[-0.6px]
              text-[#0B326A]
              sm:text-[36px]
              lg:text-[34px]
              xl:text-[41px]
              2xl:text-[46px]
            "
          >
            Industry Trends &amp;
            <span className="block xl:inline"> Global Outlook</span>
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-[12px]
              block h-[3px] w-[65px]
              bg-[#FF790B]
              xl:w-[75px]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[18px]
              max-w-[720px]
              text-[14px]
              leading-[1.65]
              text-[#243D65]
              sm:text-[16px]
              lg:text-[15px]
              xl:text-[18px]
            "
          >
            A closer look at key market shifts, global demand and emerging
            opportunities shaping the pharmaceutical and Ayurveda industry.
          </p>

          {/* =====================================
              TREND HIGHLIGHTS
          ===================================== */}
          <div
            className="
              mt-[28px]
              grid grid-cols-1
              gap-[8px]
              sm:grid-cols-3
              sm:gap-[15px]
              lg:mt-[30px]
              lg:gap-[8px]
              xl:mt-[35px]
              xl:gap-[12px]
            "
          >
            {trendHighlights.map((item, index) => (
              <TrendItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
