import GlobalReachMap from "../assets/partnership-global-reach-map.webp";

const statistics = [
  {
    id: 1,
    value: "50+",
    label: "Countries",
  },
  {
    id: 2,
    value: "100+",
    label: "Product Range",
  },
  {
    id: 3,
    value: "Long-term",
    label: "Partnerships",
  },
];

export default function PartnershipGlobalReach() {
  return (
    <section
      id="partnership-global-reach"
      className="
        relative w-full
        overflow-hidden
        bg-[#F2F9FF]
      "
    >
      {/* Light blue-white background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[radial-gradient(ellipse_at_center,#FFFFFF_0%,#F5FAFF_55%,#EAF5FF_100%)]
        "
      />

      {/* Main container */}
      <div
        className="
          relative z-10
          mx-auto flex w-full
          max-w-[1440px]
          lg:min-w-[90%]
          flex-col
          px-5 py-[45px]
          sm:px-8 sm:py-[55px]
          lg:px-[65px]
          lg:py-[35px]
          xl:min-h-[330px]
          xl:px-[78px]
          xl:pt-[25px]
          xl:pb-[35px]
        "
      >
        {/* SECTION HEADING */}
        <div
          className="
            flex flex-col
            items-center text-center
          "
        >
          <h2
            className="
              font-serif
              text-[29px] font-bold
              leading-[1.15]
              tracking-[-0.6px]
              text-[#0B326A]
              sm:text-[36px]
              lg:text-[39px]
              xl:text-[42px]
            "
          >
            Global Reach, Local Impact
          </h2>

          {/* Orange underline */}
          <span
            className="
              mt-[11px] block
              h-[3px] w-[65px]
              bg-[#ff6f61]
            "
          />
        </div>

        {/* MAIN CONTENT */}
        <div
          className="
            mt-[28px]
            grid grid-cols-1
            items-center
            gap-[30px]
            lg:grid-cols-[44%_minmax(0,1fr)]
            lg:gap-[45px]
            xl:mt-[12px]
            xl:gap-[55px]
          "
        >
          {/* LEFT - WORLD MAP */}
          <div
            className="
              relative flex w-full
              items-center justify-center
              overflow-hidden
            "
          >
            <img
              src={GlobalReachMap}
              alt="Illustrative world map showing international partnership connections"
              loading="lazy"
              className="
                block h-auto
                w-full max-w-[480px]
                object-contain
                mix-blend-multiply
              "
            />
          </div>

          {/* RIGHT - CONTENT */}
          <div
            className="
              flex min-w-0 flex-col
              justify-center
              border-[#B7D2EC]
              lg:min-h-[160px]
              lg:border-l
              lg:pl-[45px]
              xl:pl-[65px]
            "
          >
            {/* Description */}
            <p
              className="
                max-w-[650px]
                text-[15px]
                font-normal
                leading-[1.55]
                text-[#183763]
                sm:text-[17px]
                lg:text-[18px]
                xl:text-[20px]
              "
            >
              Our partners help us bring quality healthcare products to more
              people, in more markets, worldwide.
            </p>

            {/* STATISTICS */}
            <div
              className="
                mt-[24px]
                grid grid-cols-3
                gap-0
                xl:mt-[22px]
              "
            >
              {statistics.map((stat, index) => (
                <div
                  key={stat.id}
                  className={`
                    flex min-w-0 flex-col
                    justify-start

                    ${
                      index > 0
                        ? "border-l border-[#B7D2EC] pl-[15px] sm:pl-[25px] lg:pl-[20px] xl:pl-[30px]"
                        : "pr-[10px]"
                    }
                  `}
                >
                  {/* Value */}
                  <h3
                    className="
                      font-serif
                      text-[25px]
                      font-bold
                      leading-[1.1]
                      tracking-[-0.5px]
                      text-[#ff6f61]
                      sm:text-[31px]
                      lg:text-[30px]
                      xl:text-[36px]
                    "
                  >
                    {stat.value}
                  </h3>

                  {/* Label */}
                  <p
                    className="
                      mt-[4px]
                      text-[12px]
                      font-medium
                      leading-[1.3]
                      text-[#163561]
                      sm:text-[14px]
                      lg:text-[15px]
                      xl:text-[17px]
                    "
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
