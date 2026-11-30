import {
  ArrowRight,
  ClipboardPenLine,
  Handshake,
  Rocket,
  Search,
} from "lucide-react";

const processSteps = [
  {
    id: 1,
    title: "Share Your Requirements",
    description: "Tell us about your market and business needs.",
    icon: ClipboardPenLine,
  },
  {
    id: 2,
    title: "Evaluate & Align",
    description: "We review opportunities and align on the best model.",
    icon: Search,
  },
  {
    id: 3,
    title: "Partner Onboard",
    description: "Finalize agreements and compliance.",
    icon: Handshake,
  },
  {
    id: 4,
    title: "Grow Together",
    description: "Launch, support and expand in your market.",
    icon: Rocket,
  },
];

function ProcessStep({ step, index }) {
  const Icon = step.icon;

  return (
    <div
      className="
        relative flex min-w-0
        flex-col items-center
        text-center
      "
    >
      {/* ICON CIRCLE */}
      <div
        className="
          group relative z-10
          flex h-[76px] w-[76px]
          items-center justify-center
          rounded-full
          bg-[#FFFFFF]
          shadow-[0_4px_12px_rgba(0,0,0,0.08)]
          transition-transform duration-300
          hover:-translate-y-[4px]
          sm:h-[82px] sm:w-[82px]
          lg:h-[86px] lg:w-[86px]
          xl:h-[90px] xl:w-[90px]
        "
      >
        <Icon
          strokeWidth={1.55}
          className="
            h-[36px] w-[36px]
            text-[#0F4D91]
            transition-transform duration-300
            group-hover:scale-110
            sm:h-[41px] sm:w-[41px]
            xl:h-[46px] xl:w-[46px]
          "
        />
      </div>

      {/* STEP TITLE */}
      <h3
        className="
          mt-[15px]
          text-[16px]
          font-semibold
          leading-[1.25]
          text-white
          sm:text-[17px]
          xl:mt-[17px]
          xl:text-[19px]
        "
      >
        {step.title}
      </h3>

      {/* STEP DESCRIPTION */}
      <p
        className="
          mt-[7px]
          max-w-[225px]
          text-[13px]
          leading-[1.45]
          text-[#F0F5FF]
          sm:text-[14px]
          xl:text-[16px]
        "
      >
        {step.description}
      </p>

      {/* MOBILE CONNECTOR */}
      {index < processSteps.length - 1 && (
        <div
          aria-hidden="true"
          className="
            absolute -bottom-[37px]
            left-1/2
            flex h-[27px]
            -translate-x-1/2
            items-center justify-center
            text-white/75
            sm:hidden
          "
        >
          <div className="h-[22px] w-px bg-white/70" />
        </div>
      )}
    </div>
  );
}

export default function PartnershipProcess() {
  return (
    <section
      id="partnership-process"
      className="
        relative w-full
        overflow-hidden
        bg-[#104986]
        text-white
      "
    >
      {/* NAVY BLUE GRADIENT BACKGROUND */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(110deg,#0E417C_0%,#155899_50%,#0B3D78_100%)]
        "
      />

      {/* SOFT CENTER HIGHLIGHT */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[radial-gradient(ellipse_at_center,rgba(53,126,189,0.22)_0%,transparent_65%)]
        "
      />

      {/* SECTION CONTAINER */}
      <div
        className="
          relative z-10
          mx-auto flex w-full
          max-w-[1440px]
          lg:min-w-[90%]
          flex-col
          px-5 py-[45px]
          sm:px-8
          sm:py-[55px]
          lg:px-[65px]
          lg:py-[45px]
          xl:min-h-[300px]
          xl:px-[78px]
          xl:pt-[30px]
          xl:pb-[32px]
        "
      >
        {/* SECTION HEADING */}
        <div className="flex flex-col items-center text-center">
          <h2
            className="
              font-serif
              text-[30px]
              font-bold
              leading-[1.2]
              tracking-[-0.5px]
              text-white
              sm:text-[36px]
              xl:text-[41px]
            "
          >
            Our Partnership Process
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-[11px]
              block h-[3px] w-[64px]
              bg-[#FF841D]
            "
          />
        </div>

        {/* PROCESS STEPS */}
        <div
          className="
            relative mt-[43px]
            grid w-full
            grid-cols-1
            gap-y-[65px]
            sm:grid-cols-2
            sm:gap-x-[35px]
            sm:gap-y-[50px]
            lg:grid-cols-4
            lg:gap-x-[35px]
            lg:gap-y-0
            xl:mt-[30px]
          "
        >
          {/* DESKTOP CONNECTING ARROWS */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-x-0
              top-[44px]
              z-0 hidden
              lg:block
            "
          >
            <div className="grid grid-cols-4 gap-[35px]">
              {[0, 1, 2].map((item) => (
                <div key={item} className="relative">
                  <div
                    className="
                      absolute
                      left-[calc(50%+64px)]
                      top-0
                      flex w-[calc(100%-85px)]
                      items-center
                      text-white
                    "
                  >
                    <span className="h-px flex-1 bg-white/85" />
                    <ArrowRight
                      size={19}
                      strokeWidth={1.25}
                      className="-ml-[5px] shrink-0"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {processSteps.map((step, index) => (
            <ProcessStep key={step.id} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
