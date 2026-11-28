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
      {/* DESKTOP PHARMACEUTICAL IMAGE */}
      <div
        className="
          absolute inset-y-0 right-0
          z-0 hidden w-[55%]
          lg:block
        "
      >
        <img
          src={ContactWarehouse}
          alt="Pharmaceutical professional reviewing medicine inventory"
          className="
            h-full w-full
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
          hidden h-full w-full
          lg:block
        "
      >
        <defs>
          <linearGradient id="contactHeroGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7F3FF" />
            <stop offset="65%" stopColor="#F5FAFF" />
            <stop offset="100%" stopColor="#D3E9FE" />
          </linearGradient>

          <linearGradient id="contactHeroCurve" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D4EBFF" />
            <stop offset="100%" stopColor="#80C7FF" />
          </linearGradient>
        </defs>

        {/* Main light-blue surface with curved right edge */}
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

        {/* Soft blue outer ribbon */}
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

        {/* White highlight ribbon */}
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

        {/* Bottom-left decorative waves */}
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

      {/* DESKTOP AND TABLET CONTENT */}
      <div
        className="
          relative z-10 mx-auto
          flex w-full max-w-[1728px]
          flex-col
          lg:aspect-[2/1]
          lg:justify-center
        "
      >
        {/* LEFT TEXT CONTENT */}
        <div
          className="
            relative z-10
            w-full
            px-5 pb-[42px] pt-[55px]
            sm:px-10 sm:pt-[75px]
            lg:w-[54%]
            lg:px-[4.4%]
            lg:py-0
          "
        >
          {/* Eyebrow */}
          <div
            className="
              flex items-center
              gap-[13px]
            "
          >
            <span
              className="
                h-[3px] w-[35px]
                shrink-0
                bg-[#FF851C]
                sm:w-[58px]
              "
            />

            <span
              className="
                text-[12px]
                font-bold
                uppercase
                tracking-[2px]
                text-[#0C285A]
                sm:text-[16px]
                lg:text-[clamp(12px,1.3vw,22px)]
              "
            >
              Let&apos;s Connect
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="
              mt-[25px]
              max-w-[900px]
              font-serif
              text-[37px]
              font-bold
              leading-[1.1]
              tracking-[-1px]
              text-[#0B2C64]
              sm:text-[52px]
              lg:mt-[40px]
              lg:text-[clamp(39px,3.65vw,65px)]
              lg:tracking-[-1.5px]
            "
          >
            Let&apos;s Talk About Your
            <span className="block">
              <span className="text-[#FF821D]">Pharmaceutical</span>{" "}
              Requirements.
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              mt-[24px]
              max-w-[670px]
              text-[16px]
              font-normal
              leading-[1.5]
              text-[#555D69]
              sm:text-[20px]
              lg:mt-[33px]
              lg:text-[clamp(16px,1.67vw,29px)]
            "
          >
            Connect with our team for product sourcing,
            <span className="block">export enquiries and partnerships.</span>
          </p>
        </div>

        {/* MOBILE AND TABLET IMAGE */}
        <div
          className="
            relative z-0
            block w-full overflow-hidden
            lg:hidden
          "
        >
          {/* Curved top transition */}
          <svg
            viewBox="0 0 400 42"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="
              absolute inset-x-0 top-0
              z-10 h-[42px] w-full
              sm:h-[55px]
            "
          >
            <path
              d="
                M0 0 H400 V10
                C300 46 120 45 0 9 Z
              "
              fill="#EAF4FF"
            />

            <path
              d="M0 10 C120 46 300 46 400 10"
              fill="none"
              stroke="#4D9BE2"
              strokeWidth="1.5"
            />
          </svg>

          <div className="aspect-[16/10] w-full sm:aspect-[16/8]">
            <img
              src={ContactWarehouse}
              alt="Pharmaceutical professional in a medicine warehouse"
              className="
                h-full w-full
                object-cover object-center
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
