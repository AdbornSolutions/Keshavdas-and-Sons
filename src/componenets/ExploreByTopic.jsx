import {
  ArrowUpRight,
  ChartNoAxesColumnIncreasing,
  Gavel,
  Leaf,
  Package,
  Pill,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

// =====================================
// INSIGHTS TOPICS
// =====================================
const topics = [
  {
    id: 1,
    title: "Pharmaceutical Exports",
    icon: Pill,
    link: "/insights?topic=pharmaceutical-exports",
    color: "#0B326A",
  },
  {
    id: 2,
    title: "Quality & Compliance",
    icon: ShieldCheck,
    link: "/insights?topic=quality-compliance",
    color: "#0B326A",
  },
  {
    id: 3,
    title: "Ayurveda & Wellness",
    icon: Leaf,
    link: "/insights?topic=ayurveda-wellness",
    color: "#176947",
  },
  {
    id: 4,
    title: "Market Trends",
    icon: ChartNoAxesColumnIncreasing,
    link: "/insights?topic=market-trends",
    color: "#0B326A",
  },
  {
    id: 5,
    title: "Regulatory Updates",
    icon: Gavel,
    link: "/insights?topic=regulatory-updates",
    color: "#0B326A",
  },
  {
    id: 6,
    title: "Supply Chain",
    icon: Package,
    link: "/insights?topic=supply-chain",
    color: "#0B326A",
  },
];

// =====================================
// INDIVIDUAL TOPIC CARD
// =====================================
function TopicCard({ topic }) {
  const Icon = topic.icon;

  return (
    <Link
      to={topic.link}
      aria-label={`Explore ${topic.title} insights`}
      className="
        group relative flex min-w-0
        flex-col items-center justify-center
        overflow-hidden
        rounded-[15px]
        border border-[#DAEAF7]
        bg-[#E3F3FF]
        px-[12px] py-[25px]
        text-center no-underline
        shadow-[0_3px_8px_rgba(17,65,110,0.045)]
        transition-all duration-300
        hover:-translate-y-[4px]
        hover:border-[#A9D3F1]
        hover:bg-[#D9EEFF]
        hover:shadow-[0_12px_25px_rgba(17,65,110,0.10)]
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[#0B326A]
        sm:min-h-[145px]
        lg:min-h-[160px]
        xl:min-h-[175px]
      "
    >
      {/* TOPIC ICON */}
      <div
        className="
          flex h-[50px] w-[50px]
          shrink-0 items-center justify-center
          sm:h-[58px] sm:w-[58px]
          xl:h-[65px] xl:w-[65px]
        "
      >
        <Icon
          strokeWidth={1.55}
          style={{ color: topic.color }}
          className="
            h-[42px] w-[42px]
            transition-transform duration-300
            group-hover:scale-110
            sm:h-[48px] sm:w-[48px]
            xl:h-[54px] xl:w-[54px]
          "
        />
      </div>

      {/* TOPIC TITLE */}
      <h3
        className="
          mt-[12px]
          max-w-[170px]
          text-[13px] font-bold
          leading-[1.3]
          tracking-[-0.2px]
          text-[#0B2F66]
          sm:text-[14px]
          lg:text-[14px]
          xl:text-[16px]
        "
      >
        {topic.title}
      </h3>

      {/* HOVER ARROW */}
      <ArrowUpRight
        size={16}
        strokeWidth={1.8}
        className="
          absolute right-[10px] top-[10px]
          text-[#0B326A]
          opacity-0
          transition-all duration-300
          group-hover:opacity-100
          group-hover:translate-x-[2px]
          group-hover:-translate-y-[2px]
        "
      />
    </Link>
  );
}

// =====================================
// MAIN EXPLORE BY TOPIC SECTION
// =====================================
export default function ExploreByTopic() {
  return (
    <section
      id="explore-by-topic"
      aria-labelledby="explore-by-topic-heading"
      className="
        relative isolate w-full
        overflow-hidden bg-[#F4FAFF]
      "
    >
      {/* SOFT BACKGROUND GRADIENT */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(110deg,#F4FAFF_0%,#FFFFFF_52%,#EDF7FF_100%)]
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative z-10
          mx-auto w-full
          max-w-[1440px]
          px-5 py-[55px]
          sm:px-8
          lg:min-w-[90%]
          xl:min-h-[420px]
          xl:px-[78px]
        "
      >
        {/* SECTION HEADING */}
        <div className="mb-[30px] sm:mb-[38px] lg:mb-[42px]">
          <h2
            id="explore-by-topic-heading"
            className="
              font-serif
              text-[30px] font-bold
              leading-[1.13]
              tracking-[-0.6px]
              text-[#0B326A]
              sm:text-[37px]
              lg:text-[40px]
              xl:text-[44px]
            "
          >
            Explore by Topic
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-[10px]
              block h-[3px] w-[65px]
              bg-[#FF790B]
              xl:w-[75px]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[13px]
              max-w-[700px]
              text-[14px]
              leading-[1.6]
              text-[#243D65]
              sm:text-[16px]
              xl:text-[17px]
            "
          >
            Browse insights and articles based on your area of interest.
          </p>
        </div>

        {/* TOPIC CARDS */}
        <div
          className="
            grid w-full
            grid-cols-2
            gap-[12px]
            sm:grid-cols-3
            sm:gap-[16px]
            lg:grid-cols-6
            lg:gap-[13px]
            xl:gap-[18px]
          "
        >
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </div>
    </section>
  );
}
