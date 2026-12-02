import { FileText, Headset, Network, Truck } from "lucide-react";

import exportPortImage from "../assets/export-network-port.webp";

// =====================================
// EXPORT NETWORK SERVICES
// =====================================
const exportServices = [
  {
    icon: Network,
    title: "Efficient Coordination",
    description: "Seamless planning and order management.",
  },
  {
    icon: FileText,
    title: "Documentation Support",
    description: "Complete and accurate export documentation.",
  },
  {
    icon: Truck,
    title: "Timely Dispatch",
    description: "Well-planned logistics for on-schedule deliveries.",
  },
  {
    icon: Headset,
    title: "Buyer Assistance",
    description: "Responsive support from inquiry to post-shipment.",
  },
];

// =====================================
// FOURTH SECTION
// =====================================
export default function ReliableExportNetwork() {
  return (
    <section
      id="reliable-export-network"
      aria-labelledby="reliable-export-network-heading"
      className="
        w-full overflow-hidden
        bg-white text-[#0C1B42]
      "
    >
      {/* MAIN GRID */}
      <div
        className="
          mx-auto grid w-full
          grid-cols-1
          items-stretch

          lg:min-h-[530px]
          lg:grid-cols-[46%_54%]

          xl:min-h-[560px]
        "
      >
        {/* =====================================
            LEFT IMAGE
        ===================================== */}
        <div
          className="
            relative h-[260px]
            overflow-hidden
            bg-[#D8EAF5]

            sm:h-[355px]
            md:h-[430px]

            lg:h-full
            lg:min-h-[530px]
            lg:rounded-r-[16px]

            xl:min-h-[560px]
          "
        >
          <img
            src={exportPortImage}
            alt="Container cargo ship at an international port with loading cranes"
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
            RIGHT CONTENT
        ===================================== */}
        <div
          className="
            flex min-w-0
            flex-col justify-center

            px-5 py-10

            sm:px-10
            sm:py-12

            md:px-14

            lg:px-[clamp(28px,4vw,68px)]
            lg:py-[50px]

            xl:px-[70px]
          "
        >
          {/* HEADING */}
          <h2
            id="reliable-export-network-heading"
            className="
              font-serif
              text-[32px]
              font-bold
              leading-[1.12]
              tracking-[-0.035em]
              text-[#0A1940]

              sm:text-[39px]
              lg:text-[clamp(31px,3vw,45px)]
              xl:text-[46px]
            "
          >
            Reliable Export Network
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[13px]
              block h-[3px]
              w-[58px]
              bg-[#FF8317]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[19px]
              max-w-[620px]
              text-[14px]
              leading-[1.65]
              text-[#33415A]

              sm:text-[16px]
              lg:text-[15px]
              xl:text-[17px]
            "
          >
            A strong and efficient export framework that ensures smooth order
            execution, regulatory compliance, and on-time delivery to our global
            partners.
          </p>

          {/* =====================================
              FOUR SERVICE HIGHLIGHTS
          ===================================== */}
          <div
            className="
              mt-[30px]
              grid grid-cols-1

              gap-x-[24px]
              gap-y-[29px]

              sm:grid-cols-2
              sm:gap-x-[30px]

              lg:mt-[35px]
              lg:gap-x-[25px]
              lg:gap-y-[34px]

              xl:gap-x-[36px]
            "
          >
            {exportServices.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="
                    flex min-w-0
                    items-start
                    gap-[13px]
                  "
              >
                {/* ICON */}
                <Icon
                  aria-hidden="true"
                  size={32}
                  strokeWidth={1.7}
                  className="
                      mt-[2px]
                      h-[30px]
                      w-[30px]
                      shrink-0
                      text-[#F58A16]

                      sm:h-[33px]
                      sm:w-[33px]
                    "
                />

                {/* SERVICE DETAILS */}
                <div className="min-w-0">
                  <h3
                    className="
                        text-[15px]
                        font-bold
                        leading-[1.25]
                        text-[#0A1940]

                        sm:text-[16px]
                        lg:text-[14px]
                        xl:text-[17px]
                      "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                        mt-[7px]
                        text-[12px]
                        leading-[1.55]
                        text-[#3C4758]

                        sm:text-[13px]
                        lg:text-[12px]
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
