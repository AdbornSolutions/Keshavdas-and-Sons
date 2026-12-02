import { MapPin } from "lucide-react";
import australiaImage from "../assets/australia.webp";
import canadaImage from "../assets/canada.webp";
import japanImage from "../assets/japan.webp";
import ukImage from "../assets/uk.webp";
import usaImage from "../assets/usa.webp";
const markets = [
  {
    name: "USA",
    image: usaImage,
    imageAlt: "Manhattan skyline in New York, United States",
    description:
      "Supporting pharmaceutical sourcing enquiries with a focus on documentation, quality requirements, and market-specific compliance.",
  },
  {
    name: "United Kingdom",
    image: ukImage,
    imageAlt: "Big Ben and the Palace of Westminster, United Kingdom",
    description:
      "Connecting with UK buyers for product sourcing discussions, regulatory documentation, and reliable supply coordination.",
  },
  {
    name: "Australia",
    image: australiaImage,
    imageAlt: "Sydney Opera House in Australia",
    description:
      "Exploring opportunities for quality pharmaceutical supply with attention to local requirements and export documentation.",
  },
  {
    name: "Japan",
    image: japanImage,
    imageAlt: "Mount Fuji framed by cherry blossoms in Japan",
    description:
      "Supporting enquiries that prioritize product standards, quality assurance, and precise regulatory coordination.",
  },
  {
    name: "Canada",
    image: canadaImage,
    imageAlt: "CN Tower and Toronto skyline in Canada",
    description:
      "Discussing pharmaceutical sourcing needs with an emphasis on transparent documentation and market-specific expectations.",
  },
];

export default function MarketsWeServe() {
  return (
    <section
      id="markets-we-serve"
      aria-labelledby="markets-we-serve-heading"
      className="w-full bg-[#FBFCFE] text-[#0B1B43]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] lg:min-w-[90%] flex-col px-5 pb-12 pt-12 sm:px-10 sm:pb-14 sm:pt-14 lg:min-h-[550px] lg:px-[72px] lg:pb-[56px] lg:pt-[50px] xl:min-h-[570px] xl:px-[86px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <h2
            id="markets-we-serve-heading"
            className="font-serif text-[32px] font-bold leading-[1.12] tracking-[-0.035em] text-[#091B42] sm:text-[38px] lg:text-[43px] xl:text-[46px]"
          >
            Markets We Serve
          </h2>

          <span
            aria-hidden="true"
            className="mt-[13px] block h-[3px] w-[60px] bg-[#F58220] sm:w-[66px]"
          />

          <p className="mt-[17px] max-w-[780px] text-[14px] leading-[1.65] text-[#35435A] sm:text-[15px] lg:text-[16px]">
            Connecting with international pharmaceutical buyers across key
            global markets, with a focus on responsible sourcing, quality
            documentation, and regulatory alignment.
          </p>
        </div>

        <div className="mt-[27px] grid grid-cols-1 items-stretch gap-[16px] sm:grid-cols-2 sm:gap-[18px] lg:grid-cols-5 lg:gap-[16px] xl:mt-[31px] xl:gap-[20px]">
          {markets.map(({ name, image, imageAlt, description }) => (
            <article
              key={name}
              className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-[#E7EAF0] bg-white shadow-[0_5px_15px_rgba(15,38,70,0.09)]"
            >
              <div className="h-[160px] w-full shrink-0 overflow-hidden bg-[#DDECF7] sm:h-[165px] lg:h-[125px] xl:h-[150px]">
                <img
                  src={image}
                  alt={imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col px-[16px] pb-[20px] pt-[15px] lg:px-[12px] lg:pb-[18px] xl:px-[17px] xl:pb-[22px]">
                <div className="flex min-w-0 items-center gap-[8px]">
                  <MapPin
                    size={23}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className="h-[23px] w-[23px] shrink-0 text-[#F58917]"
                  />
                  <h3 className="min-w-0 text-[16px] font-bold leading-[1.3] text-[#101B33] lg:text-[15px] xl:text-[17px]">
                    {name}
                  </h3>
                </div>
                <p className="mt-[10px] text-[13px] leading-[1.55] text-[#2F3D52] sm:text-[14px] lg:text-[12px] xl:text-[14px]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
