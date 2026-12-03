import {
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  MessageCircleMore,
  Package,
  Pill,
  Ship,
} from "lucide-react";

// =====================================
// EXPORT PROCESS DATA
// =====================================
const steps = [
  {
    number: "1",
    icon: MessageCircleMore,
    title: "Inquiry & Requirement Analysis",
    description:
      "Understand your market needs, product range and regulatory expectations.",
  },
  {
    number: "2",
    icon: Pill,
    title: "Product Selection",
    description:
      "Recommend suitable, compliant products from our wide portfolio.",
  },
  {
    number: "3",
    icon: FileCheck2,
    title: "Documentation & Compliance",
    description:
      "Prepare all required export documents and ensure regulatory compliance.",
  },
  {
    number: "4",
    icon: ClipboardCheck,
    title: "Order Confirmation",
    description:
      "Finalize product details, quantities, pricing and shipment schedule.",
  },
  {
    number: "5",
    icon: Package,
    title: "Packaging & Dispatch",
    description: "Export-grade packaging, quality checks and secure dispatch.",
  },
  {
    number: "6",
    icon: Ship,
    title: "Shipment & Delivery",
    description:
      "Coordinate logistics and ensure timely, safe delivery to your location.",
  },
];

// =====================================
// SECOND SECTION
// =====================================
export default function ExportProcessSteps() {
  return (
    <section
      id="export-process-steps"
      aria-labelledby="export-process-steps-heading"
      className="
        relative isolate w-full overflow-hidden
        bg-[linear-gradient(180deg,#F0F7FE_0%,#EAF5FF_74%,#E0EFFB_100%)]
        text-[#0B1D42]
      "
    >
      <div
        className="
          mx-auto flex w-full max-w-[1440px]
          flex-col justify-center

          px-4 py-12
          sm:px-8 sm:py-14

          lg:min-w-[90%]
          lg:min-h-[560px]
          lg:px-12 lg:py-16

          xl:px-[54px]
        "
      >
        {/* =====================================
            HEADING
        ===================================== */}
        <div
          className="
            mx-auto flex w-full max-w-[900px]
            flex-col items-center text-center
          "
        >
          <h2
            id="export-process-steps-heading"
            className="
              font-serif
              text-[clamp(30px,3.2vw,47px)]
              font-bold
              leading-[1.12]
              tracking-[-0.035em]
              text-[#071A40]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            How Our Export Process Works
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[13px] h-[3px] w-[61px]
              bg-[#FA7916]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[18px] max-w-[770px]
              text-[14px] leading-[1.65]
              text-[#34445A]
              sm:text-[16px]
              lg:text-[17px]
            "
          >
            A structured and transparent process that ensures your
            pharmaceutical requirements are handled efficiently — from initial
            inquiry to final delivery.
          </p>
        </div>

        {/* =====================================
            SIX EXPORT PROCESS CARDS
        ===================================== */}
        <ol
          className="
            mt-12 grid grid-cols-1
            gap-x-5 gap-y-10

            min-[460px]:grid-cols-2

            sm:gap-y-11
            md:grid-cols-3

            lg:mt-14

            xl:grid-cols-6
            xl:gap-x-3

            2xl:gap-x-4
          "
        >
          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <li key={number} className="relative flex min-w-0">
              <article
                className="
                    relative flex w-full
                    min-h-[225px]
                    flex-col items-center

                    rounded-[12px]
                    border border-[#E6ECF4]
                    bg-white/95

                    px-3 pb-5 pt-9
                    text-center

                    shadow-[0_5px_13px_rgba(40,76,119,0.11)]
                    transition-shadow duration-200

                    hover:shadow-[0_9px_24px_rgba(40,76,119,0.16)]

                    sm:px-4
                    xl:px-[10px]
                  "
              >
                {/* ORANGE STEP NUMBER */}
                <span
                  className="
                      absolute -top-[14px] left-1/2
                      flex h-[29px] w-[29px]
                      -translate-x-1/2
                      items-center justify-center

                      rounded-full
                      bg-[#FF7508]

                      text-[14px] font-bold
                      text-white

                      shadow-[0_3px_6px_rgba(241,102,8,0.17)]
                    "
                >
                  {number}
                </span>

                {/* NAVY ICON */}
                <Icon
                  aria-hidden="true"
                  size={38}
                  strokeWidth={1.65}
                  className="
                      mb-[14px]
                      shrink-0
                      text-[#10264C]
                    "
                />

                {/* CARD HEADING */}
                <h3
                  className="
                      min-h-[44px]
                      max-w-[180px]

                      text-[15px]
                      font-extrabold
                      leading-[1.25]
                      text-[#0C1F45]

                      sm:text-[16px]
                      xl:text-[14px]
                      2xl:text-[15px]
                    "
                >
                  {title}
                </h3>

                {/* CARD DESCRIPTION */}
                <p
                  className="
                      mt-3 max-w-[220px]
                      text-[12px]
                      leading-[1.48]
                      text-[#364358]

                      sm:text-[13px]
                      xl:text-[12px]
                    "
                >
                  {description}
                </p>
              </article>

              {/* CONNECTING ARROWS */}
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="
                      pointer-events-none
                      absolute -right-[17px] top-1/2
                      z-10 hidden
                      -translate-y-1/2
                      text-[#FA7916]
                      xl:block
                    "
                >
                  <ChevronRight size={25} strokeWidth={3} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
