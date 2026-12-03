import { CalendarDays, MapPinned, Plane, Ship } from "lucide-react";

import shippingMap from "../assets/export-shipping-map.webp";

// =====================================
// SHIPPING SERVICES
// =====================================

const services = [
  {
    icon: Plane,
    title: "Air Freight Support",
    description:
      "Fast and reliable air shipments for urgent and time-sensitive requirements.",
  },
  {
    icon: Ship,
    title: "Sea Freight Coordination",
    description: "Cost-effective sea shipments with trusted global partners.",
  },
  {
    icon: MapPinned,
    title: "Order Tracking",
    description: "Real-time updates on shipment status and estimated delivery.",
  },
  {
    icon: CalendarDays,
    title: "Timely Dispatch",
    description:
      "Well-planned schedules to ensure on-time shipment and delivery.",
  },
];

// =====================================
// FIFTH SECTION
// =====================================

export default function ExportShippingCoordination() {
  return (
    <section
      id="shipping-coordination"
      aria-labelledby="shipping-coordination-heading"
      className="
        relative isolate w-full overflow-hidden
        bg-[linear-gradient(180deg,#F0F8FF_0%,#E8F5FF_58%,#DDEFFC_100%)]
        text-[#0B1E45]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          relative mx-auto flex w-full
          flex-col
          px-5 pb-12 pt-12
          sm:px-10 sm:pb-14 sm:pt-14
          lg:min-h-[550px]
          lg:px-[72px]
          lg:pb-[56px]
          lg:pt-[62px]
          xl:min-h-[570px]
          xl:px-[86px]
        "
      >
        {/* =====================================
            DESKTOP WORLD MAP BACKGROUND
        ===================================== */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute right-0 top-0
            hidden h-[310px] w-[55%]
            lg:block
            xl:h-[330px]
          "
        >
          <img
            src={shippingMap}
            alt=""
            loading="lazy"
            decoding="async"
            className="
              h-full w-full
              object-contain object-right-top
            "
          />

          <div
            className="
              absolute inset-y-0 left-0
              w-[14%]
              bg-gradient-to-r
              from-[#F0F8FF] to-transparent
            "
          />
        </div>

        {/* =====================================
            LEFT SECTION CONTENT
        ===================================== */}
        <div
          className="
            relative z-10
            max-w-[680px]
            lg:max-w-[53%]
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
            Logistics &amp; Shipping
          </p>

          {/* UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[10px] block
              h-[3px] w-[58px]
              bg-[#F47B14]
            "
          />

          {/* HEADING */}
          <h2
            id="shipping-coordination-heading"
            className="
              mt-[16px]
              font-serif
              text-[clamp(32px,3.25vw,48px)]
              font-bold leading-[1.12]
              tracking-[-0.035em]
              text-[#081A41]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Reliable Shipping Coordination
          </h2>

          {/* ORANGE LINE */}
          <span
            aria-hidden="true"
            className="
              mt-[13px] block
              h-[3px] w-[52px]
              bg-[#F47B14]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[15px]
              max-w-[640px]
              text-[14px] leading-[1.65]
              text-[#324156]
              sm:text-[16px]
              xl:text-[17px]
            "
          >
            End-to-end logistics management for safe, efficient and
            cost-effective delivery of pharmaceutical products to global
            markets.
          </p>
        </div>

        {/* =====================================
            MOBILE / TABLET MAP IMAGE
        ===================================== */}
        <div
          className="
            relative z-0 mt-5
            w-full overflow-hidden
            rounded-[12px]
            lg:hidden
          "
        >
          <img
            src={shippingMap}
            alt="Illustration of a cargo vessel, flight and global shipping destinations"
            loading="lazy"
            decoding="async"
            className="
              block aspect-[1272/500]
              w-full object-contain
            "
          />
        </div>

        {/* =====================================
            FOUR SHIPPING SERVICE CARDS
        ===================================== */}
        <div
          className="
            relative z-10 mt-7
            grid grid-cols-1
            gap-4

            min-[500px]:grid-cols-2

            lg:mt-auto
            lg:grid-cols-4
            lg:gap-[17px]

            xl:gap-[20px]
          "
        >
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="
                  flex min-w-0 flex-col
                  rounded-[15px]
                  border border-[#E6EDF6]
                  bg-white/95

                  px-[19px]
                  pb-[24px]
                  pt-[22px]

                  shadow-[0_5px_16px_rgba(29,67,105,0.10)]

                  sm:min-h-[192px]
                  sm:px-[22px]

                  lg:min-h-[205px]
                  lg:px-[18px]

                  xl:px-[23px]
                "
            >
              {/* ICON */}
              <Icon
                aria-hidden="true"
                size={33}
                strokeWidth={1.8}
                className="
                    mb-[12px]
                    shrink-0
                    text-[#F47B14]
                  "
              />

              {/* CARD HEADING */}
              <h3
                className="
                    text-[16px]
                    font-extrabold
                    leading-[1.25]
                    text-[#091D45]

                    lg:text-[15px]
                    xl:text-[17px]
                  "
              >
                {title}
              </h3>

              {/* CARD DESCRIPTION */}
              <p
                className="
                    mt-[9px]
                    text-[13px]
                    leading-[1.55]
                    text-[#39485C]

                    lg:text-[12px]
                    xl:text-[14px]
                  "
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
