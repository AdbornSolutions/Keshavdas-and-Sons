import { CheckSquare } from "lucide-react";
import globeImage from "../assets/international-standards-globe.webp";

const standards = [
  "WHO Guidelines",
  "EU GMP",
  "USFDA (where applicable)",
  "PIC/S Standards",
  "ICH Guidelines",
  "Country-Specific Regulations",
];

export default function InternationalStandards() {
  return (
    <section
      id="international-standards"
      aria-labelledby="international-standards-heading"
      className="
        w-full overflow-hidden
        text-[#0A1B42]
      "
    >
      <div
        className="
          mx-auto grid w-full max-w-[1440px]
          grid-cols-1 items-center gap-8
          px-5 py-12
          sm:px-10 sm:py-14
          lg:min-w-[90%]
          lg:min-h-[550px]
          lg:grid-cols-[52%_48%]
          lg:gap-0 lg:py-[54px]
          xl:min-h-[580px]
        "
      >
        {/* LEFT CONTENT */}
        <div className="min-w-0 lg:pr-8 xl:pr-12">
          <p
            className="
              text-[11px] font-extrabold
              uppercase tracking-[0.12em]
              text-[#132851]
              sm:text-[13px]
            "
          >
            Global Regulatory Standards
          </p>

          <span
            aria-hidden="true"
            className="
              mt-[9px] block h-[3px]
              w-[56px] bg-[#ff6f61]
            "
          />

          <h2
            id="international-standards-heading"
            className="
              mt-4 max-w-[630px]
              font-serif
              text-[clamp(32px,3.3vw,47px)]
              font-bold leading-[1.1]
              tracking-[-0.035em]
              text-[#081A40]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Meeting International Standards
          </h2>

          <p
            className="
              mt-4 max-w-[590px]
              text-[14px] leading-[1.65]
              text-[#31425A]
              sm:text-[16px]
              lg:text-[15px]
              xl:text-[17px]
            "
          >
            Our systems and products are aligned with major global regulatory
            requirements, enabling exports to a wide range of countries.
          </p>

          {/* SIX REGULATORY CHECKLIST ITEMS */}
          <ul
            className="
              mt-6 grid grid-cols-1
              gap-x-[12px] gap-y-[12px]
              min-[420px]:grid-cols-2
              lg:mt-7 lg:gap-x-[14px]
              xl:gap-x-[18px]
            "
          >
            {standards.map((label) => (
              <li
                key={label}
                className="
                  flex min-h-[46px]
                  min-w-0 items-center
                  gap-[10px]
                  rounded-[9px]
                  border border-[#E2EDF7]
                  bg-white/85
                  px-[13px] py-[10px]
                  shadow-[0_3px_11px_rgba(24,67,112,0.07)]
                  sm:min-h-[52px]
                  lg:px-[12px]
                  xl:px-[16px]
                "
              >
                <CheckSquare
                  size={22}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="
                    h-[21px] w-[21px]
                    shrink-0 text-[#ff6f61]
                    sm:h-[23px] sm:w-[23px]
                  "
                />

                <span
                  className="
                    text-[12px] font-bold
                    leading-[1.3]
                    text-[#10234B]
                    sm:text-[13px]
                    xl:text-[15px]
                  "
                >
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT GLOBE IMAGE */}
        <div
          className="
            relative h-auto w-full
            overflow-hidden rounded-[13px]
            bg-[#DDEDF7]
          "
        >
          <img
            src={globeImage}
            alt="Illustration of international connections represented by a globe and pharmaceutical tablets"
            loading="lazy"
            decoding="async"
            className="
              h-full w-full
              object-cover object-center
            "
          />
        </div>
      </div>
    </section>
  );
}
