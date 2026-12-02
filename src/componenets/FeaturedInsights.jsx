import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Featured Insights Images
import AyurvedaImage from "../assets/featured-ayurveda.webp";
import PharmaImage from "../assets/featured-pharma.webp";
import QualityImage from "../assets/featured-quality.webp";

// =====================================
// FEATURED INSIGHTS DATA
// =====================================
const featuredInsights = [
  {
    id: 1,
    category: "Industry Insights",
    title: "Key Trends Shaping the Global Pharmaceutical Market",
    description:
      "An overview of emerging opportunities, demand patterns and market developments.",
    image: PharmaImage,
    slug: "global-pharmaceutical-market-trends",
  },
  {
    id: 2,
    category: "Quality & Compliance",
    title: "Strengthening Quality Standards in Pharmaceutical Manufacturing",
    description:
      "Best practices to ensure consistent quality and global compliance.",
    image: QualityImage,
    slug: "pharmaceutical-quality-standards",
  },
  {
    id: 3,
    category: "Ayurveda",
    title: "The Growing Global Interest in Ayurvedic Products",
    description:
      "How traditional formulations are finding new markets worldwide.",
    image: AyurvedaImage,
    slug: "global-interest-ayurvedic-products",
  },
];

// =====================================
// FEATURED INSIGHT CARD
// =====================================
function InsightCard({ insight }) {
  const articleUrl = `/insights/${insight.slug}`;

  return (
    <article
      className="
        group flex h-full min-w-0
        flex-col overflow-hidden
        rounded-[15px]
        border border-[#CDE2F4]
        bg-[#F8FCFF]
        shadow-[0_4px_10px_rgba(17,65,110,0.08)]
        transition-all duration-300
        hover:-translate-y-[4px]
        hover:border-[#B7D7EE]
        hover:shadow-[0_14px_30px_rgba(17,65,110,0.14)]
      "
    >
      {/* =====================================
          ARTICLE IMAGE
      ===================================== */}
      <Link
        to={articleUrl}
        aria-label={`Read ${insight.title}`}
        className="
          relative block w-full
          shrink-0 overflow-hidden
          bg-[#E8F3FB]
          aspect-[16/7]
          sm:aspect-[16/9]
          lg:aspect-[16/8.5]
          xl:aspect-[16/9]
        "
      >
        <img
          src={insight.image}
          alt={insight.title}
          loading="lazy"
          className="
            block h-full w-full
            object-cover object-center
            transition-transform duration-700
            ease-out
            group-hover:scale-[1.05]
          "
        />
      </Link>

      {/* =====================================
          CARD CONTENT
      ===================================== */}
      <div
        className="
          flex min-w-0 flex-1
          flex-col
          px-[17px] pt-[17px] pb-[18px]
          sm:px-[20px] sm:pt-[20px]
          lg:px-[19px] lg:pt-[18px]
          xl:px-[24px] xl:pt-[23px]
          xl:pb-[23px]
        "
      >
        {/* Category */}
        <span
          className="
            text-[10px]
            font-semibold uppercase
            tracking-[0.6px]
            text-[#EF720C]
            sm:text-[11px]
          "
        >
          {insight.category}
        </span>

        {/* Title */}
        <h3
          className="
            mt-[9px]
            font-serif
            text-[19px]
            font-bold
            leading-[1.2]
            tracking-[-0.3px]
            text-[#0B2F66]
            sm:text-[21px]
            lg:text-[20px]
            xl:text-[24px]
          "
        >
          <Link
            to={articleUrl}
            className="
              transition-colors duration-200
              hover:text-[#F07817]
            "
          >
            {insight.title}
          </Link>
        </h3>

        {/* Description */}
        <p
          className="
            mt-[10px]
            text-[13px]
            font-normal
            leading-[1.55]
            text-[#344A6B]
            sm:text-[14px]
            xl:text-[15px]
          "
        >
          {insight.description}
        </p>

        {/* READ MORE */}
        <div className="mt-auto pt-[19px]">
          <Link
            to={articleUrl}
            className="
              inline-flex items-center
              gap-[9px]
              text-[13px] font-semibold
              text-[#F07817]
              transition-colors duration-300
              hover:text-[#C95600]
              sm:text-[14px]
              xl:text-[15px]
            "
          >
            Read More
            <ArrowRight
              size={18}
              strokeWidth={1.8}
              className="
                transition-transform duration-300
                group-hover:translate-x-[4px]
              "
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

// =====================================
// MAIN FEATURED INSIGHTS SECTION
// =====================================
export default function FeaturedInsights() {
  return (
    <section
      id="featured-insights"
      aria-labelledby="featured-insights-heading"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#E7F4FF]
      "
    >
      {/* SUBTLE BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(115deg,#EAF6FF_0%,#F7FBFF_55%,#E4F3FF_100%)]
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative z-10
          mx-auto w-full
          max-w-[1440px]
          px-5 py-[50px]
          sm:px-8 sm:py-[65px]
          lg:min-w-[90%]
          lg:px-[50px]
          xl:min-h-[560px]
          xl:px-[78px]
        "
      >
        {/* =====================================
            SECTION HEADER
        ===================================== */}
        <div
          className="
            mb-[28px]
            flex flex-col
            items-start justify-between
            gap-[20px]
            sm:mb-[35px]
            sm:flex-row
            sm:items-end
            lg:mb-[38px]
          "
        >
          {/* LEFT HEADING */}
          <div>
            <h2
              id="featured-insights-heading"
              className="
                font-serif
                text-[30px]
                font-bold
                leading-[1.13]
                tracking-[-0.6px]
                text-[#0B326A]
                sm:text-[37px]
                lg:text-[40px]
                xl:text-[44px]
              "
            >
              Featured Insights
            </h2>

            {/* ORANGE UNDERLINE */}
            <span
              className="
                mt-[11px]
                block h-[3px] w-[65px]
                bg-[#FF790B]
                xl:w-[75px]
              "
            />
          </div>

          {/* VIEW ALL INSIGHTS */}
          <Link
            to="/insights/articles"
            className="
              group/link
              inline-flex shrink-0
              items-center gap-[9px]
              border-b border-[#FF790B]
              pb-[5px]
              text-[13px] font-semibold
              text-[#F07817]
              transition-colors duration-300
              hover:text-[#C95600]
              sm:text-[14px]
            "
          >
            View All Insights
            <ArrowRight
              size={18}
              strokeWidth={1.8}
              className="
                transition-transform duration-300
                group-hover/link:translate-x-[4px]
              "
            />
          </Link>
        </div>

        {/* =====================================
            FEATURED ARTICLE CARDS
        ===================================== */}
        <div
          className="
            grid w-full
            grid-cols-1
            gap-[20px]
            md:grid-cols-2
            md:gap-[22px]
            lg:grid-cols-3
            lg:gap-[24px]
            xl:gap-[28px]
          "
        >
          {featuredInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      </div>
    </section>
  );
}
