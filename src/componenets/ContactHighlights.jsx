import { Globe2, Handshake, Package } from "lucide-react";

const highlights = [
  {
    id: 1,
    title: "Product Enquiries",
    description: "Get details on our product range and availability.",
    icon: Package,
  },
  {
    id: 2,
    title: "Global Sourcing",
    description: "Source quality pharmaceutical products for your market.",
    icon: Globe2,
  },
  {
    id: 3,
    title: "Business Partnerships",
    description:
      "Explore long-term collaboration and distribution opportunities.",
    icon: Handshake,
  },
];

export default function ContactHighlights() {
  return (
    <section
      id="contact-highlights"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#EDF7FF]
      "
    >
      {/* SOFT BLUE BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[radial-gradient(ellipse_at_45%_40%,#FFFFFF_0%,#F5FAFF_45%,#E3F2FF_100%)]
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative z-10
          mx-auto flex w-full
          max-w-[1400px]
          items-center
          px-5
          pt-[35px] pb-[135px]
          sm:px-8
          lg:min-h-[450px]
          lg:pt-0
          lg:px-[60px]
          xl:px-[78px]
          2xl:min-h-[664px]
          xl:max-w-[1728px]
        "
      >
        {/* HIGHLIGHTS GRID */}
        <div
          className="
            grid w-full
            grid-cols-1
            gap-y-[38px]
            sm:grid-cols-2
            sm:gap-x-[25px]
            sm:gap-y-[40px]
            lg:grid-cols-3
            lg:gap-x-0
          "
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className={`
                  flex min-w-0
                  items-start gap-[18px]
                  sm:gap-[20px]
                  lg:items-center
                  lg:gap-[20px]
                  xl:gap-[24px]
                  2xl:gap-[27px]

                  ${
                    index > 0
                      ? "lg:border-l lg:border-[#9EBCE0] lg:pl-[25px] xl:pl-[30px]"
                      : ""
                  }

                  ${index < 2 ? "lg:pr-[20px]" : ""}
                `}
              >
                {/* ICON */}
                <div
                  className="
                    flex h-[55px] w-[55px]
                    shrink-0 items-center
                    justify-center
                    text-[#0D4C92]
                    sm:h-[65px]
                    sm:w-[65px]
                    lg:h-[70px]
                    lg:w-[70px]
                    xl:h-[80px]
                    xl:w-[80px]
                    2xl:h-[90px]
                    2xl:w-[90px]
                  "
                >
                  <Icon
                    strokeWidth={1.45}
                    className="
                      h-[48px] w-[48px]
                      sm:h-[55px]
                      sm:w-[55px]
                      xl:h-[72px]
                      xl:w-[72px]
                      2xl:h-[82px]
                      2xl:w-[82px]
                    "
                  />
                </div>

                {/* TEXT */}
                <div className="min-w-0">
                  <h3
                    className="
                      font-serif
                      text-[23px]
                      font-bold
                      leading-[1.15]
                      tracking-[-0.5px]
                      text-[#0B326A]
                      sm:text-[25px]
                      lg:text-[23px]
                      xl:text-[28px]
                      2xl:text-[34px]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-[10px]
                      max-w-[370px]
                      text-[14px]
                      font-normal
                      leading-[1.55]
                      text-[#344E73]
                      sm:text-[16px]
                      lg:text-[15px]
                      xl:text-[17px]
                      2xl:text-[22px]
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* CURVED NAVY-BLUE BOTTOM WAVE */}
      <svg
        viewBox="0 0 1728 310"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="
          pointer-events-none
          absolute bottom-0 left-0
          z-10
          h-[105px] w-full
          sm:h-[130px]
          lg:h-[155px]
          xl:h-[190px]
          2xl:h-[310px]
        "
      >
        <defs>
          <linearGradient
            id="contact-highlights-wave"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#174F8E" />

            <stop offset="50%" stopColor="#0E3F79" />

            <stop offset="100%" stopColor="#123E75" />
          </linearGradient>
        </defs>

        <path
          d="
            M0 0
            C370 110 610 145 864 150
            C1118 145 1358 110 1728 0
            V310
            H0
            Z
          "
          fill="url(#contact-highlights-wave)"
        />
      </svg>
    </section>
  );
}
