import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import exportHeroImage from "../assets/export-process-hero.webp";

export default function ExportProcessHero() {
  return (
    <section
      id="export-process-hero"
      aria-labelledby="export-process-heading"
      className="
        relative isolate w-full overflow-hidden
        bg-[#EDF5FD] text-[#0A2048]
      "
    >
      {/* DESKTOP BACKGROUND IMAGE */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-y-0 right-0
          hidden w-[56%] lg:block
        "
      >
        <img
          src={exportHeroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />

        <div
          className="
            absolute inset-0
            bg-gradient-to-r
            from-[#EDF5FD]
            via-[#EDF5FD]/65
            via-[14%]
            to-transparent
            to-[50%]
          "
        />
      </div>

      {/* SOFT BLUE DECORATIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 hidden
          bg-[radial-gradient(ellipse_at_0%_100%,rgba(210,232,251,0.7),transparent_55%)]
          lg:block
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative mx-auto flex w-full 
          max-w-[1440px]
          lg:min-w-[90%]
          flex-col lg:min-h-[560px] lg:justify-center
        "
      >
        {/* LEFT CONTENT */}
        <div
          className="
            relative z-10 w-full
            px-5 pb-9 pt-12
            sm:px-10 sm:pb-12 sm:pt-16
            md:px-14
            lg:w-[52%] lg:px-[72px] lg:py-[72px]
            xl:px-[86px]
          "
        >
          {/* EYEBROW */}
          <p
            className="
              text-[12px] font-extrabold uppercase
              tracking-[0.13em] text-[#10254D]
              sm:text-[14px]
            "
          >
            Export Process
          </p>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[13px] block h-[3px] w-[62px]
              bg-[#FF750E]
            "
          />

          {/* HEADING */}
          <h1
            id="export-process-heading"
            className="
              mt-[25px] max-w-[600px]
              font-serif
              text-[clamp(38px,4.2vw,64px)]
              font-bold leading-[1.075]
              tracking-[-0.035em]
              text-[#091C43]
              sm:mt-[29px]
            "
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            From India to International Markets
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mt-[21px] max-w-[505px]
              text-[15px] leading-[1.65]
              text-[#293B55]
              sm:text-[17px]
              lg:text-[17px]
              xl:text-[18px]
            "
          >
            A seamless, compliant and customer-focused export process that
            delivers high-quality pharmaceutical products to global markets —
            safely, efficiently and on time.
          </p>

          {/* CTA */}
          <Link
            to="/contact"
            className="
              mt-[28px] inline-flex min-h-[49px]
              items-center justify-center gap-[18px]
              rounded-[12px] bg-[#F57208]
              px-[24px] py-[12px]
              text-[14px] font-bold text-white
              shadow-[0_5px_12px_rgba(239,106,13,0.15)]
              transition-colors
              hover:bg-[#DF6505]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#F57208]
              sm:text-[15px]
            "
          >
            Enquire for Export
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        {/* MOBILE AND TABLET IMAGE */}
        <div
          className="
            relative h-[255px] w-full overflow-hidden
            bg-[#DCEAF5]
            sm:h-[345px]
            md:h-[420px]
            lg:hidden
          "
        >
          <img
            src={exportHeroImage}
            alt="Cargo vessel at port with pharmaceutical export cartons, bottles and blister packs"
            fetchPriority="high"
            decoding="async"
            className="
              h-full w-full object-cover object-center
            "
          />

          <div
            className="
              pointer-events-none absolute inset-x-0 top-0
              h-[26px] bg-gradient-to-b
              from-[#EDF5FD] to-transparent
            "
          />
        </div>
      </div>
    </section>
  );
}
