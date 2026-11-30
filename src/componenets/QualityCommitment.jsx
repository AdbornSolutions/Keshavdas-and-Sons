
import {
  ShieldCheck,
  Award,
  ClipboardCheck,
  Handshake,
} from "lucide-react";

const commitments = [
  {
    id: 1,
    title: "Product Safety",
    description:
      "Ensure safe and effective pharmaceutical products.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Consistent Quality",
    description:
      "Maintain high and reliable quality standards.",
    icon: Award,
  },
  {
    id: 3,
    title: "Regulatory Compliance",
    description:
      "Adhere to global regulatory and industry guidelines.",
    icon: ClipboardCheck,
  },
  {
    id: 4,
    title: "Customer Trust",
    description:
      "Build long-term trust through quality and transparency.",
    icon: Handshake,
  },
];

function CommitmentItem({ item, index }) {
  const Icon = item.icon;

  return (
    <article
      className={`
        group relative flex min-w-0
        flex-col items-center
        px-[15px] py-[12px]
        text-center
        sm:px-[25px]
        lg:px-[20px]
        xl:px-[30px]

        ${
          index % 2 !== 0
            ? "max-lg:border-l max-lg:border-[#BCD7F0]"
            : ""
        }

        ${
          index > 0
            ? "lg:border-l lg:border-[#BCD7F0]"
            : ""
        }
      `}
    >
      {/* ICON */}
      <div
        className="
          flex h-[65px] w-[65px]
          items-center justify-center
          sm:h-[72px] sm:w-[72px]
          xl:h-[78px] xl:w-[78px]
        "
      >
        <Icon
          strokeWidth={1.5}
          className="
            h-[53px] w-[53px]
            text-[#0756A2]
            transition-transform duration-300
            group-hover:scale-110
            sm:h-[58px] sm:w-[58px]
            xl:h-[64px] xl:w-[64px]
          "
        />
      </div>

      {/* TITLE */}
      <h3
        className="
          mt-[12px]
          text-[16px] font-bold
          leading-[1.25]
          text-[#0B2F66]
          sm:text-[18px]
          lg:text-[17px]
          xl:text-[20px]
        "
      >
        {item.title}
      </h3>

      {/* DESCRIPTION */}
      <p
        className="
          mt-[8px]
          max-w-[245px]
          text-[13px]
          leading-[1.45]
          text-[#243D65]
          sm:text-[14px]
          lg:text-[14px]
          xl:text-[16px]
        "
      >
        {item.description}
      </p>
    </article>
  );
}

export default function QualityCommitment() {
  return (
    <section
      id="quality-commitment"
      aria-labelledby="quality-commitment-heading"
      className="
        relative isolate
        w-full overflow-hidden
        bg-[#EFF8FF]
      "
    >
      {/* BACKGROUND GRADIENT */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[radial-gradient(ellipse_at_center,#FFFFFF_0%,#F5FAFF_55%,#E7F4FF_100%)]
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative z-10
          mx-auto flex w-full
          max-w-[1440px]
          flex-col
          px-5 py-[55px]
          sm:px-10 sm:py-[65px]
          lg:px-[60px]
          lg:py-[55px]
          xl:min-h-[400px]
          xl:px-[80px]
          xl:py-[65px]
        "
      >
        {/* SECTION HEADING */}
        <div className="flex flex-col items-center text-center">
          <h2
            id="quality-commitment-heading"
            className="
              font-serif
              text-[30px]
              font-bold
              leading-[1.15]
              tracking-[-0.6px]
              text-[#0B326A]
              sm:text-[36px]
              lg:text-[39px]
              xl:text-[42px]
            "
          >
            Our Quality Commitment
          </h2>

          {/* ORANGE UNDERLINE */}
          <span
            className="
              mt-[12px]
              block h-[3px] w-[65px]
              bg-[#FF790B]
            "
          />
        </div>

        {/* COMMITMENT COLUMNS */}
        <div
          className="
            mt-[42px]
            grid w-full
            grid-cols-2
            gap-y-[35px]
            sm:gap-y-[45px]
            lg:mt-[50px]
            lg:grid-cols-4
            lg:gap-y-0
          "
        >
          {commitments.map((item, index) => (
            <CommitmentItem
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
