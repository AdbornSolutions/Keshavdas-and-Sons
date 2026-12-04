import { ChevronDown, Globe2, Handshake, Package } from "lucide-react";
import { useState } from "react";
import supportAgent from "../assets/faq-support-agent.webp";

const questions = [
  {
    question: "How do I place an export enquiry?",
    answer:
      "You can place an enquiry through our website’s ‘Ask a Question’ button, email our export team, or contact us directly. Please share the product name, required strength, quantity, and your target country so we can provide a detailed quotation.",
  },
  {
    question: "Do you supply to international buyers only?",
    answer:
      "Our export enquiries are intended for international buyers and healthcare businesses. Product availability and supply are subject to applicable laws, licensing and destination-country requirements.",
  },
  {
    question: "Which export documents do you provide?",
    answer:
      "We provide applicable export documents, including Commercial Invoice, Packing List, Certificate of Analysis (COA), MSDS (if applicable), and Shipping Bill. We can also support additional country-specific documents as required.",
  },
  {
    question: "Can you support country-specific compliance?",
    answer:
      "Our team can help clarify documentation and labeling requirements for your destination market. Regulatory approvals and permitted product supply depend on the relevant authorities and applicable requirements.",
  },
  {
    question: "What is the typical dispatch timeline?",
    answer:
      "Dispatch timelines depend on product availability, order volume, documentation and destination requirements. An estimated schedule is shared when your order is confirmed.",
  },
  {
    question: "How are products packed for export?",
    answer:
      "Products are packed using appropriate protective materials, product-specific handling instructions and relevant labeling requirements for international shipment.",
  },
];

const stats = [
  { Icon: Globe2, value: "100+", label: "Countries Served" },
  { Icon: Package, value: "5,000+", label: "Products Exported" },
  { Icon: Handshake, value: "Trusted", label: "Global Partner" },
];

export default function FAQPopularQuestions() {
  const [expanded, setExpanded] = useState([0, 2]);

  function toggle(index) {
    setExpanded((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  }

  return (
    <section
      id="popular-questions"
      aria-labelledby="popular-questions-title"
      className="w-full overflow-hidden bg-[linear-gradient(115deg,#F9FCFF_0%,#F5FAFE_60%,#EAF5FD_100%)] text-[#091D41]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-12 sm:px-10 sm:py-14 lg:min-h-[570px] lg:min-w-[90%] lg:grid-cols-[55%_45%] lg:gap-0 lg:px-[72px] lg:py-[54px] xl:min-h-[600px] xl:px-[86px]">
        {/* LEFT: FAQ ACCORDION */}
        <div className="min-w-0 lg:pr-8 xl:pr-12">
          <h2
            id="popular-questions-title"
            className="text-[clamp(30px,3.15vw,45px)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#091B40]"
          >
            Popular Questions
          </h2>
          <span
            aria-hidden="true"
            className="mt-3 block h-[3px] w-[56px] bg-[#ff6f61]"
          />
          <p className="mt-4 max-w-[560px] text-[14px] leading-[1.55] text-[#34445B] sm:text-[16px]">
            Here are some of the most common questions we receive from our
            international partners and buyers.
          </p>

          <div className="mt-6 flex flex-col gap-[9px]">
            {questions.map(({ question, answer }, index) => {
              const isOpen = expanded.includes(index);
              return (
                <article
                  key={question}
                  className="overflow-hidden rounded-[8px] border border-[#E2EAF2] bg-[#F8FBFD] shadow-[0_3px_9px_rgba(30,59,93,0.08)]"
                >
                  <h3>
                    <button
                      type="button"
                      id={`popular-question-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`popular-answer-${index}`}
                      onClick={() => toggle(index)}
                      className="flex w-full items-center justify-between gap-3 px-[15px] py-[13px] text-left text-[13px] font-bold leading-[1.35] text-[#102344] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F47712] sm:px-[17px] sm:text-[14px]"
                    >
                      <span className="flex min-w-0 items-start gap-2">
                        <ChevronDown
                          aria-hidden="true"
                          size={15}
                          className="mt-[1px] shrink-0 text-[#102344]"
                        />
                        {question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        size={17}
                        className={`shrink-0 text-[#102344] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`popular-answer-${index}`}
                      role="region"
                      aria-labelledby={`popular-question-${index}`}
                      className="px-[17px] pb-[15px] pl-[38px] text-[12px] leading-[1.65] text-[#3A475A] sm:pr-[22px] sm:text-[13px]"
                    >
                      {answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* RIGHT: SUPPORT VISUAL + OVERLAID STATS */}
        <div className="relative mx-auto w-full max-w-[580px] overflow-hidden rounded-[15px] bg-[#DFEBF4] shadow-[0_8px_20px_rgba(21,61,99,0.13)] lg:max-w-none">
          <img
            src={supportAgent}
            alt="Customer support representative wearing a headset and helping with a pharmaceutical export enquiry"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full object-cover object-top"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#DDE8F3]/90 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 divide-x divide-[#F2DED0] rounded-[12px] border border-white/90 bg-white/95 px-1 py-[15px] shadow-[0_5px_17px_rgba(9,29,65,0.13)] sm:bottom-5 sm:left-5 sm:right-5 sm:py-[18px]">
            {stats.map(({ Icon, value, label }) => (
              <div
                key={label}
                className="flex min-w-0 flex-col items-center px-1 text-center sm:px-2"
              >
                <Icon
                  aria-hidden="true"
                  className="mb-[5px] h-5 w-5 text-[#ff6f61] sm:h-6 sm:w-6"
                  strokeWidth={1.9}
                />
                <strong className="text-[15px] font-extrabold leading-[1.15] text-[#0C2045] sm:text-[19px] xl:text-[22px]">
                  {value}
                </strong>
                <span className="mt-[3px] text-[9px] leading-[1.25] text-[#2A3B50] sm:text-[11px] xl:text-[12px]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
