
import {
  FileText,
  ShieldCheck,
  PackageCheck,
  Globe2,
} from "lucide-react";

// =====================================
// REQUIREMENT DATA
// =====================================
const requirements = [
  {
    icon: FileText,
    title: "Product Documentation",
    description:
      "COA, MSDS and other required export documents.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Checks",
    description:
      "Batch-wise quality verification and compliance.",
  },
  {
    icon: PackageCheck,
    title: "Packaging Standards",
    description:
      "Secure, export-grade packaging for global transit.",
  },
  {
    icon: Globe2,
    title: "Market-Specific Support",
    description:
      "Guidance on regulatory and labeling requirements for different countries.",
  },
];

// =====================================
// FIFTH SECTION
// =====================================
export default function InternationalRequirements() {
  return (
    <section
      id="international-requirements"
      aria-labelledby="international-requirements-heading"
      className="
        w-full overflow-hidden
        bg-[#EAF6FF]
        text-[#0B1B43]
      "
    >
      <div
        className="
          mx-auto grid w-full
          max-w-[1440px]
          lg:min-w-[90%]
          grid-cols-1 items-center
          gap-8
          px-5 py-12

          sm:px-10 sm:py-14
          md:gap-10

          lg:min-h-[520px]
          lg:grid-cols-[1fr_1fr]
          lg:gap-0
          lg:px-[72px]
          lg:py-[65px]

          xl:min-h-[550px]
          xl:px-[86px]
        "
      >
        {/* =====================================
            RIGHT CONTENT
            HEADING & DESCRIPTION
        ===================================== */}
        <div
          className="
            order-1 min-w-0

            lg:order-2
            lg:border-l
            lg:border-[#D5E4F1]
            lg:py-6
            lg:pl-[clamp(34px,4.5vw,78px)]
          "
        >
          <h2
            id="international-requirements-heading"
            className="
              font-serif
              text-[clamp(31px,3.1vw,46px)]
              font-bold
              leading-[1.12]
              tracking-[-0.035em]
              text-[#091B42]
            "
          >
            Prepared for International Requirements
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-4 block
              h-[3px] w-[60px]
              bg-[#ff6f61]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-5 max-w-[510px]
              text-[15px]
              leading-[1.7]
              text-[#31415A]

              sm:text-[16px]
              xl:text-[18px]
            "
          >
            Export-ready processes and documentation that meet
            global regulatory and market requirements, ensuring
            a smooth and compliant supply experience.
          </p>
        </div>

        {/* =====================================
            LEFT CONTENT
            FOUR REQUIREMENT HIGHLIGHTS
        ===================================== */}
        <div
          className="
            order-2 grid min-w-0
            grid-cols-1
            gap-x-6 gap-y-8

            sm:grid-cols-2
            sm:gap-x-7
            sm:gap-y-10

            lg:order-1
            lg:pr-[clamp(28px,3.5vw,62px)]
          "
        >
          {requirements.map(
            ({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="
                  flex min-w-0
                  items-start
                  gap-3
                  sm:gap-4
                "
              >
                {/* ICON */}
                <div
                  className="
                    flex h-[44px] w-[44px]
                    shrink-0
                    items-center justify-center
                    rounded-[12px]
                    bg-white/75
                    text-[#ff6f61]
                    shadow-[0_3px_12px_rgba(28,80,128,0.04)]

                    sm:h-[48px] sm:w-[48px]
                  "
                >
                  <Icon
                    aria-hidden="true"
                    size={29}
                    strokeWidth={1.8}
                  />
                </div>

                {/* INFORMATION */}
                <div className="min-w-0 pt-[2px]">
                  <h3
                    className="
                      text-[15px]
                      font-bold
                      leading-[1.3]
                      text-[#091B42]

                      sm:text-[16px]
                      lg:text-[15px]
                      xl:text-[17px]
                    "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      mt-[7px]
                      text-[13px]
                      leading-[1.55]
                      text-[#34445B]

                      sm:text-[14px]
                      lg:text-[13px]
                      xl:text-[14px]
                    "
                  >
                    {description}
                  </p>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
