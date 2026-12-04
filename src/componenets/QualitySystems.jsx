
import { CheckCircle2 } from "lucide-react";

import QualitySystemsImage from "../assets/quality-systems.webp";

const qualityPoints = [
  {
    id: 1,
    title: "Qualified Suppliers",
  },
  {
    id: 2,
    title: "Documented Processes",
  },
  {
    id: 3,
    title: "Stringent Quality Checks",
  },
  {
    id: 4,
    title: "Continuous Monitoring",
  },
  {
    id: 5,
    title: "Batch Traceability",
  },
  {
    id: 6,
    title: "Risk Management",
  },
];

function QualityPoint({ title }) {
  return (
    <div
      className="
        flex min-w-0 items-start
        gap-[9px]
        border-b border-[#C9E0F2]
        py-[13px]
        last:border-b-0
        sm:gap-[11px]
        lg:py-[12px]
      "
    >
      <CheckCircle2
        strokeWidth={2}
        className="
          mt-[1px]
          h-[19px] w-[19px]
          shrink-0
          text-[#ff6f61]
          sm:h-[21px] sm:w-[21px]
          xl:h-[23px] xl:w-[23px]
        "
      />

      <span
        className="
          text-[13px] font-semibold
          leading-[1.4]
          text-[#0B326A]
          sm:text-[14px]
          lg:text-[13px]
          xl:text-[16px]
        "
      >
        {title}
      </span>
    </div>
  );
}

export default function QualitySystems() {
  return (
    <section
      id="quality-systems"
      aria-labelledby="quality-systems-heading"
      className="
        relative w-full
        overflow-hidden
        bg-[#EAF5FF]
      "
    >
      {/* MAIN LAYOUT */}
      <div
        className="
          mx-auto grid w-full
          max-w-[1440px]
          grid-cols-1
          lg:min-h-[400px]
          lg:grid-cols-[43%_minmax(0,1fr)]
          xl:min-h-[450px]
        "
      >
        {/* LEFT IMAGE SECTION */}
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
            src={QualitySystemsImage}
            alt="Pharmaceutical medicine vials moving through a manufacturing production line"
            loading="lazy"
            className="
              absolute inset-0
              h-full w-full
              object-cover object-center
            "
          />
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div
          className="
            flex min-w-0
            flex-col justify-center
            bg-[#EAF5FF]
            px-5 py-[45px]
            sm:px-10 sm:py-[55px]
            lg:px-[35px] lg:py-[40px]
            xl:pl-[45px] xl:pr-[75px]
          "
        >
          {/* HEADING */}
          <div>
            <h2
              id="quality-systems-heading"
              className="
                font-serif
                text-[30px] font-bold
                leading-[1.13]
                tracking-[-0.6px]
                text-[#0B326A]
                sm:text-[36px]
                lg:text-[36px]
                xl:text-[42px]
              "
            >
              Our Quality Systems
            </h2>

            {/* ORANGE UNDERLINE */}
            <span
              className="
                mt-[10px] block
                h-[3px] w-[65px]
                bg-[#ff6f61]
              "
            />

            {/* DESCRIPTION */}
            <p
              className="
                mt-[16px]
                max-w-[740px]
                text-[14px]
                leading-[1.6]
                text-[#243D65]
                sm:text-[16px]
                lg:text-[15px]
                xl:text-[18px]
              "
            >
              We follow a robust quality management system
              that covers the entire product lifecycle —
              from sourcing and manufacturing to final
              supply.
            </p>
          </div>

          {/* QUALITY CHECKLIST */}
          <div
            className="
              mt-[18px]
              grid grid-cols-1
              gap-x-[25px]
              sm:grid-cols-2
              xl:mt-[24px]
              xl:gap-x-[35px]
            "
          >
            {qualityPoints.map((point) => (
              <QualityPoint
                key={point.id}
                title={point.title}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
