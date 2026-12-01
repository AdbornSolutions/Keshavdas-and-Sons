import { FileCheck2, FlaskConical, Globe2, Layers3 } from "lucide-react";

const complianceItems = [
  {
    id: 1,
    title: "GMP Compliance",
    description: "Good Manufacturing Practice standards.",
    icon: FileCheck2,
  },
  {
    id: 2,
    title: "Global Regulations",
    description: "Aligned with major international guidelines.",
    icon: Globe2,
  },
  {
    id: 3,
    title: "Product Registrations",
    description: "Support for country-specific registration requirements.",
    icon: FlaskConical,
  },
  {
    id: 4,
    title: "Documentation & Audit Readiness",
    description: "Well-maintained records and compliance data.",
    icon: Layers3,
  },
];

function ComplianceItem({ item }) {
  const Icon = item.icon;

  return (
    <article
      className="
        group relative z-10
        flex min-w-0 flex-col
        items-center text-center
        px-[12px]
        sm:px-[20px]
        lg:px-[18px]
        xl:px-[25px]
      "
    >
      {/* CIRCULAR ICON */}
      <div
        className="
          flex h-[78px] w-[78px]
          items-center justify-center
          rounded-full
          border border-[#E2F0FC]
          bg-white
          shadow-[0_5px_15px_rgba(20,74,125,0.06)]
          transition-all duration-300
          group-hover:-translate-y-[5px]
          group-hover:shadow-[0_10px_25px_rgba(20,74,125,0.12)]
          sm:h-[85px] sm:w-[85px]
          lg:h-[90px] lg:w-[90px]
          xl:h-[105px] xl:w-[105px]
        "
      >
        <Icon
          strokeWidth={1.6}
          className="
            h-[40px] w-[40px]
            text-[#0756A2]
            sm:h-[45px] sm:w-[45px]
            xl:h-[52px] xl:w-[52px]
          "
        />
      </div>

      {/* TITLE */}
      <h3
        className="
          mt-[15px]
          max-w-[245px]
          text-[15px] font-bold
          leading-[1.25]
          text-[#0B2F66]
          sm:text-[17px]
          lg:text-[17px]
          xl:text-[20px]
        "
      >
        {item.title}
      </h3>

      {/* DESCRIPTION */}
      <p
        className="
          mt-[8px]
          max-w-[255px]
          text-[13px]
          leading-[1.5]
          text-[#243D65]
          sm:text-[14px]
          xl:text-[16px]
        "
      >
        {item.description}
      </p>
    </article>
  );
}

export default function RegulatoryCompliance() {
  return (
    <section
      id="regulatory-compliance"
      aria-labelledby="regulatory-compliance-heading"
      className="
        relative isolate w-full
        overflow-hidden
        bg-[#EFF8FF]
      "
    >
      {/* BACKGROUND GRADIENT */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[radial-gradient(ellipse_at_center,#FFFFFF_0%,#F3FAFF_58%,#E5F3FF_100%)]
        "
      />

      {/* DECORATIVE WORLD MAP */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          flex items-center justify-center
          opacity-[0.11]
        "
      >
        <svg
          viewBox="0 0 1200 430"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full max-w-[1200px]"
        >
          <g
            fill="#3B92CC"
            stroke="#3B92CC"
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            {/* NORTH AMERICA */}
            <path
              d="
              M100 120 L160 78 L238 65 L285 95
              L260 130 L230 142 L220 180
              L190 192 L174 230 L145 203
              L127 165 L93 153 Z
            "
            />

            {/* SOUTH AMERICA */}
            <path
              d="
              M232 235 L270 252 L290 289
              L280 330 L260 370 L246 410
              L224 385 L218 340 L205 295 Z
            "
            />

            {/* EUROPE */}
            <path
              d="
              M480 108 L525 92 L567 103
              L580 135 L548 150 L510 144
              L486 160 L466 138 Z
            "
            />

            {/* AFRICA */}
            <path
              d="
              M480 177 L555 164 L600 204
              L590 255 L565 324 L531 355
              L503 318 L489 270 L466 220 Z
            "
            />

            {/* ASIA */}
            <path
              d="
              M565 90 L645 56 L757 66
              L850 92 L965 105 L1050 143
              L1020 192 L974 196 L927 223
              L875 205 L831 235 L786 208
              L729 230 L685 185 L632 155
              L592 167 L559 133 Z
            "
            />

            {/* AUSTRALIA */}
            <path
              d="
              M930 305 L992 293 L1042 316
              L1026 355 L983 367 L937 348 Z
            "
            />

            {/* GREENLAND */}
            <path
              d="
              M316 54 L370 34 L399 66
              L374 103 L332 96 Z
            "
            />
          </g>
        </svg>
      </div>

      {/* MAIN CONTAINER */}
      <div
        className="
          relative z-10
          mx-auto flex w-full
          max-w-[1440px]
          flex-col
          px-5 py-[55px]
          sm:px-10 sm:py-[65px]
          lg:px-[65px] lg:py-[55px]
          xl:min-h-[430px]
          xl:px-[80px] xl:py-[60px]
        "
      >
        {/* SECTION HEADING */}
        <div className="flex flex-col items-center text-center">
          <h2
            id="regulatory-compliance-heading"
            className="
              font-serif
              text-[30px] font-bold
              leading-[1.15]
              tracking-[-0.6px]
              text-[#0B326A]
              sm:text-[36px]
              lg:text-[39px]
              xl:text-[42px]
            "
          >
            Regulatory Compliance
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-[12px]
              block h-[3px] w-[65px]
              bg-[#FF790B]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[15px]
              max-w-[700px]
              text-[14px]
              leading-[1.55]
              text-[#243D65]
              sm:text-[16px]
              lg:text-[17px]
              xl:text-[18px]
            "
          >
            We operate in compliance with international regulations and
            market-specific requirements to support global distribution.
          </p>
        </div>

        {/* COMPLIANCE ITEMS */}
        <div
          className="
            mt-[38px]
            grid grid-cols-2
            gap-x-[12px] gap-y-[35px]
            sm:gap-x-[25px]
            sm:gap-y-[45px]
            lg:mt-[40px]
            lg:grid-cols-4
            lg:gap-x-[20px]
            xl:mt-[45px]
          "
        >
          {complianceItems.map((item) => (
            <ComplianceItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
