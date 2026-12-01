import {
  Check,
  ClipboardCheck,
  CookingPot,
  Flower2,
  Leaf,
  PackageCheck,
  Sprout,
  Trees,
} from "lucide-react";

import JourneyBackground from "../assets/ayurveda-journey-background.webp";

/* ======================================
   AYURVEDA JOURNEY DATA
====================================== */

const journeySteps = [
  {
    id: "01",
    title: "Cultivate",
    icon: Sprout,
    description:
      "Sustainably sourced herbs from India's diverse and time-tested growing regions.",
  },
  {
    id: "02",
    title: "Prepare",
    icon: CookingPot,
    description:
      "Processed using traditional methods that preserve the natural qualities of herbs.",
  },
  {
    id: "03",
    title: "Verify",
    icon: ClipboardCheck,
    description:
      "Quality, purity and consistency reviewed through appropriate evaluation processes.",
  },
  {
    id: "04",
    title: "Deliver",
    icon: PackageCheck,
    description:
      "Responsible supply coordination to support international wellness markets.",
  },
];

const herbs = [
  {
    name: "Neem",
    subtitle: "Traditional botanical",
    icon: Leaf,
  },
  {
    name: "Tulsi",
    subtitle: "Aromatic herb",
    icon: Sprout,
  },
  {
    name: "Ashwagandha",
    subtitle: "Traditional root",
    icon: Trees,
  },
  {
    name: "Turmeric",
    subtitle: "Golden rhizome",
    icon: Flower2,
  },
];

/* ======================================
   LEFT HERBAL PANEL
====================================== */

function HerbalTreasures() {
  return (
    <div
      className="
        relative w-full
        overflow-hidden
        rounded-[20px]
        border border-[#B3AD70]/75
        bg-[#073420]/75
        p-[18px]
        backdrop-blur-[3px]
        sm:p-[20px]
        2xl:p-[22px]
      "
    >
      {/* Panel heading */}
      <div className="relative z-10">
        <div className="flex items-center gap-[12px]">
          <Leaf
            className="
              h-[42px] w-[42px]
              shrink-0 text-[#FF9436]
              sm:h-[48px] sm:w-[48px]
            "
            strokeWidth={1.2}
          />

          <div>
            <h3
              className="
                font-serif text-[25px]
                font-semibold
                leading-[1.07]
                tracking-[-0.5px]
                text-[#FFF0D0]
                sm:text-[28px]
                2xl:text-[30px]
              "
            >
              Nature&apos;s Herbal
              <br />
              Treasures
            </h3>

            <div
              className="
                mt-[11px]
                h-[2px] w-[65px]
                bg-[#FF9436]
              "
            />
          </div>
        </div>
      </div>

      {/* Herbs grid */}
      <div
        className="
          relative z-10
          mt-[20px]
          grid grid-cols-2
          gap-[10px]
          sm:gap-[12px]
        "
      >
        {herbs.map((herb) => {
          const Icon = herb.icon;

          return (
            <div
              key={herb.name}
              className="
                group flex min-w-0
                items-center
                gap-[9px]
                rounded-[12px]
                border border-[#A0A673]/40
                bg-[#0C3D28]/70
                p-[10px]
                transition-all duration-300
                hover:border-[#FF9436]/70
                hover:bg-[#164B32]
                sm:p-[12px]
              "
            >
              {/* Botanical icon */}
              <div
                className="
                  flex h-[43px] w-[43px]
                  shrink-0 items-center
                  justify-center
                  rounded-[8px]
                  bg-[#12482E]
                  sm:h-[48px] sm:w-[48px]
                "
              >
                <Icon
                  size={27}
                  strokeWidth={1.4}
                  className="text-[#A7C474]"
                />
              </div>

              {/* Herb content */}
              <div className="min-w-0">
                <h4
                  className="
                    font-serif
                    text-[13px]
                    font-semibold
                    leading-[1.2]
                    text-[#FFF0D0]
                    sm:text-[15px]
                  "
                >
                  {herb.name}
                </h4>

                <p
                  className="
                    mt-[4px]
                    text-[9px]
                    leading-[1.35]
                    text-[#E4E7D2]
                    sm:text-[10px]
                  "
                >
                  {herb.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom note */}
      <div
        className="
          mt-[15px]
          flex items-start
          gap-[8px]
          border-t border-[#A0A673]/25
          pt-[12px]
        "
      >
        <Check
          size={14}
          className="mt-[1px] shrink-0 text-[#FF9436]"
        />

        <p
          className="
            text-[10px]
            leading-[1.5]
            text-[#E5E7D4]
          "
        >
          Inspired by India&apos;s Ayurvedic traditions.
        </p>
      </div>
    </div>
  );
}

/* ======================================
   DESKTOP CURVED TIMELINE
====================================== */

function JourneyTimeline() {
  return (
    <svg
      viewBox="0 0 1000 290"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="
        pointer-events-none
        absolute left-0 top-0
        z-0 hidden
        h-[290px] w-full
        xl:block
      "
    >
      <defs>
        <linearGradient
          id="ayurveda-timeline-gradient"
          x1="0"
          y1="0"
          x2="1000"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0"
            stopColor="#F7E9C8"
            stopOpacity="0.25"
          />

          <stop
            offset="0.15"
            stopColor="#F7E9C8"
          />

          <stop
            offset="1"
            stopColor="#FFF0D5"
          />
        </linearGradient>
      </defs>

      {/* Cream curved connector */}
      <path
        d="
          M0 288
          C65 208 91 220 125 255
          C225 308 285 242 375 225
          C475 190 510 245 625 195
          C720 151 770 238 875 185
          C932 155 956 173 975 174
        "
        stroke="url(#ayurveda-timeline-gradient)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Arrow at the end */}
      <path
        d="M997 174L973 160L976 187Z"
        fill="#FFF0D5"
      />

      {/* Dots beneath each circle */}
      {[
        [125, 255],
        [375, 225],
        [625, 195],
        [875, 185],
      ].map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r="10"
          fill="#FFF0D5"
        />
      ))}
    </svg>
  );
}

/* ======================================
   INDIVIDUAL JOURNEY STEP
====================================== */

function JourneyStep({ step, index }) {
  const Icon = step.icon;

  // Elevated circles, matching the reference.
  const positions = [
    "xl:pt-[70px]",
    "xl:pt-[40px]",
    "xl:pt-[10px]",
    "xl:pt-0",
  ];

  return (
    <article
      className={`
        group relative z-10
        flex min-w-0
        flex-col items-center
        text-center
        ${positions[index]}
      `}
    >
      {/* Illustrated circle */}
      <div
        className="
          relative
          flex h-[130px] w-[130px]
          shrink-0
          items-center justify-center
          rounded-full
          border-[2px] border-[#FF9436]
          bg-[#073621]/50
          transition-all duration-300
          group-hover:border-[#FFC17B]
          group-hover:bg-[#164932]/75
          sm:h-[150px] sm:w-[150px]
          xl:h-[160px] xl:w-[160px]
        "
      >
        {/* Decorative inner surface */}
        <div
          className="
            absolute inset-[10px]
            rounded-full
            bg-[#B6C98A]/[0.04]
          "
        />

        {/* Main icon */}
        <Icon
          strokeWidth={1.1}
          className="
            relative z-10
            h-[65px] w-[65px]
            text-[#E9DFB8]
            transition-transform duration-500
            group-hover:scale-110
            sm:h-[74px] sm:w-[74px]
            xl:h-[86px] xl:w-[86px]
          "
        />

        {/* Additional botanical styling */}
        {index === 0 && (
          <Leaf
            size={31}
            strokeWidth={1.1}
            className="
              absolute bottom-[14px] right-[8px]
              rotate-[-30deg]
              text-[#A8C27F]
            "
          />
        )}

        {index === 1 && (
          <Sprout
            size={29}
            strokeWidth={1.1}
            className="
              absolute bottom-[12px] left-[8px]
              text-[#A8C27F]
            "
          />
        )}

        {index === 2 && (
          <Leaf
            size={31}
            strokeWidth={1.1}
            className="
              absolute bottom-[12px] right-[5px]
              rotate-[20deg]
              text-[#A8C27F]
            "
          />
        )}

        {index === 3 && (
          <Sprout
            size={30}
            strokeWidth={1.1}
            className="
              absolute top-[9px] right-[12px]
              text-[#A8C27F]
            "
          />
        )}
      </div>

      {/* Number, title, description */}
      <div
        className="
          mt-[36px]
          flex w-full
          flex-col items-center
          xl:mt-[65px]
        "
      >
        <span
          className="
            font-serif
            text-[30px]
            font-semibold
            leading-none
            text-[#FF8B2A]
            xl:text-[35px]
          "
        >
          {step.id}
        </span>

        <h3
          className="
            mt-[7px]
            font-serif
            text-[30px]
            font-semibold
            leading-[1.08]
            text-[#FFF0D0]
            xl:text-[36px]
          "
        >
          {step.title}
        </h3>

        {/* Orange underline */}
        <span
          className="
            mt-[16px]
            h-[2px] w-[52px]
            bg-[#FF9436]
          "
        />

        <p
          className="
            mt-[18px]
            max-w-[190px]
            text-[13px]
            leading-[1.5]
            text-[#F1EAD7]
            sm:text-[14px]
            xl:text-[16px]
          "
        >
          {step.description}
        </p>
      </div>
    </article>
  );
}

/* ======================================
   MAIN SECTION
====================================== */

export default function AyurvedaJourney() {
  return (
    <section
      id="ayurveda-journey"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#063522]
        text-[#FFF0D0]
      "
    >
      {/* FULL BACKGROUND - NEVER CROPPED */}
      <img
        src={JourneyBackground}
        alt=""
        aria-hidden="true"
        draggable="false"
        className="
          pointer-events-none
          absolute inset-0
          -z-20
          h-full w-full
          object-cover
          select-none
        "
      />

      {/* Contrast on smaller screens */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          -z-10
          bg-[#032719]/45
          sm:bg-[#032719]/25
          xl:bg-transparent
        "
      />

      {/* Content container */}
      <div
        className="
          relative mx-auto
          w-full max-w-[1728px]
          px-5 py-[55px]
          sm:px-10 sm:py-[70px]
          lg:px-[65px]
          xl:min-h-[760px]
          xl:px-[7.7%]
          xl:pt-[97px]
          xl:pb-[80px]
          2xl:min-h-[864px]
        "
      >
        <div
          className="
            grid grid-cols-1
            gap-[60px]
            lg:grid-cols-[360px_minmax(0,1fr)]
            lg:gap-[45px]
            xl:grid-cols-[425px_minmax(0,1fr)]
            xl:gap-[65px]
          "
        >
          {/* LEFT CONTENT */}
          <div className="min-w-0">
            {/* Eyebrow */}
            <div className="flex items-center gap-[12px]">
              <span
                className="
                  h-[2px] w-[27px]
                  bg-[#FF9436]
                "
              />

              <span
                className="
                  text-[12px]
                  font-semibold
                  uppercase
                  tracking-[1.6px]
                  text-[#FFF0D0]
                  sm:text-[14px]
                  2xl:text-[16px]
                "
              >
                Our Ayurveda Journey
              </span>
            </div>

            {/* Main heading */}
            <h2
              className="
                mt-[21px]
                font-serif
                text-[46px]
                font-semibold
                leading-[0.97]
                tracking-[-1.4px]
                text-[#FFF0D0]
                sm:text-[58px]
                lg:text-[54px]
                xl:text-[65px]
                2xl:text-[70px]
              "
            >
              From Source to

              <span
                className="
                  mt-[6px] block
                  text-[#FF8B2A]
                "
              >
                Wellness.
              </span>
            </h2>

            {/* Description */}
            <p
              className="
                mt-[26px]
                max-w-[425px]
                text-[15px]
                leading-[1.55]
                text-[#F1EAD7]
                sm:text-[17px]
                xl:text-[19px]
              "
            >
              A transparent and thoughtful journey that
              brings authentic Ayurvedic ingredients from
              India&apos;s rich bio-regions to global wellness
              markets.
            </p>

            {/* Nature's Herbal Treasures */}
            <div className="mt-[29px]">
              <HerbalTreasures />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative min-w-0">
            {/* Curved line */}
            <JourneyTimeline />

            {/* Four journey stages */}
            <div
              className="
                relative z-10
                grid grid-cols-1
                gap-y-[55px]
                sm:grid-cols-2
                sm:gap-x-[32px]
                xl:grid-cols-4
                xl:gap-x-0
              "
            >
              {journeySteps.map((step, index) => (
                <JourneyStep
                  key={step.id}
                  step={step}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
