
import {
  FileSearch,
  Files,
  BookOpen,
  Gavel,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

// =====================================
// RESOURCE DATA
// =====================================
const resources = [
  {
    id: 1,
    title: "Case Studies",
    description: "Real-world insights and success stories.",
    icon: FileSearch,
    link: "/insights/resources/case-studies",
    background: "#DDF0FF",
    iconColor: "#0755A5",
    borderColor: "#0878D9",
  },
  {
    id: 2,
    title: "White Papers",
    description: "In-depth research and expert analysis.",
    icon: Files,
    link: "/insights/resources/white-papers",
    background: "#FFF0E1",
    iconColor: "#FF790B",
    borderColor: "#FF790B",
  },
  {
    id: 3,
    title: "Industry Guides",
    description: "Practical guides on key industry topics.",
    icon: BookOpen,
    link: "/insights/resources/industry-guides",
    background: "#DFF0FF",
    iconColor: "#0755A5",
    borderColor: "#0878D9",
  },
  {
    id: 4,
    title: "Regulatory Resources",
    description: "Latest guidelines, policies and compliance resources.",
    icon: Gavel,
    link: "/insights/resources/regulatory-resources",
    background: "#DDF8E9",
    iconColor: "#076A25",
    borderColor: "#078529",
  },
];

// =====================================
// RESOURCE CARD
// =====================================
function ResourceCard({ resource }) {
  const Icon = resource.icon;

  return (
    <Link
      to={resource.link}
      aria-label={`Explore ${resource.title}`}
      className="
        group relative
        flex h-full min-w-0
        flex-col items-center
        justify-center
        overflow-hidden
        rounded-[17px]
        border border-white/50
        px-[18px] py-[30px]
        text-center no-underline
        shadow-[0_5px_14px_rgba(17,65,110,0.055)]
        transition-all duration-300
        hover:-translate-y-[5px]
        hover:shadow-[0_15px_28px_rgba(17,65,110,0.13)]
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[#0B326A]

        min-h-[210px]
        sm:min-h-[235px]
        lg:min-h-[245px]
        xl:min-h-[265px]
      "
      style={{
        backgroundColor: resource.background,
      }}
    >
      {/* =====================================
          RESOURCE ICON
      ===================================== */}
      <div
        className="
          mb-[19px]
          flex h-[65px] w-[65px]
          shrink-0 items-center
          justify-center
          sm:h-[75px] sm:w-[75px]
          xl:h-[85px] xl:w-[85px]
        "
      >
        <Icon
          strokeWidth={1.65}
          style={{ color: resource.iconColor }}
          className="
            h-[53px] w-[53px]
            transition-transform duration-300
            group-hover:scale-110
            sm:h-[61px] sm:w-[61px]
            xl:h-[70px] xl:w-[70px]
          "
        />
      </div>

      {/* =====================================
          RESOURCE TITLE
      ===================================== */}
      <h3
        className="
          text-[17px] font-bold
          leading-[1.25]
          tracking-[-0.3px]
          text-[#0B2F66]
          sm:text-[18px]
          lg:text-[18px]
          xl:text-[21px]
        "
      >
        {resource.title}
      </h3>

      {/* =====================================
          DESCRIPTION
      ===================================== */}
      <p
        className="
          mt-[11px]
          max-w-[230px]
          text-[13px]
          leading-[1.5]
          text-[#193A64]
          sm:text-[14px]
          lg:text-[13px]
          xl:text-[15px]
        "
      >
        {resource.description}
      </p>

      {/* =====================================
          HOVER ARROW
      ===================================== */}
      <span
        className="
          absolute right-[15px] top-[15px]
          flex h-[28px] w-[28px]
          items-center justify-center
          rounded-full
          bg-white/70
          opacity-0
          transition-all duration-300
          group-hover:opacity-100
          group-focus-visible:opacity-100
        "
        style={{ color: resource.iconColor }}
        aria-hidden="true"
      >
        <ArrowUpRight size={16} strokeWidth={1.8} />
      </span>

      {/* =====================================
          COLORED BOTTOM BORDER
      ===================================== */}
      <span
        aria-hidden="true"
        className="
          absolute bottom-0 left-0
          h-[8px] w-full
          rounded-b-[17px]
          transition-[height] duration-300
          group-hover:h-[10px]
        "
        style={{
          backgroundColor: resource.borderColor,
        }}
      />
    </Link>
  );
}

// =====================================
// MAIN RESOURCES KNOWLEDGE HUB
// =====================================
export default function ResourcesKnowledgeHub() {
  return (
    <section
      id="resources-knowledge-hub"
      aria-labelledby="resources-heading"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#F2FAFF]
      "
    >
      {/* SOFT BACKGROUND GRADIENT */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(115deg,#EAF6FF_0%,#FFFFFF_50%,#EAF6FF_100%)]
        "
      />

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}
      <div
        className="
          relative z-10
          mx-auto flex w-full
          max-w-[1440px]
          flex-col justify-center

          px-5 py-[60px]

          sm:px-8
          sm:py-[75px]

          lg:min-w-[90%]
          lg:min-h-[480px]
          lg:px-[50px]
          xl:min-h-[550px]
          xl:px-[78px]
          2xl:min-h-[600px]
        "
      >
        {/* =====================================
            SECTION HEADING
        ===================================== */}
        <div
          className="
            mx-auto mb-[35px]
            flex w-full max-w-[950px]
            flex-col items-center
            text-center

            sm:mb-[45px]
            lg:mb-[50px]
            xl:mb-[55px]
          "
        >
          {/* MAIN HEADING */}
          <h2
            id="resources-heading"
            className="
              font-serif
              text-[30px] font-bold
              leading-[1.12]
              tracking-[-0.6px]
              text-[#0B326A]

              sm:text-[38px]
              lg:text-[42px]
              xl:text-[47px]
            "
          >
            Resources &amp; Knowledge Hub
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[14px] block
              h-[4px] w-[75px]
              rounded-full
              bg-[#FF790B]
              sm:w-[85px]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[20px]
              max-w-[780px]
              text-[14px]
              leading-[1.7]
              text-[#243D65]

              sm:text-[16px]
              lg:text-[17px]
              xl:text-[18px]
            "
          >
            Access valuable resources including case studies,
            white papers, guides and reference materials.
          </p>
        </div>

        {/* =====================================
            FOUR RESOURCE CARDS
        ===================================== */}
        <div
          className="
            grid w-full
            grid-cols-1
            gap-[18px]

            sm:grid-cols-2
            sm:gap-[22px]

            lg:grid-cols-4
            lg:gap-[20px]

            xl:gap-[25px]
          "
        >
          {resources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
