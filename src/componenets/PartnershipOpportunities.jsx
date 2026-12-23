// import { Box, Handshake, Network, Settings } from "lucide-react";

// import PartnershipBuilding from "../assets/partnership-building.webp";

// const opportunities = [
//   {
//     id: 1,
//     title: "Distribution Partnership",
//     description: "Distribute our pharmaceutical products in your market.",
//     icon: Box,
//   },
//   {
//     id: 2,
//     title: "Exclusive Territory",
//     description: "Explore exclusive or semi-exclusive market opportunities.",
//     icon: Network,
//   },
//   {
//     id: 3,
//     title: "Strategic Collaboration",
//     description: "Co-develop and expand product portfolios.",
//     icon: Handshake,
//   },
//   {
//     id: 4,
//     title: "Contract Manufacturing",
//     description:
//       "Leverage our manufacturing capabilities for your requirements.",
//     icon: Settings,
//   },
// ];

// function OpportunityCard({ opportunity }) {
//   const Icon = opportunity.icon;

//   return (
//     <article
//       className="
//         group flex min-w-0
//         items-start gap-[14px]
//         rounded-[12px]
//         border border-[#BFD9F0]
//         bg-[#F8FBFF]
//         px-[17px] py-[16px]
//         shadow-[0_3px_8px_rgba(16,50,100,0.035)]
//         transition-all duration-300
//         hover:-translate-y-[3px]
//         hover:border-[#FF9436]
//         hover:shadow-[0_10px_22px_rgba(16,50,100,0.09)]
//         sm:gap-[17px]
//         lg:min-h-[112px]
//         xl:px-[20px]
//         xl:py-[19px]
//       "
//     >
//       {/* Orange outline icon */}
//       <div className="shrink-0 pt-[2px]">
//         <Icon
//           strokeWidth={1.6}
//           className="
//             h-[35px] w-[35px]
//             text-[#ff6f61]
//             transition-transform duration-300
//             group-hover:scale-110
//             sm:h-[39px] sm:w-[39px]
//             xl:h-[43px] xl:w-[43px]
//           "
//         />
//       </div>

//       {/* Content */}
//       <div className="min-w-0">
//         <h3
//           className="
//             text-[15px] font-bold
//             leading-[1.2]
//             tracking-[-0.2px]
//             text-[#0B2F66]
//             sm:text-[16px]
//             xl:text-[17px]
//           "
//         >
//           {opportunity.title}
//         </h3>

//         <p
//           className="
//             mt-[6px]
//             text-[12px]
//             leading-[1.4]
//             text-[#253D66]
//             sm:text-[13px]
//             xl:text-[14px]
//           "
//         >
//           {opportunity.description}
//         </p>
//       </div>
//     </article>
//   );
// }

// export default function PartnershipOpportunities() {
//   return (
//     <section id="partnership-opportunities" className="w-full">
//       <div
//         className="
//           mx-auto grid w-full
//           grid-cols-1
//           lg:min-h-[370px]
//           lg:grid-cols-[40%_minmax(0,1fr)]
//           2xl:min-h-[600px]
//         "
//       >
//         {/* LEFT IMAGE SECTION */}
//         <div
//           className="
//             relative w-full
//             overflow-hidden
//             aspect-[16/10]
//             lg:aspect-auto
//             lg:h-full
//           "
//         >
//           <img
//             src={PartnershipBuilding}
//             alt="Keshavdas and Sons pharmaceutical business facility"
//             loading="lazy"
//             className="
//               absolute inset-0
//               h-full w-full
//               object-cover object-center
//             "
//           />
//         </div>

//         {/* RIGHT CONTENT */}
//         <div
//           className="
//             flex min-w-0
//             flex-col justify-center
//             bg-[#EAF5FF]
//             px-5 py-[45px]
//             sm:px-10 sm:py-[55px]
//             lg:px-[35px]
//             lg:py-[30px]
//             xl:pl-[45px]
//             xl:pr-[65px]
//           "
//         >
//           {/* HEADING */}
//           <div>
//             <h2
//               className="
//                 font-serif
//                 text-[30px] font-bold
//                 leading-[1.15]
//                 tracking-[-0.6px]
//                 text-[#0B326A]
//                 sm:text-[36px]
//                 lg:text-[34px]
//                 xl:text-[40px]
//               "
//             >
//               Partnership Opportunities
//             </h2>

//             {/* Orange underline */}
//             <span
//               className="
//                 mt-[9px] block
//                 h-[3px] w-[65px]
//                 bg-[#ff6f61]
//               "
//             />

//             <p
//               className="
//                 mt-[13px]
//                 max-w-[730px]
//                 text-[13px]
//                 leading-[1.55]
//                 text-[#243D65]
//                 sm:text-[15px]
//                 xl:text-[16px]
//               "
//             >
//               We collaborate with global partners across diverse business
//               models:
//             </p>
//           </div>

//           {/* OPPORTUNITY CARDS */}
//           <div
//             className="
//               mt-[18px]
//               grid grid-cols-1
//               gap-[12px]
//               sm:grid-cols-2
//               sm:gap-[14px]
//               lg:gap-[13px]
//               xl:mt-[20px]
//             "
//           >
//             {opportunities.map((opportunity) => (
//               <OpportunityCard key={opportunity.id} opportunity={opportunity} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import {
  ShoppingCart,
  Laptop,
  Package,
  PackageCheck,
} from "lucide-react";

import PartnershipBuilding from "../assets/partnership-building.webp";

// ==========================================
// DROPSHIPPING PROCESS DATA
// ==========================================

const partnershipProcess = [
  {
    id: 1,
    title: "Customer Places Order",
    description:
      "Your customer orders medicines from your website, store, or channel.",
    icon: ShoppingCart,
  },
  {
    id: 2,
    title: "You Forward the Order",
    description:
      "Share the order details with us for processing.",
    icon: Laptop,
  },
  {
    id: 3,
    title: "We Pack & Ship Directly",
    description:
      "We pack the medicines and ship them directly to your customer.",
    icon: Package,
  },
  {
    id: 4,
    title: "Customer Receives the Order",
    description:
      "The order is delivered safely and on time.",
    icon: PackageCheck,
  },
];

// ==========================================
// PROCESS CARD
// ==========================================

function ProcessCard({ process }) {
  const Icon = process.icon;

  return (
    <article
      className="
        group flex min-w-0
        items-start gap-[14px]
        rounded-[12px]
        border border-[#BFD9F0]
        bg-[#F8FBFF]
        px-[17px] py-[16px]
        shadow-[0_3px_8px_rgba(16,50,100,0.035)]
        transition-all duration-300
        hover:-translate-y-[3px]
        hover:border-[#FF9436]
        hover:shadow-[0_10px_22px_rgba(16,50,100,0.09)]
        sm:gap-[17px]
        lg:min-h-[82px]
        xl:px-[20px]
        xl:py-[19px]
      "
    >
      {/* PROCESS ICON */}
      <div className="shrink-0 pt-[2px]">
        <Icon
          strokeWidth={1.6}
          className="
            h-[35px] w-[35px]
            text-[#ff6f61]
            transition-transform duration-300
            group-hover:scale-110
            sm:h-[39px] sm:w-[39px]
            xl:h-[43px] xl:w-[43px]
          "
        />
      </div>

      {/* PROCESS CONTENT */}
      <div className="min-w-0">
        <h3
          className="
            text-[15px] font-bold
            leading-[1.2]
            tracking-[-0.2px]
            text-[#0B2F66]
            sm:text-[16px]
            xl:text-[17px]
          "
        >
          {process.title}
        </h3>

        <p
          className="
            mt-[6px]
            text-[12px]
            leading-[1.4]
            text-[#253D66]
            sm:text-[13px]
            xl:text-[14px]
          "
        >
          {process.description}
        </p>
      </div>
    </article>
  );
}

// ==========================================
// PARTNERSHIP PROCESS SECTION
// ==========================================

export default function PartnershipOpportunities() {
  return (
    <section
      id="partnership-opportunities"
      className="w-full"
    >
      <div
        className="
          mx-auto grid w-full
          grid-cols-1
          lg:min-h-[370px]
          lg:grid-cols-[50%_minmax(0,1fr)]
          2xl:min-h-[600px]
        "
      >
        {/* =====================================
            LEFT IMAGE - UNCHANGED
        ===================================== */}
        <div
          className="
            relative w-full
            overflow-hidden
            aspect-[16/10]
            lg:aspect-auto
            lg:h-full
          "
        >
          <img
            src={PartnershipBuilding}
            alt="Keshavdas and Sons pharmaceutical business facility"
            loading="lazy"
            className="
              absolute inset-0
              h-full w-full
              object-cover object-center
            "
          />
        </div>

        {/* =====================================
            RIGHT SIDE - PARTNERSHIP PROCESS
        ===================================== */}
        <div
          className="
            flex min-w-0
            flex-col justify-center
            bg-[#EAF5FF]
            px-5 py-[45px]
            sm:px-10 sm:py-[55px]
            lg:px-[35px]
            lg:py-[30px]
            xl:pl-[45px]
            xl:pr-[65px]
          "
        >
          {/* HEADING */}
          <div>
            <h2
              className="
                font-serif
                text-[30px] font-bold
                leading-[1.15]
                tracking-[-0.6px]
                text-[#0B326A]
                sm:text-[36px]
                lg:text-[34px]
                xl:text-[40px]
              "
            >
              Partnership Process
            </h2>

            {/* ORANGE UNDERLINE */}
            <span
              className="
                mt-[9px] block
                h-[3px] w-[65px]
                bg-[#ff6f61]
              "
            />

            {/* DESCRIPTION */}
            <p
              className="
                mt-[13px]
                max-w-[730px]
                text-[13px]
                leading-[1.55]
                text-[#243D65]
                sm:text-[15px]
                xl:text-[16px]
              "
            >
              A simple and seamless dropshipping workflow
              for pharmaceutical exports.
            </p>
          </div>

          {/* =====================================
              PROCESS CARDS - VERTICAL LAYOUT
          ===================================== */}
          <div
            className="
              mt-[18px]
              grid grid-cols-1
              gap-[12px]
              sm:gap-[14px]
              lg:gap-[13px]
              xl:mt-[20px]
            "
          >
            {partnershipProcess.map((process) => (
              <ProcessCard
                key={process.id}
                process={process}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
