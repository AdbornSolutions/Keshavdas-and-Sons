import ayurvedaVisual from "../assets/ayurveda-hero.webp";

export default function AyurvedaHero() {
  return (
    <section
      id="ayurveda-hero"
      aria-labelledby="ayurveda-hero-title"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#E9EBDC]
      "
    >
      {/* =====================================
          BACKGROUND - SOFT CREAM & SAGE GREEN
      ===================================== */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(110deg,#F0EFE1_0%,#F1F0E3_29%,#E8EBD9_53%,#D1DEC6_100%)]
        "
      />

      {/* TOP LEFT BOTANICAL SHADOW */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-[100px] -top-[130px]
          hidden h-[370px] w-[620px]
          rotate-[-25deg]
          rounded-full
          bg-[#91A078]/[0.09]
          blur-[65px]
          lg:block
        "
      />

      {/* BOTTOM LEFT BOTANICAL SHADOW */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-[140px] -left-[100px]
          hidden h-[350px] w-[600px]
          rotate-[25deg]
          rounded-full
          bg-[#8C9F79]/[0.09]
          blur-[75px]
          lg:block
        "
      />

      {/* BACKGROUND LIGHT EFFECT */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute left-[15%] top-[8%]
          h-[65%] w-[55%]
          rounded-full
          bg-[#FFFDF1]/[0.14]
          blur-[90px]
        "
      />

      {/* =====================================
          DESKTOP RIGHT IMAGE
      ===================================== */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-y-0 right-0
          hidden w-[51.08%]
          lg:block
        "
      >
        <img
          src={ayurvedaVisual}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="
            h-full w-full
            object-fill
          "
        />

        {/* IMAGE TO BACKGROUND BLENDING */}
        <div
          className="
            absolute inset-y-0 left-0
            w-[4%]
            bg-gradient-to-r
            from-[#E9EBDC]/40
            to-transparent
          "
        />
      </div>

      {/* =====================================
          MAIN CONTENT CONTAINER
      ===================================== */}
      <div
        className="
          relative mx-auto
          flex w-full
          max-w-[1440px]
          lg:min-w-[90%]
          flex-col

          lg:min-h-[560px]
          lg:flex-row
          lg:items-center
        "
      >
        {/* =====================================
            LEFT TEXT CONTENT
        ===================================== */}
        <div
          className="
            relative z-10 w-full
            px-5 pb-10 pt-12

            sm:px-10
            sm:pb-12
            sm:pt-16

            md:px-14

            lg:w-[51%]
            lg:px-[4.1%]
            lg:py-10
          "
        >
          {/* EYEBROW */}
          <div className="max-w-fit">
            <p
              className="
                text-[13px]
                font-bold uppercase
                tracking-[0.25em]
                text-[#064719]

                sm:text-[16px]
                md:text-[19px]
                lg:text-[clamp(15px,1.53vw,30px)]
              "
            >
              Explore Ayurveda
            </p>

            {/* LEAF UNDERLINE */}
            <div
              aria-hidden="true"
              className="
                mt-3 flex items-center
                gap-0 sm:mt-4
              "
            >
              <span
                className="
                  h-[2px]
                  w-[min(62vw,390px)]
                  bg-gradient-to-r
                  from-[#819777]/40
                  via-[#15592C]
                  to-[#15592C]
                "
              />

              <svg
                viewBox="0 0 70 38"
                className="
                  -ml-[2px]
                  h-[26px] w-[54px]
                  text-[#18592D]

                  sm:h-[34px]
                  sm:w-[65px]
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M1 29C26 34 46 24 60 3c-3 17-12 28-31 30M60 3C44 5 35 15 29 33" />
              </svg>
            </div>
          </div>

          {/* =====================================
              MAIN HEADING
          ===================================== */}
          <h1
            id="ayurveda-hero-title"
            className="
              mt-8 max-w-[920px]
              font-serif
              text-[clamp(35px,3.2vw,64px)]
              font-medium
              leading-[1.15]
              tracking-[-0.035em]
              text-[#102A17]

              sm:mt-9

              lg:mt-[clamp(22px,2.35vw,47px)]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            <span className="block">Rooted in Tradition.</span>

            <span className="block">
              Connected to{" "}
              <span className="text-[#A0780A]">Global Wellness.</span>
            </span>
          </h1>

          {/* =====================================
              DESCRIPTION
          ===================================== */}
          <p
            className="
              mt-6 max-w-[840px]
              text-[15px]
              leading-[1.55]
              text-[#373B33]

              sm:text-[19px]
              md:text-[21px]

              lg:mt-[clamp(16px,1.65vw,32px)]
              lg:text-[clamp(17px,1.39vw,27px)]
            "
          >
            Discover Ayurvedic and herbal formulations from India through a
            curated selection of product categories and established brands, with
            sourcing enquiries for international healthcare businesses.
          </p>

          {/* =====================================
              CTA BUTTONS
          ===================================== */}
          <div
            className="
              mt-7 flex flex-wrap
              items-center gap-3

              sm:gap-5

              lg:mt-[clamp(22px,2vw,39px)]
              lg:gap-[26px]
            "
          >
            {/* PRIMARY BUTTON */}
            <a
              href="#ayurveda-products"
              className="
                inline-flex
                min-h-[48px]
                items-center
                justify-center

                rounded-[9px]
                bg-[#12295B]
                px-5 py-3

                text-center
                text-[14px]
                font-bold
                text-white

                shadow-sm
                transition-colors

                hover:bg-[#0B1B42]

                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#12295B]

                sm:px-7
                sm:text-[16px]

                lg:min-h-[clamp(48px,3.4vw,67px)]
                lg:px-[clamp(20px,1.7vw,33px)]
                lg:text-[clamp(13px,1.28vw,25px)]
              "
            >
              Explore Ayurveda Products
            </a>

            {/* SECONDARY BUTTON */}
            <a
              href="#ayurveda-brands"
              className="
                inline-flex
                min-h-[48px]
                items-center
                justify-center

                rounded-[9px]
                border-2
                border-[#165128]

                bg-[#F4F3E9]/70
                px-5 py-3

                text-center
                text-[14px]
                font-bold
                text-[#165128]

                transition-colors

                hover:bg-[#E6EEDB]

                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#165128]

                sm:px-7
                sm:text-[16px]

                lg:min-h-[clamp(48px,3.4vw,67px)]
                lg:px-[clamp(20px,1.7vw,33px)]
                lg:text-[clamp(13px,1.28vw,25px)]
              "
            >
              Discover Our Brands
            </a>
          </div>
        </div>

        {/* =====================================
            MOBILE & TABLET IMAGE
        ===================================== */}
        <div
          className="
            relative w-full
            overflow-hidden
            lg:hidden
          "
        >
          <img
            src={ayurvedaVisual}
            alt="Ayurvedic herbal ingredients, mortar and pestle, amber bottles and natural formulations"
            fetchPriority="high"
            decoding="async"
            className="
              block aspect-[992/809]
              w-full
              object-cover
              object-center
            "
          />
        </div>
      </div>
    </section>
  );
}
