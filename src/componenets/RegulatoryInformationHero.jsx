import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import regulatoryHeroVisual from "../assets/regulatory-hero-visual.webp";

export default function RegulatoryInformationHero() {
  return (
    <section
      id="regulatory-information-hero"
      aria-labelledby="regulatory-information-heading"
      className="relative isolate w-full overflow-hidden bg-[#EAF4FD] text-[#091B42]"
    >
      {/* Pale-blue page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,#F1F7FF_0%,#ECF5FF_44%,#DAECF9_100%)]"
      />

      {/* Reference compliance photography — right side on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block"
      >
        <img
          src={regulatoryHeroVisual}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[52%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F1F7FF] via-[#F1F7FF]/80 via-[12%] to-transparent to-[40%]" />
      </div>

      {/* Keeps body text aligned with the other 1440px-wide website sections */}
      <div className="relative mx-auto flex w-full max-w-[1440px] lg:min-w-[90%] flex-col lg:min-h-[550px] lg:justify-center xl:min-h-[575px]">
        <div className="relative z-10 w-full px-5 pb-10 pt-12 sm:px-10 sm:pb-12 sm:pt-16 md:px-14 lg:w-[51%] lg:px-[72px] lg:py-[70px] xl:px-[86px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.095em] text-[#10234B] sm:text-[13px] lg:text-[14px]">
            Regulatory Information
          </p>
          <span
            aria-hidden="true"
            className="mt-[12px] block h-[3px] w-[61px] bg-[#ff6f61]"
          />

          <h1
            id="regulatory-information-heading"
            className="mt-[20px] max-w-[550px] text-[clamp(38px,4.1vw,62px)] font-bold leading-[1.065] tracking-[-0.035em] text-[#081B42] sm:mt-[24px]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Regulatory
            <br />
            Information
          </h1>

          <p className="mt-[20px] max-w-[480px] text-[15px] leading-[1.6] text-[#25354C] sm:text-[17px] lg:mt-[22px] lg:text-[17px] xl:text-[18px]">
            Comprehensive regulatory compliance, documentation and international
            standards to ensure the safe and legal export of pharmaceutical
            products worldwide.
          </p>

          <Link
            to="/contact"
            className="mt-[26px] inline-flex min-h-[49px] items-center justify-center gap-[16px] rounded-[10px] bg-[#ff6f61] px-[23px] py-[12px] text-[14px] font-bold text-white shadow-[0_5px_14px_rgba(220,101,6,0.15)] transition-colors hover:bg-[#ff5f61] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47710] sm:text-[15px]"
          >
            Get Regulatory Support
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
          </Link>
        </div>

        {/* On tablets and phones, keep the photo below all text instead of overlapping it */}
        <div className="relative h-[235px] w-full overflow-hidden bg-[#DAECF7] sm:h-[340px] md:h-[420px] lg:hidden">
          <img
            src={regulatoryHeroVisual}
            alt="Regulatory compliance checklist, pharmaceutical products and a globe"
            fetchPriority="high"
            decoding="async"
            className="block h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[28px] bg-gradient-to-b from-[#EAF4FD] to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
