import { Award, Globe2, ShieldCheck } from "lucide-react";

import laboratoryImage from "../assets/regulatory-framework-lab.webp";

// =====================================
// REGULATORY FRAMEWORK DATA
// =====================================
const principles = [
  {
    Icon: ShieldCheck,
    title: "Compliance First",
    description: "Strict adherence to global regulations",
  },
  {
    Icon: Award,
    title: "Quality & Safety",
    description: "Assured product standards and patient safety",
  },
  {
    Icon: Globe2,
    title: "Global Access",
    description: "Regulatory readiness for diverse international markets",
  },
];

// =====================================
// SECOND SECTION
// =====================================
export default function RegulatoryFramework() {
  return (
    <section
      id="regulatory-framework"
      aria-labelledby="regulatory-framework-heading"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[linear-gradient(110deg,#F4FAFF_0%,#E9F5FD_70%,#E3F1FB_100%)]
        text-[#0A1C43]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          mx-auto grid w-full
          max-w-[1440px]
          grid-cols-1 items-center
          gap-8

          px-4 py-10

          sm:px-8 sm:py-12
          md:px-12

          lg:min-w-[90%]
          lg:min-h-[560px]
          lg:grid-cols-[44%_56%]
          lg:gap-5
          lg:px-0 lg:py-0

          xl:min-h-[620px]
        "
      >
        {/* =====================================
            LEFT LABORATORY IMAGE
        ===================================== */}
        <div
          className="
            relative h-[260px]
            min-w-0 overflow-hidden
            rounded-[14px]
            bg-[#DDECF7]

            sm:h-[340px]
            md:h-[420px]

            lg:ml-[24px]
            lg:h-[505px]
            lg:rounded-[15px]

            xl:ml-[30px]
            xl:h-[530px]
          "
        >
          <img
            src={laboratoryImage}
            alt="Laboratory vials and a gloved specialist inspecting a pharmaceutical sample"
            loading="lazy"
            decoding="async"
            className="
              h-full w-full
              object-cover
              object-[center_48%]
            "
          />
        </div>

        {/* =====================================
            RIGHT CONTENT
        ===================================== */}
        <div
          className="
            relative z-10
            min-w-0
            px-0

            lg:-ml-[12px]
            lg:py-12
            lg:pl-[36px]
            lg:pr-[30px]

            xl:pl-[46px]
            xl:pr-[40px]
          "
        >
          {/* EYEBROW */}
          <p
            className="
              text-[12px]
              font-extrabold
              uppercase
              tracking-[0.12em]
              text-[#102348]

              sm:text-[13px]
            "
          >
            Overview
          </p>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[9px] block
              h-[3px] w-[58px]
              bg-[#ff6f61]
            "
          />

          {/* HEADING */}
          <h2
            id="regulatory-framework-heading"
            className="
              mt-[14px]
              max-w-[680px]
              font-serif
              text-[clamp(31px,3.25vw,47px)]
              font-bold
              leading-[1.1]
              tracking-[-0.035em]
              text-[#081A42]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Our Regulatory Framework
          </h2>

          {/* SECOND UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[13px] block
              h-[3px] w-[52px]
              bg-[#ff6f61]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[15px]
              max-w-[650px]
              text-[14px]
              leading-[1.65]
              text-[#2A3C56]

              sm:text-[16px]
              lg:text-[15px]
              xl:text-[17px]
            "
          >
            We adhere to all applicable national and international regulatory
            requirements to ensure the quality, safety and legality of our
            pharmaceutical exports.
          </p>

          {/* =====================================
              THREE REGULATORY CARDS
          ===================================== */}
          <div
            className="
              mt-6 grid
              grid-cols-1
              gap-3

              min-[460px]:grid-cols-3

              sm:gap-4

              lg:mt-7
              lg:gap-3

              xl:gap-4
            "
          >
            {principles.map(({ Icon, title, description }) => (
              <article
                key={title}
                className="
                    flex min-w-0
                    flex-col items-center

                    rounded-[13px]
                    border border-white/90
                    bg-white/90

                    px-3 py-6
                    text-center

                    shadow-[0_6px_16px_rgba(33,79,121,0.10)]

                    sm:min-h-[180px]
                    sm:justify-center
                    sm:px-3

                    lg:min-h-[193px]

                    xl:min-h-[206px]
                  "
              >
                {/* ICON */}
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.8}
                  className="
                      mb-[13px]
                      h-[35px] w-[35px]
                      shrink-0
                      text-[#ff6f61]

                      sm:h-[39px]
                      sm:w-[39px]
                    "
                />

                {/* CARD HEADING */}
                <h3
                  className="
                      text-[15px]
                      font-extrabold
                      leading-[1.25]
                      text-[#0C1F47]

                      sm:text-[14px]
                      lg:text-[14px]
                      xl:text-[17px]
                    "
                >
                  {title}
                </h3>

                {/* CARD DESCRIPTION */}
                <p
                  className="
                      mt-[9px]
                      max-w-[195px]
                      text-[12px]
                      leading-[1.45]
                      text-[#32425A]

                      xl:text-[14px]
                    "
                >
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
