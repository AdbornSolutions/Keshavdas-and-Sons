import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import antiParasite from "../data/products/antiParasite";
import edMedicines from "../data/products/edMedicines";
import steroids from "../data/products/steroids";

const featuredNames = [
  "IVERVID 3 MG",
  "BLUEFORCE 1-50 MG",
  "MEBLOL 100 MG",
  "FENBENZIL 150 MG",
];
const featuredProducts = [
  antiParasite.products.find((product) => product.name === featuredNames[0]),
  edMedicines.products.find((product) => product.name === featuredNames[1]),
  antiParasite.products.find((product) => product.name === featuredNames[2]),
  antiParasite.products.find((product) => product.name === featuredNames[3]),
].filter(Boolean);

const relatedSteroidNames = [
  "ANAVAR 10MG (EVOLVE)",
  "ANAVAR MAXX 10 MG",
  "DANABOL 10MG (EVOLVE)",
  "DANABIX 10 MG",
  "WINSTROL 10 MG (EVOLVE)",
  "STANOBIX 10 MG",
];
const relatedSteroidProducts = relatedSteroidNames
  .map((name) => steroids.products.find((product) => product.name === name))
  .filter(Boolean);

// Show four requested products and six related steroid products.
const products = [...featuredProducts, ...relatedSteroidProducts].map(
  (product, index) => ({
    ...product,
    id: index + 1,
    categorySlug:
      product.therapeuticCategory === "Erectile Dysfunction Medicines"
        ? edMedicines.slug
        : product.therapeuticCategory === "Antiparasitic Medicines"
          ? antiParasite.slug
          : steroids.slug,
    description: product.shortDescription || product.subtitle,
  }),
);

export default function ProductPortfolio({
  onViewAll = () => {},
  onProductClick = () => {},
}) {
  return (
    <section className="w-full">
      <div
        className="
          mx-auto w-full max-w-[1440px]
          lg:min-w-[90%]
          px-[16px] py-[25px]
          sm:px-[35px]
          lg:px-[60px]
          xl:min-h-[510px]
          xl:px-[80px]
          xl:pt-[10px]
          xl:pb-0
        "
      >
        {/* SECTION HEADER */}
        <div
          className="
            mb-[28px] flex flex-col
            items-start justify-between gap-4
            sm:flex-row sm:items-end
            xl:mb-0 xl:h-[186px]
            xl:items-start
          "
        >
          <div className="max-w-[550px]">
            <h2
              className="
                text-[26px] font-bold
                leading-[1.45]
                tracking-[-0.5px]
                text-[#111111]
                sm:text-[31px]
                xl:text-[36px]
              "
            >
              Explore Our{" "}
              <span className="text-[#ff6f61]">
                Pharmaceutical
                <br className="hidden xl:block" /> Portfolio
              </span>
            </h2>

            <p
              className="
                mt-[6px] max-w-[470px]
                text-[13px] font-normal
                leading-[1.7]
                text-[#78889D]
                sm:text-[15px]
                xl:text-[16px]
              "
            >
              Browse selected medicines and formulations available for
              international product enquiries.
            </p>
          </div>

          {/* VIEW ALL PRODUCTS */}
          <button
            type="button"
            onClick={onViewAll}
            className="
              flex h-[44px] shrink-0
              cursor-pointer items-center
              justify-center gap-[8px]
              rounded-[7px]
              border border-[#E3E8EE]
              bg-white px-[22px]
              text-[14px] font-semibold
              text-[#171717]
              transition-all duration-200
              hover:border-[#FF8C2C]
              hover:text-[#FF8C2C]
              xl:mt-[112px]
            "
          >
            View All Products
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </button>
        </div>

        {/* PRODUCT GRID */}
        <div
          className="
            mt-[20px]
            grid grid-cols-2
            gap-[12px]
            sm:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
            xl:gap-[18px]
          "
        >
          {products.map((product) => {
            return (
              <article
                key={product.id}
                className="
                  group relative
                  flex min-w-0 flex-col
                  rounded-[20px]
                  border border-[#B9BFC6]
                  bg-[#F8F9FA]
                  p-[14px]
                  transition-all duration-300
                  hover:border-[#FF8C2C]
                  hover:shadow-lg
                  cursor-pointer
                "
              >
                {/* IMAGE AND BRAND BADGE */}
                <div className="relative mb-[28px] w-full">
                  {/* Product image */}
                  <button
                    type="button"
                    onClick={() => onProductClick(product)}
                    aria-label={`View ${product.name}`}
                    className="
                      relative block w-full
                      overflow-hidden
                      rounded-[14px]
                      bg-white
                      text-left
                    "
                  >
                    <div className="aspect-square w-full">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="
                          h-full w-full
                          object-cover
                          transition-transform duration-500
                          group-hover:scale-105
                          cursor-pointer
                        "
                      />
                    </div>
                  </button>
                </div>

                {/* PRODUCT INFORMATION */}
                <div className="relative flex min-w-0 flex-1 flex-col">
                  {/* Name and wishlist */}
                  <div className="flex items-start justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => onProductClick(product)}
                      className="
                        min-w-0 cursor-pointer
                        text-left text-[18px]
                        font-medium leading-[1.15]
                        text-[#173B68]
                      "
                    >
                      <span className="line-clamp-2">{product.name}</span>
                    </button>
                  </div>

                  {/* Description */}
                  <p
                    className="
                      mt-[7px] line-clamp-2
                      text-[14px]
                      leading-[1.3]
                      text-[#173B68]
                    "
                  >
                    {product.description}
                  </p>

                  {/* Enquiry instead of unverified price */}
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="
                      mt-auto pt-[7px]
                      text-[16px] font-semibold
                      leading-[1.2]
                      text-[#173B68]
                      hover:text-[#FF8C2C]
                    "
                  >
                    Enquire for Price
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
