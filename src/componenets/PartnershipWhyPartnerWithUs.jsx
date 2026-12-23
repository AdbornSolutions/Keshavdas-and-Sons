import {
  Ban,
  Box,
  ChartNoAxesCombined,
  Globe2,
  Handshake,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

const benefits = [
  {
    id: 1,
    title: "No Stock Required",
    description:
      "Sell medicines without investing in or maintaining inventory.",
    icon: Box,
    secondaryIcon: Ban,
  },
  {
    id: 2,
    title: "Trusted Supplier",
    description:
      "Partner with an experienced and reliable pharmaceutical exporter.",
    icon: Handshake,
  },
  {
    id: 3,
    title: "Worldwide Shipping",
    description:
      "We pack and ship orders directly to your customers, globally.",
    icon: Globe2,
  },
  {
    id: 4,
    title: "Quality Medicines",
    description: "Access high-quality, compliant pharmaceutical products.",
    icon: ShieldCheck,
  },
  {
    id: 5,
    title: "Partner Support",
    description:
      "A dedicated team for business, regulatory, and operational assistance.",
    icon: UsersRound,
  },
  {
    id: 6,
    title: "Grow Your Business Easily",
    description:
      "Expand your product offering, reach new markets, and increase revenue with ease.",
    icon: ChartNoAxesCombined,
  },
];

export default function PartnershipWhyPartnerWithUs() {
  return (
    <section
      id="why-partner-with-us"
      className="
        relative w-full
        overflow-hidden
      "
    >
      {/* Subtle gradient background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
        "
      />

      <div
        className="
          relative z-10
          mx-auto flex w-full
          max-w-[1440px]
          lg:min-w-[90%]
          flex-col
          px-5 py-[45px]
          sm:px-8 sm:py-[60px]
          lg:px-[65px]
          xl:px-[78px]
        "
      >
        {/* SECTION HEADING */}
        <div className="flex flex-col items-center text-center">
          <h2
            className="
              font-serif
              text-[29px]
              font-bold
              leading-[1.2]
              tracking-[-0.6px]
              text-[#0B326A]
              sm:text-[35px]
              lg:text-[39px]
              xl:text-[42px]
            "
          >
            Why Choose Dropshipping with Us?
          </h2>

          {/* Orange underline */}
          <span
            className="
              mt-[12px]
              block h-[3px]
              w-[64px]
              bg-[#ff6f61]
            "
          />
        </div>

        {/* BENEFITS GRID */}
        <div
          className="
            mt-[38px]
            grid w-full
            grid-cols-2
            gap-y-[35px]
            sm:grid-cols-3
            lg:grid-cols-6
            lg:gap-y-0
            xl:mt-[42px]
          "
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const SecondaryIcon = benefit.secondaryIcon;

            return (
              <article
                key={benefit.id}
                className={`
                  group relative
                  flex min-w-0
                  flex-col items-center
                  px-[12px]
                  text-center
                  sm:px-[15px]
                  lg:px-[13px]
                  xl:px-[17px]

                  ${index !== 0 ? "lg:border-l lg:border-[#AAC6E5]" : ""}
                `}
              >
                {/* ICON */}
                <div
                  className="
                    relative
                    flex h-[60px] w-[60px]
                    items-center justify-center
                    text-[#075BA8]
                    sm:h-[65px] sm:w-[65px]
                    xl:h-[70px] xl:w-[70px]
                  "
                >
                  <Icon
                    strokeWidth={1.6}
                    className="
                      h-[44px] w-[44px]
                      transition-transform duration-300
                      group-hover:-translate-y-[3px]
                      sm:h-[50px] sm:w-[50px]
                      xl:h-[55px] xl:w-[55px]
                    "
                  />

                  {/* No Stock Required overlay */}
                  {SecondaryIcon && (
                    <SecondaryIcon
                      strokeWidth={2.3}
                      className="
                        absolute
                        bottom-0 right-0
                        h-[23px] w-[23px]
                        rounded-full
                        bg-white
                        text-[#FF790B]
                        sm:h-[26px] sm:w-[26px]
                        xl:h-[29px] xl:w-[29px]
                      "
                    />
                  )}
                </div>

                {/* TITLE */}
                <h3
                  className="
                    mt-[9px]
                    text-[14px]
                    font-bold
                    leading-[1.25]
                    tracking-[-0.2px]
                    text-[#0C2F65]
                    sm:text-[15px]
                    xl:mt-[11px]
                    xl:text-[17px]
                  "
                >
                  {benefit.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                    mt-[7px]
                    max-w-[190px]
                    text-[12px]
                    font-normal
                    leading-[1.45]
                    text-[#233C65]
                    sm:text-[13px]
                    xl:text-[14px]
                  "
                >
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
