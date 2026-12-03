import {
  BadgeCheck,
  FileText,
  FlaskConical,
  Package,
  Ship,
} from "lucide-react";

import documentationVisual from "../assets/faq-regulatory-documentation.webp";

// =====================================
// DOCUMENTATION FAQ DATA
// =====================================

const documentationFAQs = [
  {
    Icon: FlaskConical,
    title: "Do you provide a Certificate of Analysis (COA)?",
    answer:
      "Yes, we provide a COA with each export shipment, issued from our approved manufacturing facility.",
  },
  {
    Icon: FileText,
    title: "Do you provide an MSDS?",
    answer:
      "Yes, an MSDS (Material Safety Data Sheet) can be provided for applicable products upon request.",
  },
  {
    Icon: Package,
    title: "Do you provide a Packing List?",
    answer:
      "Yes, a detailed Packing List is provided with every shipment, including product, quantity, batch, and packing details.",
  },
  {
    Icon: FileText,
    title: "Do you issue a Commercial Invoice?",
    answer:
      "Yes, we provide a Commercial Invoice as per international trade and regulatory requirements.",
  },
  {
    Icon: Ship,
    title: "Do you provide a Shipping Bill?",
    answer:
      "A Shipping Bill (or Bill of Export) is provided for export shipments as per applicable export regulations.",
  },
  {
    Icon: BadgeCheck,
    title: "Can you support market-specific requirements?",
    answer:
      "Yes, we can support additional documentation and compliance requirements based on the regulations of your target market or country.",
  },
];

// =====================================
// FIFTH FAQ SECTION
// =====================================

export default function FAQDocumentation() {
  return (
    <section
      id="documentation-questions"
      aria-labelledby="faq-documentation-title"
      className="
        relative isolate w-full overflow-hidden
        bg-[linear-gradient(110deg,#F2F9FE_0%,#E9F5FD_62%,#E6F3FC_100%)]
        text-[#0A1D43]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          relative mx-auto grid w-full
          grid-cols-1 items-center

          lg:min-h-[550px]
          lg:grid-cols-[69%_31%]

          xl:min-h-[580px]
        "
      >
        {/* =====================================
            LEFT CONTENT
        ===================================== */}
        <div
          className="
            relative z-10 min-w-0

            px-5 py-11
            sm:px-10 sm:py-14

            lg:py-[58px]
            lg:pl-[72px]
            lg:pr-0

            xl:pl-[86px]
          "
        >
          {/* HEADING */}
          <h2
            id="faq-documentation-title"
            className="
              max-w-[830px]
              text-[clamp(29px,3.1vw,44px)]
              font-extrabold
              leading-[1.13]
              tracking-[-0.035em]
              text-[#081B42]
            "
          >
            Documentation &amp; Compliance Questions
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[13px] block
              h-[3px] w-[60px]
              bg-[#F58220]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[15px] max-w-[770px]
              text-[14px] leading-[1.65]
              text-[#34445A]

              sm:text-[16px]
              lg:text-[15px]
              xl:text-[17px]
            "
          >
            Find answers to common questions about export documentation, product
            registration, and regulatory compliance for different markets.
          </p>

          {/* =====================================
              SIX DOCUMENTATION CARDS
          ===================================== */}
          <div
            className="
              mt-[26px] grid
              grid-cols-1 gap-[13px]

              sm:grid-cols-2

              lg:grid-cols-3
              lg:gap-[14px]

              xl:mt-[30px]
              xl:gap-[17px]
            "
          >
            {documentationFAQs.map(({ Icon, title, answer }) => (
              <article
                key={title}
                className="
                    flex min-h-[160px]
                    min-w-0 flex-col

                    rounded-[11px]
                    border border-[#E6EDF5]
                    bg-white/95

                    px-[14px] pb-[17px] pt-[16px]

                    shadow-[0_5px_15px_rgba(29,66,103,0.10)]

                    sm:min-h-[175px]

                    lg:min-h-[180px]
                    lg:px-[12px]

                    xl:min-h-[185px]
                    xl:px-[17px]
                  "
              >
                {/* ICON AND QUESTION */}
                <div className="flex items-start gap-[9px]">
                  <Icon
                    aria-hidden="true"
                    size={25}
                    strokeWidth={1.85}
                    className="
                        mt-[1px]
                        h-[25px] w-[25px]
                        shrink-0
                        text-[#F47A14]

                        xl:h-[28px]
                        xl:w-[28px]
                      "
                  />

                  <h3
                    className="
                        min-w-0
                        text-[12px]
                        font-extrabold
                        leading-[1.3]
                        text-[#081C41]

                        sm:text-[13px]
                        lg:text-[12px]
                        xl:text-[14px]
                      "
                  >
                    {title}
                  </h3>
                </div>

                {/* ANSWER */}
                <p
                  className="
                      mt-[11px]
                      text-[12px]
                      leading-[1.55]
                      text-[#36465B]

                      sm:text-[13px]
                      lg:text-[11px]
                      xl:text-[13px]
                    "
                >
                  {answer}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* =====================================
            RIGHT COMPLIANCE IMAGE
        ===================================== */}
        <div
          className="
            relative h-[290px]
            min-w-0 overflow-hidden
            bg-[#DCEAF4]

            sm:h-[390px]
            md:h-[450px]

            lg:h-full
            lg:min-h-[550px]

            xl:min-h-[580px]
          "
        >
          <img
            src={documentationVisual}
            alt="Regulatory compliance checklist with pharmaceutical vials and export documents"
            loading="lazy"
            decoding="async"
            className="
              absolute inset-0
              h-full w-full
              object-cover
              object-[center_45%]
            "
          />

          {/* IMAGE BLENDING */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-y-0 left-0
              hidden w-[18%]
              bg-gradient-to-r
              from-[#E9F5FD]/75
              to-transparent
              lg:block
            "
          />
        </div>
      </div>
    </section>
  );
}
