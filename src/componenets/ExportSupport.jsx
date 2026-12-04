import { FileText, Headset, ShieldCheck, UsersRound } from "lucide-react";

import supportImage from "../assets/export-support-meeting.webp";

// =====================================
// EXPORT SUPPORT SERVICES
// =====================================
const supportServices = [
  {
    icon: UsersRound,
    title: "Buyer Communication",
    description: "Clear, prompt and proactive updates at every stage.",
  },
  {
    icon: FileText,
    title: "Documentation Support",
    description: "Assistance with all export and market-specific documents.",
  },
  {
    icon: ShieldCheck,
    title: "Customs Assistance",
    description: "Guidance and coordination for smooth customs clearance.",
  },
  {
    icon: Headset,
    title: "Post-Shipment Coordination",
    description:
      "Support until the product is successfully delivered at your end.",
  },
];

// =====================================
// SIXTH SECTION
// =====================================
export default function ExportSupport() {
  return (
    <section
      id="export-support"
      aria-labelledby="export-support-title"
      className="
        w-full overflow-hidden
        bg-[#F8FBFE]
        text-[#091C43]
      "
    >
      <div
        className="
          mx-auto grid w-full
          grid-cols-1
          items-stretch

          lg:min-h-[550px]
          lg:grid-cols-[48%_52%]

          xl:min-h-[570px]
        "
      >
        {/* =====================================
            LEFT SIDE - MEETING IMAGE
        ===================================== */}
        <div
          className="
            relative h-[260px]
            overflow-hidden
            bg-[#DFEAF4]

            sm:h-[365px]
            md:h-[440px]

            lg:h-full
            lg:min-h-[550px]
            lg:rounded-r-[14px]

            xl:min-h-[570px]
          "
        >
          <img
            src={supportImage}
            alt="International export support team discussing pharmaceutical sourcing and shipping requirements"
            loading="lazy"
            decoding="async"
            className="
              absolute inset-0
              h-full w-full
              object-cover object-center
            "
          />
        </div>

        {/* =====================================
            RIGHT SIDE - CONTENT
        ===================================== */}
        <div
          className="
            flex min-w-0 flex-col
            justify-center

            px-5 py-10

            sm:px-10 sm:py-12
            md:px-14

            lg:px-[clamp(30px,4vw,68px)]
            lg:py-12

            xl:px-[75px]
          "
        >
          {/* EYEBROW */}
          <p
            className="
              text-[11px] font-extrabold
              uppercase tracking-[0.13em]
              text-[#102750]
              sm:text-[12px]
            "
          >
            Global Support
          </p>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[9px] block
              h-[3px] w-[57px]
              bg-[#ff6f61]
            "
          />

          {/* MAIN HEADING */}
          <h2
            id="export-support-title"
            className="
              mt-[15px]
              font-serif
              text-[clamp(32px,3.15vw,47px)]
              font-bold
              leading-[1.1]
              tracking-[-0.035em]
              text-[#081A41]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Support at Every Stage
          </h2>

          {/* SECOND ORANGE LINE */}
          <span
            aria-hidden="true"
            className="
              mt-[12px] block
              h-[3px] w-[48px]
              bg-[#ff6f61]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[15px]
              max-w-[620px]
              text-[14px] leading-[1.6]
              text-[#2F4056]

              sm:text-[16px]
              lg:text-[15px]
              xl:text-[17px]
            "
          >
            A dedicated and responsive team that works with you throughout the
            export process, ensuring a smooth and hassle-free experience.
          </p>

          {/* =====================================
              FOUR SUPPORT SERVICES
          ===================================== */}
          <div
            className="
              mt-[24px]
              flex flex-col
              gap-[11px]

              sm:mt-[29px]
              lg:gap-[12px]
            "
          >
            {supportServices.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="
                    flex min-w-0
                    items-start
                    gap-[13px]

                    rounded-[11px]
                    border border-[#EDF1F5]
                    bg-white/90

                    px-[13px] py-[13px]

                    shadow-[0_3px_12px_rgba(23,56,93,0.065)]

                    sm:px-[17px]
                    lg:py-[12px]
                  "
              >
                {/* ICON */}
                <span
                  className="
                      flex h-[37px] w-[37px]
                      shrink-0
                      items-center justify-center

                      rounded-[9px]
                      bg-[#FFF3E9]
                      text-[#ff6f61]

                      sm:h-[42px] sm:w-[42px]
                    "
                >
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>

                {/* SERVICE CONTENT */}
                <div className="min-w-0 pt-[1px]">
                  <h3
                    className="
                        text-[14px] font-extrabold
                        leading-[1.25]
                        text-[#0B1E45]

                        sm:text-[15px]
                        xl:text-[16px]
                      "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                        mt-[4px]
                        text-[12px] leading-[1.45]
                        text-[#405068]

                        sm:text-[13px]
                        xl:text-[14px]
                      "
                  >
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
