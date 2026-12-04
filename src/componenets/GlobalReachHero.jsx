import { ArrowRight } from "lucide-react";
import globalReachShipping from "../assets/global-reach-shipping.webp";

export default function GlobalReachHero() {
  return (
    <section
      aria-labelledby="global-reach-title"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#DDEFFC]
        text-[#071945]
      "
    >
      {/* DESKTOP BACKGROUND IMAGE */}
      <div
        className="
          pointer-events-none
          absolute inset-y-0 right-0
          hidden w-[60%]
          lg:block
        "
        aria-hidden="true"
      >
        <img
          src={globalReachShipping}
          alt=""
          fetchPriority="high"
          className="
            h-full w-full
            object-cover object-center
          "
        />

        <div
          className="
            absolute inset-0
            bg-gradient-to-r
            from-[#dcedfb]/40
            via-transparent
            to-transparent
          "
        />
      </div>

      {/* CURVED LIGHT BLUE PANEL */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          hidden lg:block
        "
        style={{
          width: "72%",
          background:
            "linear-gradient(115deg, #e2f2ff 2%, #e8f5ff 55%, rgba(220,237,251,0.98) 100%)",
          clipPath: "ellipse(72% 89% at 0% 50%)",
        }}
      />

      {/* SOFT DECORATIVE CURVE */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-[190px]
          -left-[180px]
          hidden
          h-[400px] w-[800px]
          rounded-[50%]
          bg-white/25
          lg:block
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative mx-auto
          flex w-full
          max-w-[1440px]
          lg:min-w-[90%]
          flex-col
          lg:min-h-[590px]
          lg:justify-center
        "
      >
        {/* LEFT CONTENT */}
        <div
          className="
            relative z-10
            px-5 pb-8 pt-12
            sm:px-10
            sm:pb-12 sm:pt-16
            md:px-14
            lg:w-[57%]
            lg:px-[72px]
            lg:py-20
            xl:px-[86px]
          "
        >
          {/* EYEBROW */}
          <p
            className="
              text-[16px]
              font-bold leading-none
              text-[#ff6f61]
              sm:text-[18px]
              xl:text-[20px]
            "
          >
            Global Reach
          </p>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-4 block
              h-[3px] w-[57px]
              bg-[#ff6f61]
              sm:w-[66px]
            "
          />

          {/* MAIN HEADING */}
          <h1
            id="global-reach-title"
            className="
              mt-6
              max-w-[590px]
              font-serif
              text-[clamp(36px,5.15vw,68px)]
              font-bold
              leading-[1.04]
              tracking-[-0.035em]
              text-[#091940]
              sm:mt-7
              lg:max-w-[600px]
            "
          >
            Delivering Indian Pharmaceuticals to Global Markets
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5
              max-w-[525px]
              text-[15px]
              font-normal
              leading-[1.65]
              text-[#2B3B50]
              sm:text-[17px]
              lg:mt-6
              lg:text-[18px]
              xl:text-[19px]
            "
          >
            Serving international buyers with high-quality medicines, reliable
            sourcing, and end-to-end export support from India.
          </p>

          {/* CALL TO ACTION */}
          <a
            href="#markets-we-serve"
            className="
              mt-7 inline-flex
              min-h-[48px]
              items-center justify-center
              gap-4
              rounded-[11px]
              bg-[#ff6f61]
              px-7 py-3
              text-[14px]
              font-semibold
              text-white
              shadow-[0_3px_6px_rgba(255,107,0,0.16)]
              transition-colors
              hover:bg-[#ff5f61]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#FF6B00]
              sm:text-[15px]
              lg:mt-8
            "
          >
            Explore Markets
            <ArrowRight size={19} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        {/* MOBILE AND TABLET IMAGE */}
        <div
          className="
            relative
            h-[260px] w-full
            overflow-hidden
            sm:h-[360px]
            md:h-[400px]
            lg:hidden
          "
        >
          <img
            src={globalReachShipping}
            alt="Pharmaceutical packaging and medicines at an international shipping port"
            fetchPriority="high"
            className="
              h-full w-full
              object-cover
              object-[center_58%]
            "
          />

          <div
            className="
              pointer-events-none
              absolute inset-x-0 top-0
              h-12
              bg-gradient-to-b
              from-[#DDEFFC]
              to-transparent
            "
          />
        </div>
      </div>
    </section>
  );
}
