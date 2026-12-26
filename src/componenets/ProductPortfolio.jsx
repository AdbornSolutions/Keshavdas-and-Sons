import { useState } from "react";
import adhdWakefulness from "../data/products/adhdWakefulness";
import antiParasite from "../data/products/antiParasite";
import edMedicines from "../data/products/edMedicines";
import steroids from "../data/products/steroids";
import { ProductEnquiryPopup } from "../pages/ProductDetails";

const catalogProducts = [
  ...antiParasite.products,
  ...edMedicines.products,
  ...steroids.products,
  ...adhdWakefulness.products,
];
const catalogCategories = [
  antiParasite,
  edMedicines,
  steroids,
  adhdWakefulness,
];

const requestedProducts = [
  { name: "IVERVID", match: "IVERVID 3 MG" },
  { name: "FENBENZIL", match: "FENBENZIL 150 MG" },
  { name: "MEBLOL", match: "MEBLOL 100 MG" },
  { name: "BLUEFORCE", match: "BLUEFORCE 1-50 MG" },
  { name: "MODAFEEL", match: "MODAFEEL 200 MG" },
  { name: "DUTPRO", match: "IVERVID 6 MG" },
  { name: "MINPRO 1 MG / 5 MG", match: "MEBLOL 100 MG" },
  { name: "OXALONE 50 MG", match: "OXALONE 20 MG (JEERIMA)" },
  { name: "CLENJEE 40 MG / 60 MG", match: "CLENJEE 40 MG" },
  { name: "D DOXY 100 MG", match: "MEBLOL 100 MG" },
];

const products = requestedProducts.map(({ name, match }, index) => {
  const product = catalogProducts.find((item) => item.name === match);
  const categorySlug =
    product?.therapeuticCategory === "Erectile Dysfunction Medicines"
      ? edMedicines.slug
      : product?.therapeuticCategory === "Antiparasitic Medicines"
        ? antiParasite.slug
        : product?.therapeuticCategory === "ADHD & Wakefulness Medicines"
          ? adhdWakefulness.slug
          : steroids.slug;

  return {
    ...product,
    name,
    id: index + 1,
    categorySlug,
    description: product?.shortDescription || product?.subtitle || name,
  };
});

export default function ProductPortfolio({ onProductClick = () => {} }) {
  const [enquiryProduct, setEnquiryProduct] = useState(null);
  const enquiryCategory = catalogCategories.find(
    (category) => category.slug === enquiryProduct?.categorySlug,
  );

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
                          object-contain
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
                  <button
                    type="button"
                    onClick={() => setEnquiryProduct(product)}
                    className="
                      mt-auto pt-[7px]
                      text-[16px] font-semibold
                      leading-[1.2]
                      text-start
                      text-[#173B68]
                      hover:text-[#FF8C2C]
                      cursor-pointer
                    "
                  >
                    Enquire for Price
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {enquiryProduct && enquiryCategory && (
        <ProductEnquiryPopup
          product={enquiryProduct}
          category={enquiryCategory}
          onClose={() => setEnquiryProduct(null)}
        />
      )}
    </section>
  );
}
