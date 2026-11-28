// import {
//   Check,
//   ClipboardCheck,
//   CookingPot,
//   Flower2,
//   Leaf,
//   PackageCheck,
//   Sprout,
//   Trees,
// } from "lucide-react";

// const journeySteps = [
//   {
//     id: "01",
//     title: "Cultivate",
//     icon: Sprout,
//     description:
//       "Sustainably sourced herbs from India's diverse and time-tested growing regions.",
//   },
//   {
//     id: "02",
//     title: "Prepare",
//     icon: CookingPot,
//     description:
//       "Processed using traditional methods that preserve the natural qualities of herbs.",
//   },
//   {
//     id: "03",
//     title: "Verify",
//     icon: ClipboardCheck,
//     description:
//       "Quality, purity and consistency reviewed through appropriate evaluation processes.",
//   },
//   {
//     id: "04",
//     title: "Deliver",
//     icon: PackageCheck,
//     description:
//       "Responsible supply coordination to support international wellness markets.",
//   },
// ];

// const herbs = [
//   {
//     name: "Neem",
//     subtitle: "Traditional botanical",
//     icon: Leaf,
//   },
//   {
//     name: "Tulsi",
//     subtitle: "Aromatic herb",
//     icon: Sprout,
//   },
//   {
//     name: "Ashwagandha",
//     subtitle: "Traditional root",
//     icon: Trees,
//   },
//   {
//     name: "Turmeric",
//     subtitle: "Golden rhizome",
//     icon: Flower2,
//   },
// ];

// function HerbPanel() {
//   return (
//     <div
//       className="
//         relative w-full
//         overflow-hidden
//         rounded-[20px]
//         border border-[#A0A673]/50
//         bg-[#0B3423]/80
//         p-[22px]
//         sm:p-[25px]
//         lg:max-w-[355px]
//         xl:max-w-[355px]
//       "
//     >
//       {/* Decorative glow */}
//       <div
//         className="
//           pointer-events-none
//           absolute -right-[70px] -top-[70px]
//           h-[170px] w-[170px]
//           rounded-full
//           bg-[#D2A357]/10
//           blur-[50px]
//         "
//       />

//       {/* Panel heading */}
//       <div className="relative z-10">
//         <div className="mb-[11px] flex items-center gap-[10px]">
//           <Leaf size={21} strokeWidth={1.6} className="text-[#F38B2F]" />

//           <span
//             className="
//               text-[10px] font-semibold
//               uppercase tracking-[2px]
//               text-[#F38B2F]
//             "
//           >
//             Botanical Heritage
//           </span>
//         </div>

//         <h3
//           className="
//             font-serif text-[25px]
//             font-semibold leading-[1.1]
//             text-[#F8ECD2]
//             sm:text-[29px]
//           "
//         >
//           Nature's Herbal
//           <br />
//           Treasures
//         </h3>

//         <div
//           className="
//             mt-[13px] h-[2px]
//             w-[45px] bg-[#F38B2F]
//           "
//         />
//       </div>

//       {/* Herb details */}
//       <div className="relative z-10 mt-[24px] grid grid-cols-2 gap-[13px]">
//         {herbs.map((herb) => {
//           const Icon = herb.icon;

//           return (
//             <div
//               key={herb.name}
//               className="
//                 flex min-w-0 flex-col
//                 gap-[8px]
//                 rounded-[12px]
//                 border border-[#ACBA90]/15
//                 bg-[#FFFFFF]/[0.045]
//                 p-[13px]
//                 transition-colors duration-300
//                 hover:bg-white/10
//               "
//             >
//               <div
//                 className="
//                   flex h-[34px] w-[34px]
//                   items-center justify-center
//                   rounded-full
//                   bg-[#F38B2F]/15
//                 "
//               >
//                 <Icon size={19} strokeWidth={1.5} className="text-[#F9B56B]" />
//               </div>

//               <div>
//                 <p
//                   className="
//                     font-serif text-[16px]
//                     font-semibold text-[#F8ECD2]
//                   "
//                 >
//                   {herb.name}
//                 </p>

//                 <p
//                   className="
//                     mt-[3px] text-[10px]
//                     leading-[1.4]
//                     text-[#C5D5BD]
//                   "
//                 >
//                   {herb.subtitle}
//                 </p>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Bottom statement */}
//       <div
//         className="
//           relative z-10
//           mt-[19px] flex items-center gap-[8px]
//           border-t border-[#A0A673]/25
//           pt-[14px]
//         "
//       >
//         <Check size={15} className="shrink-0 text-[#F38B2F]" />

//         <p
//           className="
//             text-[11px] leading-[1.5]
//             text-[#E1E5CF]
//           "
//         >
//           Inspired by India's rich Ayurvedic traditions.
//         </p>
//       </div>
//     </div>
//   );
// }

// function JourneyStep({ step }) {
//   const Icon = step.icon;

//   return (
//     <div
//       className="
//         group relative flex min-w-0
//         flex-col items-center
//         text-center
//         lg:items-start lg:text-left
//       "
//     >
//       {/* Illustration circle */}
//       <div
//         className="
//           relative z-10
//           flex h-[115px] w-[115px]
//           items-center justify-center
//           rounded-full
//           border-[1.5px] border-[#F38B2F]
//           bg-[#0B3423]/70
//           transition-all duration-500
//           group-hover:border-[#FFB16B]
//           group-hover:bg-[#164D34]
//           sm:h-[130px] sm:w-[130px]
//           xl:h-[145px] xl:w-[145px]
//         "
//       >
//         {/* Outer glow */}
//         <div
//           className="
//             absolute inset-[8px]
//             rounded-full
//             bg-[#F38B2F]/[0.035]
//           "
//         />

//         <Icon
//           className="
//             relative z-10
//             h-[54px] w-[54px]
//             text-[#E4D7A9]
//             transition-transform duration-500
//             group-hover:scale-110
//             sm:h-[62px] sm:w-[62px]
//             xl:h-[70px] xl:w-[70px]
//           "
//           strokeWidth={1.15}
//         />
//       </div>

//       {/* Step information */}
//       <div
//         className="
//           relative z-10
//           mt-[36px]
//           flex w-full flex-col
//           items-center
//           lg:items-start
//           xl:mt-[43px]
//         "
//       >
//         <span
//           className="
//             font-serif text-[29px]
//             font-semibold leading-none
//             text-[#F38B2F]
//             sm:text-[32px]
//             xl:text-[36px]
//           "
//         >
//           {step.id}
//         </span>

//         <h3
//           className="
//             mt-[8px]
//             font-serif
//             text-[29px] font-semibold
//             leading-[1.08]
//             text-[#F7E9C8]
//             sm:text-[33px]
//             xl:text-[37px]
//           "
//         >
//           {step.title}
//         </h3>

//         <span
//           className="
//             mt-[14px] h-[2px]
//             w-[48px]
//             bg-[#F38B2F]
//           "
//         />

//         <p
//           className="
//             mt-[16px]
//             max-w-[195px]
//             text-[13px]
//             leading-[1.5]
//             text-[#E1E5D3]
//             sm:text-[14px]
//             xl:text-[15px]
//           "
//         >
//           {step.description}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default function AyurvedaJourney() {
//   return (
//     <section
//       id="ayurveda-journey"
//       className="
//         relative w-full overflow-hidden
//         bg-[#073622]
//         text-[#F8ECD2]
//       "
//     >
//       {/* Subtle background effects */}
//       <div
//         aria-hidden="true"
//         className="
//           pointer-events-none absolute inset-0
//           opacity-80
//         "
//         style={{
//           backgroundImage: `
//             radial-gradient(
//               ellipse at 22% 40%,
//               rgba(26, 94, 59, 0.42),
//               transparent 48%
//             ),
//             radial-gradient(
//               ellipse at 85% 20%,
//               rgba(6, 38, 25, 0.85),
//               transparent 50%
//             ),
//             linear-gradient(
//               130deg,
//               #073622 0%,
//               #06301F 55%,
//               #052A1B 100%
//             )
//           `,
//         }}
//       />

//       {/* Decorative top leaves */}
//       <div
//         aria-hidden="true"
//         className="
//           pointer-events-none
//           absolute left-[-22px] top-[-32px]
//           rotate-[-28deg]
//           text-[#78A45C]/35
//         "
//       >
//         <Leaf size={145} strokeWidth={0.55} />
//       </div>

//       <div
//         aria-hidden="true"
//         className="
//           pointer-events-none
//           absolute right-[-25px] top-[-34px]
//           rotate-[35deg]
//           text-[#91AC66]/25
//         "
//       >
//         <Sprout size={125} strokeWidth={0.65} />
//       </div>

//       {/* Bottom botanical landscape */}
//       <svg
//         aria-hidden="true"
//         viewBox="0 0 1440 240"
//         preserveAspectRatio="none"
//         className="
//           pointer-events-none
//           absolute bottom-0 left-0
//           h-[175px] w-full
//           opacity-[0.18]
//           sm:h-[220px]
//         "
//       >
//         <path
//           d="
//             M0 155
//             C120 125 180 175 285 135
//             C380 95 435 165 530 110
//             C630 55 695 105 770 95
//             C870 75 920 130 1030 115
//             C1150 90 1220 150 1320 110
//             C1380 100 1410 120 1440 115
//           "
//           fill="none"
//           stroke="#B9AD76"
//           strokeWidth="2"
//         />

//         <path
//           d="
//             M0 190
//             C150 135 230 175 340 145
//             C440 120 520 165 630 130
//             C770 75 860 150 1000 130
//             C1150 100 1300 155 1440 120
//             V240 H0 Z
//           "
//           fill="#6F8E5B"
//         />

//         <path
//           d="
//             M0 215
//             C180 185 285 220 400 175
//             C550 150 650 200 800 160
//             C950 135 1100 205 1250 160
//             C1330 145 1390 170 1440 155
//             V240 H0 Z
//           "
//           fill="#2B6D44"
//         />
//       </svg>

//       {/* Main container */}
//       <div
//         className="
//           relative z-10
//           mx-auto w-full
//           max-w-[1440px]
//           px-5 py-[60px]
//           sm:px-10 sm:py-[75px]
//           lg:px-[65px]
//           xl:min-h-[720px]
//           xl:px-[105px]
//           xl:pt-[83px]
//           xl:pb-[85px]
//         "
//       >
//         <div
//           className="
//             grid grid-cols-1
//             gap-[55px]
//             lg:grid-cols-[355px_minmax(0,1fr)]
//             lg:gap-[52px]
//             xl:gap-[65px]
//           "
//         >
//           {/* LEFT CONTENT */}
//           <div className="min-w-0">
//             {/* Eyebrow */}
//             <div className="flex items-center gap-[12px]">
//               <span className="h-[2px] w-[25px] bg-[#F38B2F]" />

//               <span
//                 className="
//                   text-[12px] font-semibold
//                   uppercase
//                   tracking-[1.4px]
//                   text-[#F4E8D0]
//                   sm:text-[13px]
//                 "
//               >
//                 Our Ayurveda Journey
//               </span>
//             </div>

//             {/* Main heading */}
//             <h2
//               className="
//                 mt-[20px]
//                 font-serif
//                 text-[48px] font-semibold
//                 leading-[0.98]
//                 tracking-[-1.2px]
//                 text-[#FFF0D0]
//                 sm:text-[59px]
//                 lg:text-[53px]
//                 xl:text-[62px]
//               "
//             >
//               From Source to
//               <span
//                 className="
//                   mt-[5px] block
//                   text-[#F38B2F]
//                 "
//               >
//                 Wellness.
//               </span>
//             </h2>

//             {/* Description */}
//             <p
//               className="
//                 mt-[25px]
//                 max-w-[350px]
//                 text-[15px]
//                 leading-[1.6]
//                 text-[#E7E6D5]
//                 sm:text-[17px]
//                 xl:text-[18px]
//               "
//             >
//               A transparent and thoughtful journey that connects India's rich
//               Ayurvedic heritage with international wellness markets.
//             </p>

//             {/* Replaced India map panel */}
//             <div className="mt-[30px] lg:mt-[33px]">
//               <HerbPanel />
//             </div>
//           </div>

//           {/* RIGHT JOURNEY TIMELINE */}
//           <div className="relative min-w-0">
//             {/* Desktop flowing connection line */}
//             <svg
//               viewBox="0 0 800 190"
//               preserveAspectRatio="none"
//               fill="none"
//               aria-hidden="true"
//               className="
//                 pointer-events-none
//                 absolute left-0 top-[110px]
//                 z-0 hidden
//                 h-[160px] w-full
//                 lg:block
//                 xl:top-[125px]
//               "
//             >
//               {/* Subtle base line */}
//               <path
//                 d="
//                   M0 115
//                   C100 40 145 165 245 100
//                   S375 55 435 75
//                   S560 115 620 65
//                   S735 45 790 28
//                 "
//                 stroke="#F3DFC0"
//                 strokeOpacity="0.25"
//                 strokeWidth="3"
//                 fill="none"
//               />

//               {/* Animated flowing line */}
//               <path
//                 d="
//                   M0 115
//                   C100 40 145 165 245 100
//                   S375 55 435 75
//                   S560 115 620 65
//                   S735 45 790 28
//                 "
//                 stroke="#F3DFC0"
//                 strokeWidth="2.5"
//                 strokeLinecap="round"
//                 fill="none"
//                 strokeDasharray="9 12"
//                 className="
//                   animate-[journeyFlow_12s_linear_infinite]
//                   motion-reduce:animate-none
//                 "
//               />

//               <path d="M790 28L779 22L781 35Z" fill="#F3DFC0" />

//               {/* Connection points */}
//               <circle cx="120" cy="94" r="7" fill="#F3DFC0" />
//               <circle cx="325" cy="80" r="7" fill="#F3DFC0" />
//               <circle cx="535" cy="90" r="7" fill="#F3DFC0" />
//               <circle cx="720" cy="48" r="7" fill="#F3DFC0" />
//             </svg>

//             {/* Four steps */}
//             <div
//               className="
//                 relative z-10
//                 grid grid-cols-1
//                 gap-y-[60px]
//                 sm:grid-cols-2
//                 sm:gap-x-[35px]
//                 lg:grid-cols-4
//                 lg:gap-x-[18px]
//                 xl:gap-x-[24px]
//               "
//             >
//               {journeySteps.map((step) => (
//                 <JourneyStep key={step.id} step={step} />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes journeyFlow {
//           from {
//             stroke-dashoffset: 0;
//           }

//           to {
//             stroke-dashoffset: -210;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }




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
