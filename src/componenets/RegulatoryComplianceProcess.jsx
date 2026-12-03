import {
  BadgeCheck,
  ChevronRight,
  ClipboardCheck,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";

import approvalImage from "../assets/regulatory-compliance-approval.webp";

// =====================================
// COMPLIANCE PROCESS DATA
// =====================================

const complianceSteps = [
  {
    number: 1,
    Icon: Search,
    title: "Regulatory Review",
    description: "Understand market and country-specific requirements.",
  },
  {
    number: 2,
    Icon: ClipboardCheck,
    title: "Documentation Preparation",
    description: "Compile and verify all required export documents.",
  },
  {
    number: 3,
    Icon: ShieldCheck,
    title: "Compliance Verification",
    description:
      "Ensure adherence to international quality and safety standards.",
  },
  {
    number: 4,
    Icon: BadgeCheck,
    title: "Approvals & Clearance",
    description: "Obtain necessary regulatory approvals and clearances.",
  },
  {
    number: 5,
    Icon: Truck,
    title: "Export Readiness",
    description: "Finalize compliance and release for shipment.",
  },
];

// =====================================
// FOURTH SECTION
// =====================================

export default function RegulatoryComplianceProcess() {
  return (
    <section
      id="compliance-process"
      aria-labelledby="compliance-process-heading"
      className="
        relative isolate w-full overflow-hidden
        bg-gradient-to-b
        from-[#F7FBFF]
        via-[#EFF7FE]
        to-[#E1F2FD]
        text-[#081A40]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          mx-auto w-full max-w-[1440px]
          lg:min-w-[90%]
          px-4 pb-12 pt-10

          sm:px-8 sm:pt-12
          md:px-12

          lg:min-h-[570px]
          lg:pb-[52px]
          lg:pt-[43px]
        "
      >
        {/* =====================================
            TOP IMAGE AND HEADING
        ===================================== */}
        <div
          className="
            grid grid-cols-1 items-start gap-7

            md:grid-cols-[46%_54%]
            md:gap-0

            lg:min-h-[275px]
          "
        >
          {/* APPROVAL IMAGE */}
          <div
            className="
              relative h-[420px]
              overflow-hidden
              rounded-[13px]
              bg-[#D8E6F0]
            "
          >
            <img
              src={approvalImage}
              alt="Regulatory approval stamped on export documentation"
              loading="lazy"
              decoding="async"
              className="
                h-full w-full
                object-cover object-center
              "
            />
          </div>

          {/* RIGHT TEXT CONTENT */}
          <div
            className="
              min-w-0

              md:pl-8
              lg:pl-12 lg:pt-2
              xl:pl-14
            "
          >
            {/* EYEBROW */}
            <p
              className="
                text-[11px] font-extrabold
                uppercase tracking-[0.13em]
                text-[#132A53]

                sm:text-[12px]
              "
            >
              Compliance Process
            </p>

            {/* ORANGE LINE */}
            <span
              aria-hidden="true"
              className="
                mt-[10px] block
                h-[3px] w-[58px]
                bg-[#F58220]
              "
            />

            {/* HEADING */}
            <h2
              id="compliance-process-heading"
              className="
                mt-4 max-w-[680px]
                font-serif
                text-[clamp(31px,3.3vw,48px)]
                font-bold
                leading-[1.12]
                tracking-[-0.035em]
                text-[#071A40]
              "
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
              }}
            >
              Our Compliance Process
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-4 max-w-[620px]
                text-[14px] leading-[1.65]
                text-[#2F3D52]

                sm:text-[16px]
                lg:text-[17px]
              "
            >
              A structured approach to ensure every export meets the required
              regulatory and quality standards.
            </p>
          </div>
        </div>

        {/* =====================================
            FIVE COMPLIANCE CARDS
        ===================================== */}
        <ol
          className="
            relative z-10
            mt-8 grid grid-cols-1
            gap-x-4 gap-y-5

            min-[480px]:grid-cols-2
            md:grid-cols-3

            lg:-mt-[40px]
            lg:grid-cols-5
            lg:gap-x-4

            xl:gap-x-5
          "
        >
          {complianceSteps.map(
            ({ number, Icon, title, description }, index) => (
              <li key={number} className="relative min-w-0">
                <article
                  className="
                    flex h-full min-h-[205px]
                    flex-col items-center

                    rounded-[13px]
                    border border-[#E6EFF7]
                    bg-white/95

                    px-4 pb-5 pt-6
                    text-center

                    shadow-[0_6px_16px_rgba(28,75,112,0.12)]

                    sm:min-h-[220px]

                    lg:min-h-[215px]
                    lg:px-3

                    xl:min-h-[230px]
                    xl:px-5
                  "
                >
                  {/* STEP ICON */}
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.85}
                    className="
                      mb-[11px]
                      h-[35px] w-[35px]
                      shrink-0
                      text-[#F47712]

                      sm:h-[39px] sm:w-[39px]
                    "
                  />

                  {/* CARD HEADING */}
                  <h3
                    className="
                      max-w-[205px]
                      text-[15px] font-extrabold
                      leading-[1.23]
                      text-[#081B40]

                      lg:text-[14px]
                      xl:text-[17px]
                    "
                  >
                    {title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className="
                      mt-[12px] max-w-[220px]
                      text-[12px] leading-[1.52]
                      text-[#35445A]

                      sm:text-[13px]
                      lg:text-[12px]
                      xl:text-[14px]
                    "
                  >
                    {description}
                  </p>
                </article>

                {/* CONNECTING ARROW */}
                {index < complianceSteps.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    strokeWidth={3}
                    className="
                      pointer-events-none
                      absolute -right-[22px]
                      top-1/2 z-20
                      hidden h-[27px] w-[27px]
                      -translate-y-1/2
                      text-[#F47712]

                      lg:block
                    "
                  />
                )}
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}
