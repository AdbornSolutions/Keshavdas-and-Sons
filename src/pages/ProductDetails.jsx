import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  Box,
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  Download,
  Factory,
  Globe2,
  Home,
  Layers3,
  Package,
  PackageCheck,
  Pill,
  Plane,
  Send,
  ShieldCheck,
  Target,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Link, Navigate, useParams } from "react-router-dom";

import { getProduct } from "../data/productCatalog";

/* =====================================
   FADE UP SCROLL ANIMATION
===================================== */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const viewport = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -60px 0px",
};

/* =====================================
   UTILITIES
===================================== */

const enquiryLink = (product, category) => {
  const params = new URLSearchParams({
    product: product.name,
    category: category.title,
  });

  return `/contact?${params.toString()}`;
};

const getImages = (product) => {
  if (product.images?.length) {
    return product.images.filter(Boolean);
  }

  return product.image ? [product.image] : [];
};

const getSpecifications = (product, category) =>
  [
    {
      icon: Pill,
      label: "Molecule",
      value: product.molecule,
    },
    {
      icon: Factory,
      label: "Manufacturer",
      value: product.manufacturer,
    },
    {
      icon: Layers3,
      label: "Strength",
      value: product.strength,
    },
    {
      icon: Pill,
      label: "Dosage Form",
      value: product.dosageForm,
    },
    {
      icon: Target,
      label: "Therapeutic Category",
      value: product.therapeuticCategory || category.title,
    },
    {
      icon: Box,
      label: "Packing",
      value: product.packing,
    },
    {
      icon: CalendarDays,
      label: "Shelf Life",
      value: product.shelfLife,
    },
    {
      icon: Factory,
      label: "Supply Type",
      value: product.supplyType,
    },
    {
      icon: BadgeDollarSign,
      label: "Price Note",
      value: product.priceNote,
    },
  ].filter((item) => item.value);

/* =====================================
   SECTION HEADING
===================================== */

function SectionTitle({ children }) {
  return (
    <div>
      <h2
        className="
          text-[23px] font-bold
          leading-[1.2]
          tracking-[-0.6px]
          text-[#102D5B]
          sm:text-[26px]
          xl:text-[29px]
        "
      >
        {children}
      </h2>

      <span
        className="
          mt-[9px] block
          h-[3px] w-[45px]
          bg-[#FF781F]
        "
      />
    </div>
  );
}

/* =====================================
   PRODUCT IMAGE GALLERY
===================================== */

function ProductGallery({ product, selectedImage, setSelectedImage }) {
  const images = getImages(product);

  return (
    <div className="min-w-0">
      {/* Main image */}
      <div
        className="
          relative flex w-full
          items-center justify-center
          overflow-hidden
          rounded-[17px]
          bg-[#EDF3FA]
          aspect-[1.38/1]
          sm:aspect-[1.45/1]
          lg:aspect-[1.2/1]
        "
      >
        {images.length ? (
          <img
            key={images[selectedImage] || images[0]}
            src={images[selectedImage] || images[0]}
            alt={`${product.name} view ${selectedImage + 1}`}
            className="
              h-full w-full
              object-contain
              p-[20px]
              transition-all duration-300
              sm:p-[30px]
            "
          />
        ) : (
          <Package size={70} className="text-[#9CADC2]" strokeWidth={1} />
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div
          className="
            mt-[13px]
            grid grid-cols-4
            gap-[10px]
            sm:gap-[13px]
          "
        >
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setSelectedImage(index)}
              aria-label={`View ${product.name} image ${index + 1}`}
              aria-pressed={selectedImage === index}
              className={`
                flex w-full
                items-center justify-center
                overflow-hidden
                rounded-[11px]
                border-[2px]
                bg-[#EDF3FA]
                aspect-[1.4/1]
                transition-colors duration-200
                ${
                  selectedImage === index
                    ? "border-[#FF781F]"
                    : "border-transparent hover:border-[#A7BBD4]"
                }
              `}
            >
              <img
                src={image}
                alt={`${product.name} thumbnail ${index + 1}`}
                loading="lazy"
                className="
                  h-full w-full
                  object-contain p-1
                "
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* =====================================
   PRODUCT INFORMATION
===================================== */

function ProductInformation({ product, category }) {
  const specifications = getSpecifications(product, category);

  const badges = [
    {
      icon: ShieldCheck,
      text: "Product Documentation",
    },
    {
      icon: Plane,
      text: "Export Enquiries",
    },
    {
      icon: Pill,
      text: product.dosageForm || "Pharmaceutical",
    },
    {
      icon: Package,
      text: "Bulk Enquiries",
    },
  ];

  return (
    <div className="flex min-w-0 flex-col">
      {/* Product name */}
      <h1
        className="
          text-[36px] font-extrabold
          leading-[1.05]
          tracking-[-1.5px]
          text-[#102D5B]
          sm:text-[44px]
          xl:text-[53px]
        "
      >
        {product.name}
      </h1>

      {/* Generic name */}
      <h2
        className="
          mt-[6px]
          text-[18px] font-medium
          leading-[1.3]
          text-[#152D55]
          sm:text-[21px]
          xl:text-[24px]
        "
      >
        {product.subtitle || category.subtitle}
      </h2>

      <span className="mt-[15px] h-[3px] w-[57px] bg-[#FF781F]" />

      {/* Product description */}
      <p
        className="
          mt-[16px]
          text-[14px]
          leading-[1.55]
          text-[#253B5A]
          sm:text-[15px]
          xl:text-[16px]
        "
      >
        {product.shortDescription ||
          product.description ||
          `Enquire about ${product.name}, product specifications, availability and sourcing information.`}
      </p>

      {/* Product badges */}
      <div className="mt-[18px] flex flex-wrap gap-[8px]">
        {badges.map((badge) => {
          const Icon = badge.icon;

          return (
            <div
              key={badge.text}
              className="
                inline-flex min-h-[38px]
                items-center gap-[8px]
                rounded-[10px]
                bg-[#EDF2F8]
                px-[11px]
              "
            >
              <Icon
                size={19}
                strokeWidth={1.8}
                className="shrink-0 text-[#FF781F]"
              />

              <span
                className="
                  text-[11px] font-semibold
                  text-[#102D5B]
                  sm:text-[12px]
                "
              >
                {badge.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Specifications */}
      <div
        className="
          mt-[19px]
          overflow-hidden
          rounded-[13px]
          border border-[#D7E0ED]
          bg-white
          px-[14px] py-[9px]
          sm:px-[20px]
        "
      >
        {specifications.map((spec, index) => {
          const Icon = spec.icon;

          return (
            <div
              key={spec.label}
              className={`
                grid
                grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]
                items-center gap-3
                py-[8px]
                ${index !== 0 ? "border-t border-[#D8E1EC]" : ""}
              `}
            >
              <div className="flex min-w-0 items-center gap-[10px]">
                <Icon
                  size={18}
                  strokeWidth={2}
                  className="shrink-0 text-[#FF781F]"
                />

                <span
                  className="
                    text-[12px] font-bold
                    text-[#142747]
                    sm:text-[13px]
                  "
                >
                  {spec.label}
                </span>
              </div>

              <span
                className="
                  min-w-0 break-words
                  text-[12px] leading-[1.45]
                  text-[#253244]
                  sm:text-[13px]
                "
              >
                {spec.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* CTA buttons */}
      <div className="mt-[23px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
        <Link
          to={enquiryLink(product, category)}
          className="
            inline-flex min-h-[48px]
            items-center justify-center
            gap-[12px]
            rounded-[10px]
            bg-[#FF7518]
            px-[18px]
            text-[14px] font-bold
            text-white
            transition-colors
            hover:bg-[#E9660D]
          "
        >
          <Send size={18} />
          Send Enquiry
        </Link>

        {product.pdfUrl && (
          <a
            href={product.pdfUrl}
            download
            className="
              inline-flex min-h-[48px]
              items-center justify-center
              gap-[10px]
              rounded-[10px]
              border border-[#FF7518]
              bg-white px-[14px]
              text-[13px] font-bold
              text-[#F06C16]
              hover:bg-[#FFF4EB]
            "
          >
            <Download size={18} />
            Download Product Details
          </a>
        )}
      </div>
    </div>
  );
}

/* =====================================
   DESCRIPTION / SPECIFICATION TABS
===================================== */

function ProductTabs({ product, category, activeTab, setActiveTab }) {
  const specifications = getSpecifications(product, category);

  return (
    <section className="mt-[27px]">
      {/* Tab navigation */}
      <div
        className="
          flex gap-[20px]
          border-b border-[#D7E0ED]
          sm:gap-[35px]
        "
      >
        {["description", "specifications"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            aria-pressed={activeTab === tab}
            className={`
              border-b-[3px]
              px-[5px] py-[14px]
              text-[15px] font-bold
              capitalize
              transition-colors
              sm:px-[12px]
              sm:text-[17px]
              ${
                activeTab === tab
                  ? "border-[#FF781F] text-[#102D5B]"
                  : "border-transparent text-[#71839B] hover:text-[#102D5B]"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "description" ? (
        <div
          className="
            mt-[20px]
            grid grid-cols-1
            gap-[20px]
            lg:grid-cols-[0.9fr_1.7fr]
          "
        >
          {/* Product overview */}
          <article
            className="
              h-full
              rounded-[16px]
              border border-[#DBE4EF]
              bg-white
              p-[20px]
              sm:p-[25px]
            "
          >
            <SectionTitle>Product Overview</SectionTitle>

            <p
              className="
                mt-[20px]
                text-[14px]
                leading-[1.65]
                text-[#233757]
                sm:text-[15px]
              "
            >
              {product.description ||
                product.shortDescription ||
                `Explore available information for ${product.name}.`}
            </p>

            {product.descriptionTwo && (
              <p
                className="
                  mt-[15px]
                  text-[14px]
                  leading-[1.65]
                  text-[#233757]
                  sm:text-[15px]
                "
              >
                {product.descriptionTwo}
              </p>
            )}
          </article>

          {/* Key features */}
          <article
            className="
              h-full rounded-[16px]
              border border-[#DBE4EF]
              bg-white
              p-[20px]
              sm:p-[25px]
            "
          >
            <SectionTitle>Key Features</SectionTitle>

            <div
              className="
                mt-[20px]
                grid grid-cols-2
                gap-[10px]
                lg:grid-cols-4
              "
            >
              {(product.features?.length
                ? product.features
                : [
                    "Product Enquiries",
                    "Specification Support",
                    "Documentation",
                    "Sourcing Information",
                  ]
              ).map((feature, index) => {
                const Icon = [
                  ShieldCheck,
                  Target,
                  ClipboardCheck,
                  PackageCheck,
                ][index % 4];

                return (
                  <div
                    key={`${feature}-${index}`}
                    className="
                      flex min-h-[130px]
                      flex-col items-center
                      justify-center
                      rounded-[13px]
                      border border-[#DCE5EF]
                      bg-[#FBFCFE]
                      px-[9px] py-[14px]
                      text-center
                    "
                  >
                    <Icon
                      size={35}
                      strokeWidth={1.7}
                      className="text-[#FF781F]"
                    />

                    <h3
                      className="
                        mt-[11px]
                        text-[12px] font-bold
                        leading-[1.3]
                        text-[#102D5B]
                      "
                    >
                      {feature}
                    </h3>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      ) : (
        <div
          className="
            mt-[20px]
            grid grid-cols-1
            gap-[20px]
            rounded-[16px]
            border border-[#DBE4EF]
            bg-white
            p-[20px]
            sm:grid-cols-2
            sm:p-[25px]
          "
        >
          {specifications.map((spec) => (
            <div
              key={spec.label}
              className="
                grid grid-cols-[0.85fr_1fr]
                gap-3
                border-b border-[#DBE4EF]
                py-[12px]
              "
            >
              <strong
                className="
                  text-[13px]
                  text-[#102D5B]
                "
              >
                {spec.label}
              </strong>

              <span
                className="
                  text-[13px]
                  text-[#65748A]
                "
              >
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* =====================================
   PACKAGING SECTION
===================================== */

function PackagingInformation({ product }) {
  const packaging =
    Array.isArray(product.packaging) && product.packaging.length
      ? product.packaging
      : [
          { label: "Primary Packing", value: product.packing || "On request" },
          { label: "Manufacturer", value: product.manufacturer },
          {
            label: "Supply Options",
            value: product.supplyType || "Subject to applicable regulations",
          },
        ].filter((item) => item.value);

  return (
    <section
      className="
        mt-[24px]
        grid grid-cols-1
        gap-[25px]
        overflow-hidden
        rounded-[17px]
        border border-[#DBE4EF]
        bg-white
        p-[15px]
        sm:p-[20px]
        lg:grid-cols-[42%_minmax(0,1fr)]
        lg:items-center
        lg:gap-[32px]
      "
    >
      {/* Packaging image */}
      <div
        className="
          flex min-h-[250px]
          items-center justify-center
          overflow-hidden
          rounded-[15px]
          bg-[#EDF3FA]
          lg:h-full
        "
      >
        {product.packagingImage || product.image ? (
          <img
            src={product.packagingImage || product.image}
            alt={`${product.name} packaging`}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-[#8CA0B8]">
            <Package size={64} strokeWidth={1.2} aria-hidden="true" />
            <span className="text-sm">Packaging image unavailable</span>
          </div>
        )}
      </div>

      {/* Packaging details */}
      <div className="min-w-0">
        <SectionTitle>Packaging &amp; Supply Information</SectionTitle>

        <p
          className="
            mt-[13px]
            text-[13px] leading-[1.6]
            text-[#263A57]
            sm:text-[14px]
          "
        >
          Product packaging and supply requirements can be discussed with our
          team according to your destination market.
        </p>

        <div className="mt-[13px]">
          {packaging.map((item, index) => {
            const Icon = [Package, Box, Layers3, Globe2][index % 4];

            return (
              <div
                key={`${item.label}-${index}`}
                className={`
                  grid
                  grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)]
                  items-start gap-[12px]
                  py-[9px]
                  ${index > 0 ? "border-t border-[#DCE4ED]" : ""}
                `}
              >
                <div className="flex items-center gap-[10px]">
                  <Icon size={18} className="shrink-0 text-[#FF781F]" />

                  <span
                    className="
                      text-[12px] font-bold
                      text-[#15315A]
                    "
                  >
                    {item.label}
                  </span>
                </div>

                <span
                  className="
                    text-[12px]
                    leading-[1.45]
                    text-[#27374A]
                  "
                >
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =====================================
   COMPLEMENTARY PRODUCT SLIDER
===================================== */

function ComplementaryProducts({
  category,
  product,
  slideIndex,
  setSlideIndex,
}) {
  const related = category.products.filter(
    (item) => item.slug !== product.slug,
  );

  const visibleCount = Math.min(4, related.length);

  const displayed = Array.from(
    { length: visibleCount },
    (_, offset) => related[(slideIndex + offset) % related.length],
  );

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % related.length);
  };

  const previousSlide = () => {
    setSlideIndex((prev) => (prev - 1 + related.length) % related.length);
  };

  if (!related.length) return null;

  return (
    <section className="mt-[30px]">
      {/* Header */}
      <div
        className="
          mb-[18px]
          flex flex-wrap
          items-end justify-between
          gap-3
        "
      >
        <SectionTitle>Related Products</SectionTitle>

        <div className="flex items-center gap-[9px]">
          <button
            type="button"
            onClick={previousSlide}
            disabled={related.length <= visibleCount}
            aria-label="Previous products"
            className="
              flex h-[38px] w-[38px]
              items-center justify-center
              rounded-full
              border border-[#153B6D]
              text-[#153B6D]
              transition-colors
              hover:bg-[#153B6D]
              hover:text-white
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            <ArrowLeft size={18} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            disabled={related.length <= visibleCount}
            aria-label="Next products"
            className="
              flex h-[38px] w-[38px]
              items-center justify-center
              rounded-full
              border border-[#153B6D]
              text-[#153B6D]
              transition-colors
              hover:bg-[#153B6D]
              hover:text-white
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Product cards */}
      <div
        className="
          grid grid-cols-1
          gap-[14px]
          sm:grid-cols-2
          xl:grid-cols-4
        "
      >
        {displayed.map((item) => (
          <article
            key={item.slug}
            className="
              flex h-full min-w-0
              flex-col
              rounded-[14px]
              border border-[#DBE4EF]
              bg-white
              p-[13px]
              transition-shadow duration-200
              hover:shadow-lg
            "
          >
            {/* Image and name */}
            <div
              className="
                flex min-h-[135px]
                items-center gap-[12px]
              "
            >
              <div
                className="
                  flex h-[118px]
                  w-[43%] shrink-0
                  items-center justify-center
                  overflow-hidden
                  rounded-[10px]
                  bg-[#EDF3FA]
                "
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Package
                    size={40}
                    strokeWidth={1.2}
                    className="text-[#9CADC2]"
                    aria-label="Image unavailable"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3
                  className="
                    text-[15px] font-bold
                    leading-[1.3]
                    text-[#102D5B]
                  "
                >
                  {item.name}
                </h3>

                <p
                  className="
                    mt-[5px]
                    text-[11px]
                    leading-[1.4]
                    text-[#32445E]
                  "
                >
                  {item.subtitle}
                </p>
              </div>
            </div>

            {/* Description */}
            <p
              className="
                mt-[8px]
                min-h-[34px]
                text-[11px]
                leading-[1.5]
                text-[#5C6D82]
              "
            >
              {item.shortDescription}
            </p>

            {/* Buttons */}
            <div
              className="
                mt-auto
                grid grid-cols-2
                gap-[8px]
                pt-[12px]
              "
            >
              <Link
                to={`/product/${category.slug}/${item.slug}`}
                className="
                  inline-flex min-h-[34px]
                  items-center justify-center
                  gap-[3px]
                  rounded-[7px]
                  bg-[#153B6D]
                  px-[6px]
                  text-[10px] font-semibold
                  text-white
                  hover:bg-[#0D2C55]
                "
              >
                View Details
                <ArrowRight size={12} />
              </Link>

              <Link
                to={enquiryLink(item, category)}
                className="
                  inline-flex min-h-[34px]
                  items-center justify-center
                  rounded-[7px]
                  border border-[#FF781F]
                  px-[6px]
                  text-[10px] font-semibold
                  text-[#FF781F]
                  hover:bg-[#FFF3EB]
                "
              >
                Send Enquiry
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* =====================================
   EXPORT ENQUIRY CTA
===================================== */

function ExportEnquiryBanner({ product, category }) {
  return (
    <section
      className="
        relative mt-[25px]
        overflow-hidden
        rounded-[16px]
        bg-[#103665]
        text-white
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-gradient-to-r
          from-[#0D294F]
          via-[#163E72]
          to-[#235080]
        "
      />

      <div
        className="
          relative z-10
          grid grid-cols-1
          items-center gap-[22px]
          p-[23px]
          sm:p-[30px]
          lg:grid-cols-[0.85fr_1fr_auto]
          lg:gap-[28px]
          xl:px-[35px]
        "
      >
        <h2
          className="
            text-[25px] font-bold
            leading-[1.12]
            tracking-[-0.5px]
            sm:text-[29px]
          "
        >
          Planning a Bulk Order
          <br />
          or <span className="text-[#FF832B]">Export Enquiry?</span>
        </h2>

        <p
          className="
            border-white/35
            text-[13px]
            leading-[1.6]
            text-[#E8F0FA]
            lg:border-l
            lg:pl-[25px]
          "
        >
          Connect with our team to discuss sourcing requirements, product
          documentation, and market-specific enquiries for {product.name}.
        </p>

        <Link
          to={enquiryLink(product, category)}
          className="
            inline-flex min-h-[45px]
            items-center justify-center
            gap-[10px]
            whitespace-nowrap
            rounded-[8px]
            bg-[#FF781F]
            px-[20px]
            text-[12px] font-bold
            text-white
            hover:bg-[#E7650E]
          "
        >
          Contact Our Export Team
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

/* =====================================
   MAIN DYNAMIC PRODUCT DETAILS PAGE
===================================== */

export default function ProductDetails() {
  const { categorySlug, productSlug } = useParams();
  const result = getProduct(categorySlug, productSlug);

  if (!result) {
    return <Navigate to="/" replace />;
  }

  const { category, product } = result;

  return (
    <ProductDetailsContent
      key={`${categorySlug}/${productSlug}`}
      category={category}
      product={product}
    />
  );
}

function ProductDetailsContent({ category, product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  return (
    <main
      className="
        w-full overflow-hidden
        bg-[#F7FAFE]
        text-[#102D5B]
      "
    >
      <div
        className="
          mx-auto w-full
          max-w-[1440px]
          lg:min-w-[90%]
          px-4 pb-[35px]
          sm:px-8
          lg:px-[50px]
          xl:px-[60px]
        "
      >
        {/* BREADCRUMB — LOAD ANIMATION */}
        <motion.nav
          aria-label="Breadcrumb"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="
            flex flex-wrap
            items-center gap-[9px]
            py-[20px]
            text-[12px]
            text-[#3F577A]
          "
        >
          <Link
            to="/"
            className="
              flex items-center gap-[6px]
              hover:text-[#FF781F]
            "
          >
            <Home size={14} />
            Home
          </Link>

          <ChevronRight size={13} />

          <Link to="/products" className="hover:text-[#FF781F]">
            Products
          </Link>

          <ChevronRight size={13} />

          <span>{category.title}</span>

          <ChevronRight size={13} />

          <span className="font-semibold text-[#FF781F]">{product.name}</span>
        </motion.nav>

        {/* PRODUCT IMAGE + DETAILS — LOAD ANIMATION */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="
            grid grid-cols-1
            items-start gap-[25px]
            lg:grid-cols-2
            lg:gap-[35px]
          "
        >
          <ProductGallery
            product={product}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
          />

          <ProductInformation product={product} category={category} />
        </motion.section>

        {/* DYNAMIC TABS — SCROLL ANIMATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <ProductTabs
            product={product}
            category={category}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </motion.div>

        {/* PACKAGING — SCROLL ANIMATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <PackagingInformation product={product} />
        </motion.div>

        {/* RELATED PRODUCTS — SCROLL ANIMATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <ComplementaryProducts
            category={category}
            product={product}
            slideIndex={slideIndex}
            setSlideIndex={setSlideIndex}
          />
        </motion.div>

        {/* EXPORT CTA — SCROLL ANIMATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <ExportEnquiryBanner product={product} category={category} />
        </motion.div>
      </div>
    </main>
  );
}
