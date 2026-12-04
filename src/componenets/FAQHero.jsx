import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import faqVisual from "../assets/faq-hero-visual.webp";

export default function FAQHero() {
  return (
    <section
      id="faqs-hero"
      aria-labelledby="faqs-hero-title"
      className="
        relative isolate w-full overflow-hidden
        bg-[#eaf5fe] text-[#0b204a]
      "
    >
      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(105deg,#f4f9fe_0%,#eaf5fe_42%,#dceefb_100%)]
        "
      />

      {/* DESKTOP IMAGE */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-y-0 right-0
          hidden w-[57.5%] lg:block
        "
      >
        <img
          src={faqVisual}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="
            absolute inset-y-0 left-0 w-[14%]
            bg-gradient-to-r from-[#edf7ff]/50 to-transparent
          "
        />
      </div>

      {/* MAIN CONTAINER */}
      <div
        className="
          relative mx-auto flex w-full
          max-w-[1440px] flex-col
          lg:min-w-[90%]
          lg:min-h-[560px] lg:justify-center
          xl:min-h-[590px]
        "
      >
        {/* LEFT CONTENT */}
        <div
          className="
            relative z-10 w-full
            px-5 pb-9 pt-12
            sm:px-10 sm:pb-12 sm:pt-16
            md:px-14
            lg:w-[47%] lg:px-[72px] lg:py-[72px]
            xl:px-[86px]
          "
        >
          {/* FAQ LABEL */}
          <div
            className="
              inline-flex items-center gap-2
              rounded-full bg-[#fff1e7]
              px-3 py-[7px]
            "
          >
            <span
              aria-hidden="true"
              className="
                flex h-[19px] w-[19px]
                items-center justify-center rounded-full
                bg-[#ff6f61] text-[12px]
                font-bold text-white
              "
            >
              ?
            </span>
            <span className="text-[12px] font-bold text-[#17305a] sm:text-[14px]">
              FAQs
            </span>
          </div>

          {/* HEADING */}
          <h1
            id="faqs-hero-title"
            className="
              mt-6 max-w-[600px]
              text-[clamp(38px,4.25vw,62px)]
              font-extrabold leading-[1.08]
              tracking-[-0.045em] text-[#0a2048]
              sm:mt-7
            "
          >
            Frequently Asked Questions
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5 max-w-[510px]
              text-[15px] leading-[1.65]
              text-[#263850]
              sm:text-[17px] xl:text-[18px]
            "
          >
            Find quick and clear answers to common questions related to
            pharmaceutical exports, product sourcing, documentation, shipping,
            and regulatory compliance.
          </p>

          {/* CTA BUTTON */}
          <Link
            to="/contact"
            className="
              mt-7 inline-flex min-h-[48px]
              items-center justify-center gap-4
              rounded-[12px] bg-[#ff6f61]
              px-6 py-3 text-[14px] font-bold text-white
              shadow-[0_5px_14px_rgba(244,119,18,0.16)]
              transition-colors hover:bg-[#ff5f61]
              sm:text-[18px]
            "
          >
            Ask a Question
            <ArrowRight size={19} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        {/* MOBILE & TABLET IMAGE */}
        <div className="relative w-full overflow-hidden bg-[#dceefa] lg:hidden">
          <img
            src={faqVisual}
            alt="Pharmaceutical packaging, medicines and an FAQ checklist"
            fetchPriority="high"
            className="block aspect-[1191/690] w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
