import {
  FileText,
  FlaskConical,
  Globe2,
  Package,
  ScrollText,
  ShieldCheck,
} from "lucide-react";

import documentationImage from "../assets/export-documentation.webp";

// =====================================
// DOCUMENTATION ITEMS
// =====================================
const documentationItems = [
  {
    icon: FlaskConical,
    title: "Certificate of Analysis (COA)",
    description: "Batch-wise quality assurance and test reports.",
  },
  {
    icon: FileText,
    title: "Commercial Invoice",
    description: "Product, quantity and value details for import.",
  },
  {
    icon: Package,
    title: "Packing List",
    description: "Detailed product and packaging information.",
  },
  {
    icon: ShieldCheck,
    title: "MSDS (Material Safety Data Sheet)",
    description: "Safety, handling and storage information.",
  },
  {
    icon: ScrollText,
    title: "Shipping Bill",
    description: "Official export document as per Indian regulations.",
  },
  {
    icon: Globe2,
    title: "Certificate Support & Market-Specific Documents",
    description:
      "Additional documents as per the importing country's requirements (e.g. Free Sale Certificate, etc.).",
  },
];

// =====================================
// THIRD SECTION
// =====================================
export default function ExportDocumentation() {
  return (
    <section
      id="export-documentation"
      aria-labelledby="export-documentation-title"
      className="
        w-full overflow-hidden
        bg-[#F8FBFE] text-[#0B1E45]
      "
    >
      <div
        className="
          mx-auto grid w-full
          grid-cols-1

          lg:min-h-[560px]
          lg:grid-cols-[48%_52%]
        "
      >
        {/* LEFT IMAGE */}
        <div
          className="
            relative h-[275px]
            overflow-hidden bg-[#E5EFF7]

            sm:h-[380px]
            md:h-[440px]

            lg:h-full
            lg:min-h-[560px]
            lg:rounded-r-[15px]
          "
        >
          <img
            src={documentationImage}
            alt="Export documentation files, regulatory compliance records, quality certificates and globe"
            loading="lazy"
            decoding="async"
            className="
              absolute inset-0
              h-full w-full
              object-cover object-center
            "
          />
        </div>

        {/* RIGHT CONTENT */}
        <div
          className="
            flex min-w-0 flex-col
            justify-center
            px-5 py-10

            sm:px-10 sm:py-12
            md:px-12

            lg:px-[clamp(30px,4vw,65px)]
            lg:py-[48px]

            xl:px-[90px]
          "
        >
          {/* EYEBROW */}
          <p
            className="
              text-[11px] font-extrabold
              uppercase tracking-[0.12em]
              text-[#102A54]
              sm:text-[12px]
            "
          >
            Documentation &amp; Compliance
          </p>

          <span
            aria-hidden="true"
            className="
              mt-[9px] block h-[3px]
              w-[52px] bg-[#F47B14]
            "
          />

          {/* HEADING */}
          <h2
            id="export-documentation-title"
            className="
              mt-[13px] max-w-[665px]
              font-serif
              text-[clamp(30px,3vw,46px)]
              font-bold leading-[1.1]
              tracking-[-0.035em]
              text-[#081A41]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Complete Documentation &amp; Regulatory Support
          </h2>

          <span
            aria-hidden="true"
            className="
              mt-[13px] block
              h-[3px] w-[48px]
              bg-[#F47B14]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[15px] max-w-[610px]
              text-[13px] leading-[1.6]
              text-[#2E3B4D]

              sm:text-[15px]
              lg:text-[14px]
              xl:text-[16px]
            "
          >
            We ensure all exports meet the required international standards with
            accurate, timely and market-specific documentation.
          </p>

          {/* SIX INFORMATION CARDS */}
          <div
            className="
              mt-[23px]
              grid grid-cols-1
              gap-[10px]

              sm:grid-cols-2
              sm:gap-[12px]

              lg:mt-[28px]
            "
          >
            {documentationItems.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="
                    flex min-h-[98px]
                    min-w-0 items-start
                    gap-[11px]

                    rounded-[12px]
                    border border-[#E7EDF6]
                    bg-white

                    px-[13px] py-[16px]
                    shadow-[0_4px_14px_rgba(17,48,82,0.07)]

                    sm:px-[14px]
                    lg:min-h-[105px]

                    xl:gap-[13px]
                    xl:px-[17px]
                  "
              >
                <Icon
                  size={28}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                      mt-[2px]
                      h-[27px] w-[27px]
                      shrink-0
                      text-[#F47B14]

                      xl:h-[30px]
                      xl:w-[30px]
                    "
                />

                <div className="min-w-0">
                  <h3
                    className="
                        text-[12px] font-extrabold
                        leading-[1.25]
                        text-[#0B1E45]

                        sm:text-[13px]
                        lg:text-[12px]
                        xl:text-[14px]
                      "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                        mt-[5px]
                        text-[11px]
                        leading-[1.45]
                        text-[#435167]

                        sm:text-[12px]
                        lg:text-[11px]
                        xl:text-[12px]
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
