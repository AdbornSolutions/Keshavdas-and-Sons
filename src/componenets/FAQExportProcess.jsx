import { useState } from "react";

import {
  Box,
  CalendarDays,
  ChevronDown,
  MapPin,
  PackageCheck,
  Plane,
  UsersRound,
} from "lucide-react";

import exportProcessImage from "../assets/faq-export-process.webp";

// =====================================
// FAQ DATA
// =====================================
const questions = [
  {
    icon: Box,
    question: "What is the minimum order quantity (MOQ)?",
    answer:
      "The minimum order quantity depends on the product, formulation, packaging and destination country. Share your product requirements with our team for an order-specific quotation.",
  },
  {
    icon: CalendarDays,
    question: "What are your typical lead times?",
    answer:
      "Lead times vary by product availability, order size, manufacturing schedules, required documentation and destination. We confirm the expected schedule when reviewing your order.",
  },
  {
    icon: Plane,
    question: "Which shipment modes do you offer?",
    answer:
      "Air and sea freight may be arranged depending on the product, quantity, destination, handling requirements and applicable shipping regulations.",
  },
  {
    icon: PackageCheck,
    question: "How are products packaged for export?",
    answer:
      "Packaging is selected according to the product's handling, protection, labeling and destination-market requirements. Specific packing details can be confirmed before dispatch.",
  },
  {
    icon: UsersRound,
    question: "Do you coordinate with freight forwarders or buyers directly?",
    answer:
      "Our team can coordinate documentation and shipment arrangements with the buyer and the appointed freight forwarder, according to the agreed order terms.",
  },
  {
    icon: MapPin,
    question: "Can I track the status of my export order?",
    answer:
      "You can request dispatch and shipment updates from our team. Tracking details, when available from the logistics provider, can be shared after shipment.",
  },
];

// =====================================
// FOURTH FAQ SECTION
// =====================================
export default function FAQExportProcess() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="export-process-faqs"
      aria-labelledby="export-process-faq-heading"
      className="
        w-full overflow-hidden
        bg-[#F8FBFE]
        text-[#0A1B40]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          mx-auto grid w-full
          max-w-[1440px]
          grid-cols-1
          items-stretch gap-7

          px-4 py-10

          sm:px-8 sm:py-12
          md:px-12

          lg:min-w-[90%]
          lg:min-h-[570px]
          lg:grid-cols-[45%_55%]
          lg:gap-5
          lg:px-[40px]
          lg:py-[42px]

          xl:min-h-[590px]
          xl:px-[54px]
        "
      >
        {/* =====================================
            LEFT IMAGE
        ===================================== */}
        <div
          className="
            relative h-auto
            overflow-hidden
            rounded-[13px]
            bg-[#DCEBF6]
            lg:rounded-[15px]
          "
        >
          <img
            src={exportProcessImage}
            alt="Pharmaceutical export containers and cartons at a shipping port with an airplane and cargo vessel"
            loading="lazy"
            decoding="async"
            className="
              absolute inset-0
              h-full w-full
              object-cover
              object-center
            "
          />
        </div>

        {/* =====================================
            RIGHT CONTENT
        ===================================== */}
        <div
          className="
            flex min-w-0 flex-col
            justify-center

            lg:pl-[34px]
            xl:pl-[44px]
          "
        >
          {/* HEADING */}
          <h2
            id="export-process-faq-heading"
            className="
              text-[clamp(29px,3.15vw,44px)]
              font-extrabold
              leading-[1.1]
              tracking-[-0.035em]
              text-[#0B2046]
            "
          >
            FAQs About Export Process
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[11px] block
              h-[3px] w-[57px]
              bg-[#ff6f61]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[15px]
              max-w-[650px]
              text-[14px]
              leading-[1.6]
              text-[#34445A]

              sm:text-[15px]
              xl:text-[16px]
            "
          >
            Get answers to common questions about our export process, from order
            requirements and lead times to shipment mode and tracking.
          </p>

          {/* =====================================
              FAQ ACCORDIONS
          ===================================== */}
          <div
            className="
              mt-[24px] flex flex-col
              gap-[9px]

              lg:mt-[25px]
            "
          >
            {questions.map(({ icon: Icon, question, answer }, index) => {
              const isOpen = openIndex === index;
              const answerId = `export-faq-answer-${index}`;

              return (
                <article
                  key={question}
                  className="
                      overflow-hidden
                      rounded-[10px]
                      border border-[#E4EBF2]
                      bg-white

                      shadow-[0_3px_10px_rgba(22,55,89,0.09)]
                    "
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="
                          flex min-h-[49px]
                          w-full items-center
                          gap-3
                          px-[13px] py-[10px]
                          text-left

                          transition-colors
                          hover:bg-[#F8FBFF]

                          focus-visible:outline-2
                          focus-visible:outline-[#F58220]

                          sm:min-h-[52px]
                          sm:px-[16px]

                          cursor-pointer
                        "
                    >
                      {/* QUESTION ICON */}
                      <Icon
                        aria-hidden="true"
                        size={21}
                        strokeWidth={1.8}
                        className="
                            h-[21px] w-[21px]
                            shrink-0
                            text-[#ff6f61]
                          "
                      />

                      {/* QUESTION TEXT */}
                      <span
                        className="
                            min-w-0 flex-1
                            text-[12px]
                            font-bold
                            leading-[1.35]
                            text-[#0B1F43]

                            sm:text-[14px]
                            xl:text-[15px]
                          "
                      >
                        {question}
                      </span>

                      {/* DROPDOWN CHEVRON */}
                      <ChevronDown
                        aria-hidden="true"
                        size={17}
                        className={`
                            shrink-0
                            text-[#182A46]
                            transition-transform duration-200
                            ${isOpen ? "rotate-180" : ""}
                          `}
                      />
                    </button>
                  </h3>

                  {/* EXPANDED ANSWER */}
                  {isOpen && (
                    <div
                      id={answerId}
                      className="
                          border-t border-[#EBF0F5]
                          px-[15px]
                          pb-[15px]
                          pt-[11px]

                          sm:pl-[50px]
                          sm:pr-[18px]
                        "
                    >
                      <p
                        className="
                            text-[12px]
                            leading-[1.65]
                            text-[#415066]

                            sm:text-[13px]
                            xl:text-[14px]
                          "
                      >
                        {answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
