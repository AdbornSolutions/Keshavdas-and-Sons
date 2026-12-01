import QualityAssuranceImage from "../assets/quality-assurance.webp";

export default function QualityAssurance() {
  return (
    <section
      id="quality-assurance"
      aria-labelledby="quality-assurance-heading"
      className="
        relative w-full overflow-hidden
        bg-[#EAF5FF]
      "
    >
      {/* =====================================
          DESKTOP SECTION
          1024px AND ABOVE
      ===================================== */}
      <div
        className="
          mx-auto grid w-full
          grid-cols-1
          lg:min-h-[400px]
          lg:grid-cols-[45%_55%]
          xl:min-h-[450px]
          2xl:min-h-[500px]
        "
      >
        {/* =====================================
            LEFT CONTENT
        ===================================== */}
        <div
          className="
            order-1 flex min-w-0
            flex-col justify-center
            bg-[#EAF5FF]
            px-5 py-[45px]
            sm:px-10 sm:py-[60px]
            lg:px-[55px] lg:py-[50px]
            xl:px-[75px]
            2xl:px-[90px]
          "
        >
          {/* HEADING */}
          <h2
            id="quality-assurance-heading"
            className="
              font-serif font-bold
              text-[32px]
              leading-[1.1]
              tracking-[-0.7px]
              text-[#0B326A]
              sm:text-[40px]
              lg:text-[36px]
              xl:text-[44px]
              2xl:text-[49px]
            "
          >
            Quality Assurance
            <span className="block">in Action</span>
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-[15px] block
              h-[3px] w-[65px]
              bg-[#FF790B]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[22px]
              max-w-[470px]
              text-[15px]
              leading-[1.65]
              text-[#243D65]
              sm:text-[17px]
              lg:text-[16px]
              xl:text-[18px]
              2xl:text-[20px]
            "
          >
            Our dedicated quality team ensures that every product meets defined
            quality parameters through testing, validation, and ongoing
            monitoring.
          </p>
        </div>

        {/* =====================================
            RIGHT LABORATORY IMAGE
            NO CURVE OR SVG
        ===================================== */}
        <div
          className="
            order-2 relative w-full
            overflow-hidden
            bg-[#EAF5FF]
            lg:min-h-[400px]
            xl:min-h-[450px]
            2xl:min-h-[500px]
          "
        >
          <img
            src={QualityAssuranceImage}
            alt="Laboratory scientist using a pipette to test a sample in a petri dish"
            loading="lazy"
            className="
              block h-auto w-full
              object-contain
              lg:absolute lg:inset-0
              lg:h-full lg:w-full
              lg:object-cover
              lg:object-center
            "
          />
        </div>
      </div>
    </section>
  );
}
