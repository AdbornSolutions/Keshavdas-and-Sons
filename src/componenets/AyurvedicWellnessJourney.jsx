
import { ArrowUpRight, Leaf, CookingPot, Handshake } from "lucide-react";
import { Link } from "react-router-dom";

import BotanicalArtwork from "../assets/ayurveda-botanical-artwork.webp";

const journeySteps = [
  {
    id: 1,
    title: "Discover",
    description:
      "Explore a diverse range of authentic Ayurvedic and herbal formulations.",
    icon: Leaf,
    background: "#F3F3E8",
    border: "#C8D6B8",
    iconBackground: "#E0E9C7",
    iconColor: "#377C34",
    decoration: "leaf",
  },
  {
    id: 2,
    title: "Choose",
    description:
      "Find the right formulations based on your market needs and requirements.",
    icon: CookingPot,
    background: "#FFF3E8",
    border: "#F2D6BE",
    iconBackground: "#FFE2C2",
    iconColor: "#B65419",
    decoration: "wave",
  },
  {
    id: 3,
    title: "Connect",
    description:
      "Partner with us for reliable, transparent and global Ayurvedic sourcing.",
    icon: Handshake,
    background: "#F3F4E6",
    border: "#B9CBA8",
    iconBackground: "#DFE9C5",
    iconColor: "#246B43",
    decoration: "globe",
  },
];

function DecorativeArtwork({ type }) {
  if (type === "leaf") {
    return (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        aria-hidden="true"
        className="
          pointer-events-none
          absolute bottom-0 right-0
          h-[120px] w-[160px]
          opacity-25
        "
      >
        <path
          d="M30 120C54 83 96 64 154 51"
          stroke="#7A9A5D"
          strokeWidth="2"
        />
        <path
          d="M66 98C46 68 55 48 85 41C92 66 84 86 66 98Z"
          fill="#9DBB83"
        />
        <path
          d="M100 75C102 44 123 28 151 30C147 54 131 69 100 75Z"
          fill="#9DBB83"
        />
        <path
          d="M42 113C21 91 8 88 0 91"
          stroke="#7A9A5D"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "wave") {
    return (
      <svg
        viewBox="0 0 300 120"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
        className="
          pointer-events-none
          absolute bottom-0 left-0
          h-[115px] w-full
          opacity-50
        "
      >
        <path
          d="
            M0 95
            C60 85 90 38 150 62
            C215 88 243 22 300 35
            V120 H0 Z
          "
          fill="#F7D9BD"
        />
        <path
          d="
            M0 111
            C90 60 130 92 190 79
            C237 68 270 80 300 64
            V120 H0 Z
          "
          fill="#E9BE99"
          opacity="0.45"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 170 120"
      fill="none"
      aria-hidden="true"
      className="
        pointer-events-none
        absolute bottom-[-10px] right-[-15px]
        h-[130px] w-[170px]
        opacity-25
      "
    >
      <circle
        cx="95"
        cy="93"
        r="72"
        stroke="#8AA87C"
        strokeWidth="2"
      />
      <ellipse
        cx="95"
        cy="93"
        rx="34"
        ry="72"
        stroke="#8AA87C"
        strokeWidth="2"
      />
      <path
        d="M23 93H167M34 57H156M34 128H156"
        stroke="#8AA87C"
        strokeWidth="2"
      />
    </svg>
  );
}

function JourneyCard({ step }) {
  const Icon = step.icon;

  return (
    <article
      className="
        group relative
        flex min-w-0 flex-col
        overflow-hidden
        rounded-[22px]
        border
        p-[22px]
        transition-all duration-300
        hover:-translate-y-[5px]
        hover:shadow-[0_15px_35px_rgba(22,52,98,0.10)]
        sm:p-[24px]
        lg:min-h-[315px]
        xl:min-h-[340px]
        xl:rounded-[25px]
        xl:p-[26px]
      "
      style={{
        backgroundColor: step.background,
        borderColor: step.border,
      }}
    >
      <DecorativeArtwork type={step.decoration} />

      {/* Icon */}
      <div
        className="
          relative z-10
          flex h-[63px] w-[63px]
          shrink-0 items-center justify-center
          rounded-full
          sm:h-[72px] sm:w-[72px]
          xl:h-[78px] xl:w-[78px]
        "
        style={{
          backgroundColor: step.iconBackground,
          color: step.iconColor,
        }}
      >
        <Icon
          size={35}
          strokeWidth={1.6}
          className="xl:h-[40px] xl:w-[40px]"
        />
      </div>

      {/* Title */}
      <h3
        className="
          relative z-10
          mt-[22px]
          font-serif
          text-[30px] font-semibold
          leading-[1.1]
          tracking-[-0.6px]
          text-[#153462]
          sm:text-[34px]
          xl:mt-[25px]
          xl:text-[37px]
        "
      >
        {step.title}
      </h3>

      {/* Orange line */}
      <span
        className="
          relative z-10
          mt-[14px] block
          h-[3px] w-[43px]
          bg-[#FF832E]
        "
      />

      {/* Description */}
      <p
        className="
          relative z-10
          mt-[18px]
          max-w-[270px]
          text-[14px] font-normal
          leading-[1.55]
          text-[#284774]
          sm:text-[15px]
          xl:mt-[20px]
          xl:text-[16px]
        "
      >
        {step.description}
      </p>
    </article>
  );
}

export default function AyurvedicWellnessJourney() {
  return (
    <section
      id="ayurvedic-wellness-journey"
      className="
        relative w-full
        overflow-hidden
        bg-[#FFF9F0]
      "
    >
      {/* Subtle botanical texture */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          opacity-40
        "
        style={{
          backgroundImage: `
            radial-gradient(
              circle at 10% 20%,
              rgba(215, 190, 145, 0.12),
              transparent 30%
            ),
            radial-gradient(
              circle at 90% 80%,
              rgba(195, 169, 118, 0.1),
              transparent 35%
            )
          `,
        }}
      />

      {/* Main container */}
      <div
        className="
          relative mx-auto
          grid w-full
          max-w-[1440px]
          lg:min-w-[90%]
          grid-cols-1
          items-center
          gap-[30px]
          px-5 py-[45px]
          sm:px-8 sm:py-[60px]
          lg:grid-cols-[36%_minmax(0,1fr)]
          lg:gap-[45px]
          lg:px-[65px]
          xl:min-h-[660px]
          xl:grid-cols-[430px_minmax(0,1fr)]
          xl:gap-[60px]
          xl:px-[78px]
          xl:py-[35px]
        "
      >
        {/* LEFT BOTANICAL ARTWORK */}
        <div
          className="
            relative mx-auto
            w-full max-w-[530px]
            lg:max-w-none
          "
        >
          <img
            src={BotanicalArtwork}
            alt="Ayurvedic botanical ingredients including neem, tulsi and ashwagandha"
            loading="lazy"
            className="
              block h-auto w-full
              object-contain
              mix-blend-multiply
              rounded-[36px]
            "
          />
        </div>

        {/* RIGHT CONTENT */}
        <div
          className="
            relative flex min-w-0
            flex-col items-start
            lg:py-[30px]
          "
        >
          {/* Decorative floral element */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute right-[-20px] top-[-20px]
              hidden text-[#D8B68F]/30
              xl:block
            "
          >
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
            >
              {Array.from({ length: 12 }).map((_, index) => (
                <ellipse
                  key={index}
                  cx="60"
                  cy="27"
                  rx="10"
                  ry="26"
                  stroke="currentColor"
                  strokeWidth="1"
                  transform={`rotate(${index * 30} 60 60)`}
                />
              ))}
              <circle
                cx="60"
                cy="60"
                r="15"
                stroke="currentColor"
              />
            </svg>
          </div>

          {/* Eyebrow */}
          <div className="flex items-center gap-[12px]">
            <span
              className="
                h-[2px] w-[26px]
                bg-[#1C573F]
              "
            />

            <p
              className="
                text-[12px]
                font-semibold
                tracking-[0.5px]
                text-[#19533F]
                sm:text-[14px]
                xl:text-[15px]
              "
            >
              Our Ayurvedic Wellness Journey
            </p>
          </div>

          {/* Heading */}
          <h2
            className="
              mt-[14px]
              font-serif
              text-[39px]
              font-medium
              leading-[1.1]
              tracking-[-1.2px]
              text-[#153462]
              sm:text-[49px]
              lg:text-[48px]
              xl:mt-[16px]
              xl:text-[56px]
              xl:tracking-[-1.7px]
            "
          >
            Ayurvedic Wellness
            <br className="hidden xl:block" />
            {" "}Journey
          </h2>

          {/* Subheading */}
          <p
            className="
              mt-[19px]
              text-[10px] font-semibold
              uppercase
              leading-[1.8]
              tracking-[2px]
              text-[#476D5C]
              sm:text-[12px]
              sm:tracking-[3px]
              xl:mt-[20px]
              xl:text-[13px]
              xl:tracking-[3.2px]
            "
          >
            Traditional Wisdom
            <span className="mx-[10px] text-[#FF832E]">
              •
            </span>
            Careful Selection
            <span className="mx-[10px] text-[#FF832E]">
              •
            </span>
            Global Access
          </p>

          {/* Description */}
          <p
            className="
              mt-[23px]
              max-w-[780px]
              text-[14px]
              leading-[1.6]
              text-[#506581]
              sm:text-[16px]
              xl:mt-[24px]
              xl:text-[17px]
            "
          >
            A seamless journey to source authentic
            Ayurvedic and herbal formulations, combining
            time-tested knowledge with international
            quality and service standards.
          </p>

          {/* THREE JOURNEY CARDS */}
          <div
            className="
              mt-[30px]
              grid w-full
              grid-cols-1
              gap-[16px]
              sm:grid-cols-3
              sm:gap-[12px]
              lg:mt-[36px]
              xl:mt-[40px]
              xl:gap-[18px]
            "
          >
            {journeySteps.map((step) => (
              <JourneyCard
                key={step.id}
                step={step}
              />
            ))}
          </div>

          {/* Optional bottom CTA */}
          <Link
            to="/ayurveda/categories"
            className="
              mt-[28px]
              inline-flex
              items-center gap-[9px]
              text-[13px] font-semibold
              text-[#153462]
              transition-colors duration-200
              hover:text-[#FF832E]
              sm:text-[14px]
              xl:hidden
            "
          >
            Explore Ayurvedic Products
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
