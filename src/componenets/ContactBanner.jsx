
import ContactWarehouse from "../assets/contact-warehouse.webp";

export default function ContactBanner() {
  return (
    <section
      id="contact-banner"
      className="
        relative isolate w-full overflow-hidden
        bg-[#EAF4FF]
        text-[#103365]
      "
    >
      {/* =====================================
          DESKTOP BANNER - 1024px AND ABOVE
      ===================================== */}
      <div
        className="
          relative mx-auto
          hidden w-full
          overflow-hidden
          lg:block
          lg:min-h-[390px]
          lg:aspect-[2/1]
          xl:min-h-0
        "
      >
        {/* DESKTOP PHARMACEUTICAL IMAGE */}
        <div
          className="
            absolute inset-y-0 right-0
            z-0 w-[55%]
            lg:w-[58%]
            xl:w-[55%]
          "
        >
          <img
            src={ContactWarehouse}
            alt="Pharmaceutical professional reviewing medicine inventory"
            className="
              block h-full w-full
              object-cover object-center
            "
          />
        </div>

        {/* DESKTOP CURVED BACKGROUND */}
        <svg
          viewBox="0 0 1728 864"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 z-[1]
            h-full w-full
          "
        >
          <defs>
            <linearGradient
              id="contactHeroGradient"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#E7F3FF" />
              <stop offset="65%" stopColor="#F5FAFF" />
              <stop offset="100%" stopColor="#D3E9FE" />
            </linearGradient>

            <linearGradient
              id="contactHeroCurve"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#D4EBFF" />
              <stop offset="100%" stopColor="#80C7FF" />
            </linearGradient>
          </defs>

          {/* Main light-blue curved surface */}
          <path
            d="
              M0 0
              H805
              C750 110 780 230 850 335
              C940 470 975 535 900 665
              C845 760 760 820 680 864
              H0 Z
            "
            fill="url(#contactHeroGradient)"
          />

          {/* Soft blue curved ribbon */}
          <path
            d="
              M805 0
              C750 110 780 230 850 335
              C940 470 975 535 900 665
              C845 760 760 820 680 864
              L720 864
              C820 795 895 705 943 598
              C992 482 928 390 874 298
              C807 185 785 100 850 0
              Z
            "
            fill="url(#contactHeroCurve)"
            opacity="0.85"
          />

          {/* White highlight along the curve */}
          <path
            d="
              M805 0
              C750 110 780 230 850 335
              C940 470 975 535 900 665
              C845 760 760 820 680 864
            "
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="10"
            strokeOpacity="0.65"
          />

          {/* Thin blue curved outline */}
          <path
            d="
              M805 0
              C750 110 780 230 850 335
              C940 470 975 535 900 665
              C845 760 760 820 680 864
            "
            fill="none"
            stroke="#2877CC"
            strokeWidth="2"
          />

          {/* Bottom-left decorative wave */}
          <path
            d="
              M0 590
              C175 660 265 760 430 743
              C555 730 645 655 770 600
              C675 725 535 815 300 864
              H0 Z
            "
            fill="#C8E4FC"
            opacity="0.55"
          />

          {/* Additional decorative wave */}
          <path
            d="
              M0 785
              C220 740 300 765 450 720
              C360 790 215 845 75 864
              H0 Z
            "
            fill="#A7D2F7"
            opacity="0.5"
          />
        </svg>

        {/* DESKTOP TEXT CONTENT */}
        <div
          className="
            absolute inset-0 z-10
            mx-auto flex w-full
            items-center
            px-[5%]
            lg:px-[6%]
            xl:px-[6.45%]
          "
        >
          {/* Left content */}
          <div className="w-full lg:max-w-[90%] xl:max-w-[90%]">
            <div
              className="
                max-w-[600px]
                lg:max-w-[52%]
                xl:max-w-[55%]
                2xl:max-w-[650px]
              "
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-[13px]">
                <span
                  className="
                    h-[3px] w-[35px]
                    shrink-0
                    bg-[#FF851C]
                    xl:w-[45px]
                  "
                />

                <span
                  className="
                    text-[12px] font-bold
                    uppercase
                    tracking-[2px]
                    text-[#0C285A]
                    xl:text-[16px]
                  "
                >
                  Let&apos;s Connect
                </span>
              </div>

              {/* Main heading */}
              <h1
                className="
                  mt-[20px]
                  font-serif font-bold
                  text-[36px]
                  leading-[1.1]
                  tracking-[-1px]
                  text-[#0B2C64]
                  lg:text-[clamp(36px,3.2vw,60px)]
                  xl:mt-[25px]
                "
              >
                Let&apos;s Talk About Your
                <span className="block">
                  <span className="text-[#FF821D]">
                    Pharmaceutical
                  </span>{" "}
                  Requirements.
                </span>
              </h1>

              {/* Description */}
              <p
                className="
                  mt-[20px]
                  max-w-[570px]
                  text-[15px]
                  leading-[1.55]
                  text-[#555D69]
                  lg:text-[clamp(15px,1.2vw,20px)]
                  xl:mt-[24px]
                "
              >
                Connect with our team for product sourcing,
                export enquiries and partnerships.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          MOBILE & TABLET - BELOW 1024px
      ===================================== */}
      <div className="relative block lg:hidden">
        {/* TEXT CONTENT */}
        <div
          className="
            relative z-10
            mx-auto w-full
            px-5 pt-[45px] pb-[35px]
            sm:px-8 sm:pt-[55px]
            md:px-10
          "
        >
          <div className="w-full max-w-[90%]">
            {/* Eyebrow */}
            <div className="flex items-center gap-[12px]">
              <span
                className="
                  h-[3px] w-[30px]
                  shrink-0
                  bg-[#FF851C]
                "
              />

              <span
                className="
                  text-[12px] font-bold
                  uppercase tracking-[2px]
                  text-[#0C285A]
                  sm:text-[14px]
                "
              >
                Let&apos;s Connect
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="
                mt-[20px]
                font-serif font-bold
                text-[clamp(30px,7vw,49px)]
                leading-[1.1]
                tracking-[-0.8px]
                text-[#0B2C64]
              "
            >
              Let&apos;s Talk About Your
              <span className="block">
                <span className="text-[#FF821D]">
                  Pharmaceutical
                </span>{" "}
                Requirements.
              </span>
            </h1>

            {/* Description */}
            <p
              className="
                mt-[18px]
                max-w-[570px]
                text-[15px]
                leading-[1.6]
                text-[#555D69]
                sm:text-[17px]
              "
            >
              Connect with our team for product sourcing,
              export enquiries and partnerships.
            </p>
          </div>
        </div>

        {/* FULL IMAGE - NO CURVE, NO CROPPING */}
        <div className="relative w-full bg-[#EAF4FF]">
          <img
            src={ContactWarehouse}
            alt="Pharmaceutical professional in a medicine warehouse"
            loading="eager"
            className="
              block h-auto w-full
              object-contain
            "
          />
        </div>
      </div>
    </section>
  );
}
