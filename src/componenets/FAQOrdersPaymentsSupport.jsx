import {
  ClipboardCheck,
  Clock3,
  CreditCard,
  Headset,
  MessagesSquare,
} from "lucide-react";

const supportQuestions = [
  {
    Icon: CreditCard,
    question: "What payment terms do you accept?",
    answer:
      "We accept payments through bank transfer (T/T), and other mutually agreed, secure international payment modes.",
  },
  {
    Icon: ClipboardCheck,
    question: "Will I receive an order confirmation?",
    answer:
      "Yes, we provide a formal order confirmation with product details, quantity, pricing, and estimated dispatch timeline.",
  },
  {
    Icon: MessagesSquare,
    question: "How can I communicate with your export team?",
    answer:
      'You can reach us via email, phone, or the "Contact Us" form on our website. Our dedicated export team is available to assist you throughout the process.',
  },
  {
    Icon: Headset,
    question: "Do you provide after-shipment support?",
    answer:
      "Yes, we provide complete support after shipment, including document copies, shipment updates, and assistance with any queries.",
  },
  {
    Icon: Clock3,
    question: "What is your typical response time?",
    answer:
      "We usually respond to enquiries within 24 hours (on business days). For urgent requirements, you can also call our export team directly.",
  },
];

// =====================================
// SIXTH FAQ SECTION
// =====================================

export default function FAQOrdersPaymentsSupport() {
  return (
    <section
      id="orders-payments-support"
      aria-labelledby="orders-payments-support-heading"
      className="
        w-full overflow-hidden
        bg-[#F9FCFE]
        text-[#0B1E42]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          mx-auto flex w-full
          max-w-[1440px]
          flex-col justify-center

          px-5 py-12

          sm:px-10 sm:py-14

          lg:min-w-[90%]
          lg:min-h-[530px]
          lg:px-[72px]
          lg:py-[60px]

          xl:min-h-[560px]
          xl:px-[86px]
        "
      >
        {/* SECTION HEADING */}
        <div className="max-w-[810px]">
          <h2
            id="orders-payments-support-heading"
            className="
              text-[clamp(30px,3.15vw,46px)]
              font-extrabold
              leading-[1.12]
              tracking-[-0.035em]
              text-[#091D42]
            "
          >
            Orders, Payments &amp; Support
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            aria-hidden="true"
            className="
              mt-[12px] block
              h-[3px] w-[59px]
              bg-[#F58220]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              mt-[17px] max-w-[720px]
              text-[14px]
              leading-[1.65]
              text-[#35445A]

              sm:text-[16px]
              lg:text-[17px]
            "
          >
            Find quick answers about order placement, payment terms,
            communication, and post-shipment support.
          </p>
        </div>

        {/* FIVE FAQ CARDS */}
        <div
          className="
            mt-[30px]
            grid grid-cols-1
            items-stretch
            gap-[15px]

            min-[520px]:grid-cols-2
            md:grid-cols-3

            lg:mt-[34px]
            lg:grid-cols-5
            lg:gap-[15px]

            xl:gap-[19px]
          "
        >
          {supportQuestions.map(({ Icon, question, answer }) => (
            <article
              key={question}
              className="
                  flex h-full
                  min-w-0 flex-col

                  rounded-[13px]
                  border border-[#E9EEF4]
                  bg-white

                  px-[17px]
                  pb-[23px]
                  pt-[21px]

                  shadow-[0_5px_15px_rgba(29,65,100,0.09)]

                  sm:min-h-[235px]

                  lg:min-h-[260px]
                  lg:px-[13px]

                  xl:px-[19px]
                "
            >
              {/* ICON */}
              <Icon
                aria-hidden="true"
                size={32}
                strokeWidth={1.8}
                className="
                    mb-[13px]
                    h-[31px] w-[31px]
                    shrink-0
                    text-[#F58220]
                  "
              />

              {/* QUESTION */}
              <h3
                className="
                    text-[15px]
                    font-extrabold
                    leading-[1.28]
                    text-[#0A1D42]

                    lg:text-[14px]
                    xl:text-[16px]
                  "
              >
                {question}
              </h3>

              {/* ANSWER */}
              <p
                className="
                    mt-[12px]
                    text-[13px]
                    leading-[1.55]
                    text-[#354359]

                    lg:text-[12px]
                    xl:text-[14px]
                  "
              >
                {answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
