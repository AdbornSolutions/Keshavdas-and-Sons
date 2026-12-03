import {
  ArrowRight,
  Award,
  CreditCard,
  FileText,
  Pill,
  ShieldCheck,
  Truck,
} from "lucide-react";

// =====================================
// FAQ TOPIC DATA
// =====================================
const faqTopics = [
  {
    title: "Product Enquiries",
    Icon: Pill,
    href: "#product-enquiries",
  },
  {
    title: "Documentation",
    Icon: FileText,
    href: "#documentation-questions",
  },
  {
    title: "Shipping & Delivery",
    Icon: Truck,
    href: "#export-process-faqs",
  },
  {
    title: "Regulatory Compliance",
    Icon: ShieldCheck,
    href: "#documentation-questions",
  },
  {
    title: "Payment & Orders",
    Icon: CreditCard,
    href: "#orders-payments-support",
  },
  {
    title: "Quality Assurance",
    Icon: Award,
    href: "#quality-assurance-faqs",
  },
];

// =====================================
// SECOND SECTION - BROWSE BY TOPIC
// =====================================
export default function FAQBrowseTopics() {
  return (
    <section
      id="browse-faq-topics"
      aria-labelledby="faq-topics-title"
      className="
        relative isolate
        w-full overflow-hidden
        text-[#0B2047]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          mx-auto flex w-full
          max-w-[1440px]
          flex-col justify-center

          px-5 py-12
          sm:py-14

          lg:min-x-[90%]
          lg:min-h-[510px]
          lg:py-[62px]

          xl:min-h-[550px]
        "
      >
        {/* SECTION HEADING */}
        <div className="max-w-[860px]">
          <h2
            id="faq-topics-title"
            className="
              text-[clamp(30px,3vw,44px)]
              font-extrabold
              leading-[1.1]
              tracking-[-0.035em]
              text-[#071B42]
            "
          >
            Browse by Topic
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[13px] block
              h-[3px] w-[58px]
              bg-[#FA7B13]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[17px] max-w-[790px]
              text-[14px]
              leading-[1.65]
              text-[#344258]

              sm:text-[16px]
              lg:text-[17px]
            "
          >
            Explore frequently asked questions by category to quickly find the
            information you need about our products, export process,
            documentation, and support.
          </p>
        </div>

        {/* SIX FAQ TOPIC CARDS */}
        <div
          className="
            mt-[30px]
            grid grid-cols-2 gap-3

            sm:gap-[17px]
            md:grid-cols-3

            lg:mt-[36px]
            lg:grid-cols-6
            lg:gap-[16px]

            xl:gap-[21px]
          "
        >
          {faqTopics.map(({ title, Icon, href }) => (
            <a
              key={title}
              href={href}
              aria-label={`View ${title} FAQs`}
              className="
                group flex min-h-[170px]
                min-w-0 flex-col
                items-center justify-between

                rounded-[11px]
                border border-[#E8EDF3]
                bg-white

                px-3 pb-5 pt-[22px]
                text-center

                shadow-[0_5px_13px_rgba(32,70,111,0.10)]
                transition-all duration-200

                hover:-translate-y-1
                hover:border-[#F8BD84]
                hover:shadow-[0_10px_24px_rgba(32,70,111,0.15)]

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#F47A14]

                sm:min-h-[187px]
                sm:px-4 sm:pt-7

                lg:min-h-[190px]
                lg:px-2

                xl:min-h-[201px]
                xl:px-4
              "
            >
              {/* CATEGORY ICON */}
              <Icon
                aria-hidden="true"
                strokeWidth={1.7}
                className="
                  h-[39px] w-[39px]
                  shrink-0
                  text-[#F47A14]

                  sm:h-[44px] sm:w-[44px]

                  lg:h-[40px] lg:w-[40px]

                  xl:h-[45px] xl:w-[45px]
                "
              />

              {/* CATEGORY TITLE */}
              <h3
                className="
                  my-3 max-w-[145px]
                  text-[13px]
                  font-bold
                  leading-[1.28]
                  text-[#081B42]

                  sm:text-[15px]
                  lg:text-[13px]
                  xl:text-[15px]
                "
              >
                {title}
              </h3>

              {/* ORANGE ARROW */}
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2.1}
                className="
                  h-[20px] w-[20px]
                  shrink-0
                  text-[#F47A14]

                  transition-transform duration-200
                  group-hover:translate-x-1
                "
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
