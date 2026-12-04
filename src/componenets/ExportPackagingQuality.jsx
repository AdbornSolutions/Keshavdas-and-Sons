import {
  Barcode,
  ClipboardCheck,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";

import packagingImage from "../assets/export-packaging-quality.webp";

// =====================================
// QUALITY ASSURANCE DATA
// =====================================

const assuranceItems = [
  {
    Icon: PackageCheck,
    title: "Export-Grade Packaging",
    description: "Robust and compliant packaging for long-distance transit.",
  },
  {
    Icon: LockKeyhole,
    title: "Tamper-Safe Handling",
    description: "Secure, sealed and integrity-protected packing.",
  },
  {
    Icon: Barcode,
    title: "Batch Traceability",
    description: "Full batch details for transparency and recall readiness.",
  },
  {
    Icon: ShieldCheck,
    title: "Quality Checks",
    description: "Multi-level quality verification before dispatch.",
  },
  {
    Icon: ClipboardCheck,
    title: "Labeling Accuracy",
    description:
      "Clear, compliant and market-specific labeling as per regulations.",
  },
];

// =====================================
// FOURTH SECTION
// =====================================

export default function ExportPackagingQuality() {
  return (
    <section
      id="export-packaging-quality"
      aria-labelledby="export-packaging-title"
      className="
        w-full overflow-hidden
        bg-[#F8FBFE]
        text-[#0B1E45]
      "
    >
      <div
        className="
          mx-auto grid w-full
          grid-cols-1
          items-center

          lg:min-h-[550px]
          lg:grid-cols-2
        "
      >
        {/* =====================================
            LEFT CONTENT
        ===================================== */}

        <div
          className="
            order-2 flex min-w-0
            flex-col justify-center

            px-5 py-10

            sm:px-10 sm:py-12
            md:px-14

            lg:order-1
            lg:px-[clamp(36px,4.5vw,74px)]
            lg:py-12

            xl:px-[82px]
          "
        >
          {/* EYEBROW */}
          <p
            className="
              text-[11px]
              font-extrabold uppercase
              tracking-[0.13em]
              text-[#102750]

              sm:text-[12px]
            "
          >
            Packaging &amp; Quality Assurance
          </p>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[9px] block
              h-[3px] w-[54px]
              bg-[#ff6f61]
            "
          />

          {/* MAIN HEADING */}
          <h2
            id="export-packaging-title"
            className="
              mt-4 max-w-[590px]
              font-serif
              text-[clamp(33px,3.1vw,48px)]
              font-bold leading-[1.08]
              tracking-[-0.035em]
              text-[#081A41]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Secure Packaging.
            <br />
            Assured Quality.
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-[16px] max-w-[590px]
              text-[14px] leading-[1.6]
              text-[#324156]

              sm:text-[16px]
              lg:text-[15px]
              xl:text-[17px]
            "
          >
            We follow stringent quality and packaging standards to ensure that
            our pharmaceutical products reach you in perfect condition, wherever
            you are.
          </p>

          {/* =====================================
              QUALITY ASSURANCE LIST
          ===================================== */}
          <ul
            className="
              mt-[23px] flex flex-col
              gap-[17px]

              sm:gap-[19px]
              lg:mt-[25px]
            "
          >
            {assuranceItems.map(({ Icon, title, description }) => (
              <li
                key={title}
                className="
                    flex items-start
                    gap-[14px]
                  "
              >
                {/* ICON */}
                <span
                  className="
                      flex h-[37px] w-[37px]
                      shrink-0
                      items-center justify-center

                      rounded-[8px]
                      bg-[#FFF3EA]
                      text-[#ff6f61]
                    "
                >
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>

                {/* ITEM CONTENT */}
                <div className="min-w-0 pt-[1px]">
                  <h3
                    className="
                        text-[14px]
                        font-extrabold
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
                        max-w-[520px]
                        text-[12px]
                        leading-[1.45]
                        text-[#465266]

                        sm:text-[13px]
                        xl:text-[14px]
                      "
                  >
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* =====================================
            RIGHT WAREHOUSE IMAGE
        ===================================== */}

        <div
          className="
            order-1 relative
            h-[280px] w-full
            overflow-hidden
            bg-[#E6EEF4]

            sm:h-[400px]
            md:h-[460px]

            lg:order-2
            lg:h-full
            lg:min-h-[550px]
            lg:rounded-l-[15px]
          "
        >
          <img
            src={packagingImage}
            alt="Pharmaceutical export cartons being checked by a quality inspector in a warehouse"
            loading="lazy"
            decoding="async"
            className="
              absolute inset-0
              h-full w-full
              object-cover object-center
            "
          />
        </div>
      </div>
    </section>
  );
}
