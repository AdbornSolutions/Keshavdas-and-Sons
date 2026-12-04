import { Handshake, Quote, UserRound } from "lucide-react";
const defaultTestimonials = [
  {
    id: "africa",
    quote:
      "Keshavdas & Sons has been a reliable supplier for our business in Africa. The product quality, documentation, and export support are consistently excellent.",
    name: "Mr. Ahmed K.",
    position: "Pharmaceutical Importer, Africa",
  },
  {
    id: "asia",
    quote:
      "We value their timely deliveries and professional coordination. They understand international requirements well and are a trusted partner for our growing market in Southeast Asia.",
    name: "Ms. Nurul S.",
    position: "Healthcare Distributor, Southeast Asia",
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-[15px] border border-[#E8ECF0] bg-white px-[19px] pb-[19px] pt-[20px] shadow-[0_5px_17px_rgba(17,36,68,0.09)] sm:px-[24px] sm:pb-[22px] lg:px-[21px] xl:px-[28px]">
      <Quote
        aria-hidden="true"
        size={31}
        fill="currentColor"
        strokeWidth={0}
        className="mb-[8px] shrink-0 text-[#ff6f61]"
      />

      <blockquote className="flex-1 text-[13px] leading-[1.65] text-[#273448] sm:text-[14px] lg:text-[13px] xl:text-[15px]">
        “{testimonial.quote}”
      </blockquote>

      <div className="mt-[26px] flex items-center gap-[12px] border-t border-[#E4E8EC] pt-[17px]">
        {testimonial.image ? (
          <img
            src={testimonial.image}
            alt=""
            loading="lazy"
            className="h-[42px] w-[42px] shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#F0F2F4] text-[#8D969E]"
          >
            <UserRound size={24} strokeWidth={1.6} />
          </span>
        )}
        <div className="min-w-0">
          <p className="text-[13px] font-bold leading-[1.3] text-[#0B1C42] sm:text-[14px]">
            {testimonial.name}
          </p>
          <p className="mt-[3px] text-[11px] leading-[1.45] text-[#46566A] sm:text-[12px]">
            {testimonial.position}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function TrustedAcrossBorders({
  testimonials = defaultTestimonials,
}) {
  return (
    <section
      id="trusted-across-borders"
      aria-labelledby="trusted-across-borders-title"
      className="w-full overflow-hidden bg-[#FCFDFE] text-[#0B1C42]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] lg:min-w-[90%] flex-col px-5 pb-[48px] pt-[48px] sm:px-10 sm:pb-[58px] sm:pt-[56px] lg:min-h-[520px] lg:px-[72px] lg:pb-[65px] lg:pt-[60px] xl:min-h-[550px] xl:px-[86px]">
        {/* TITLE AND INTRO */}
        <header>
          <h2
            id="trusted-across-borders-title"
            className="font-serif text-[32px] font-bold leading-[1.12] tracking-[-0.035em] text-[#0A1A42] sm:text-[39px] lg:text-[43px] xl:text-[46px]"
          >
            Trusted Across Borders
          </h2>
          <span
            aria-hidden="true"
            className="mt-[12px] block h-[3px] w-[58px] bg-[#ff6f61]"
          />
          <p className="mt-[14px] max-w-[720px] text-[14px] leading-[1.65] text-[#34445B] sm:text-[15px] lg:text-[16px]">
            Valued by international partners for our product range, reliability,
            and consistent export support from India.
          </p>
        </header>

        {/* DESKTOP: 3 EQUAL COLUMNS / TABLET: 2 / MOBILE: 1 */}
        <div className="mt-[25px] grid flex-1 grid-cols-1 items-stretch gap-[16px] sm:mt-[28px] sm:grid-cols-2 sm:gap-[18px] lg:grid-cols-3 lg:gap-[20px] xl:gap-[24px]">
          {/* PARTNERSHIP CARD */}
          <article className="flex min-h-[290px] flex-col items-start rounded-[15px] bg-[#FFF4E9] px-[23px] pb-[24px] pt-[23px] sm:px-[25px] lg:min-h-0 lg:px-[26px] xl:px-[30px]">
            <Handshake
              aria-hidden="true"
              size={34}
              strokeWidth={1.8}
              className="text-[#ff6f61]"
            />
            <h3 className="mt-[14px] max-w-[310px] font-serif text-[clamp(25px,2.25vw,34px)] font-bold leading-[1.05] tracking-[-0.02em] text-[#0A1A42]">
              Building Long-Term Partnerships Worldwide
            </h3>
            <p className="mt-[13px] max-w-[320px] text-[13px] leading-[1.65] text-[#34445B] sm:text-[14px] xl:text-[15px]">
              More than one-time shipments, we focus on enduring relationships
              based on trust, quality, and consistent service.
            </p>
          </article>

          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id || testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
