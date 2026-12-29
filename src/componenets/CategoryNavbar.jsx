import { ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// =====================================
// IMPORT PRODUCT CATEGORY DATA
// =====================================
import adhdWakefulness from "../data/products/adhdWakefulness";
import antiAnxiety from "../data/products/antiAnxiety";
import antiBiotics from "../data/products/antiBiotics";
import antiParasite from "../data/products/antiParasite";
import bloodPressure from "../data/products/bloodPressure";
import edMedicines from "../data/products/edMedicines";
import hypoLipidaemic from "../data/products/hypoLipidaemic";
import painKiller from "../data/products/painKiller";
import steroids from "../data/products/steroids";

// =====================================
// ACTIVE PRODUCT CATEGORIES
// =====================================
const activeCategories = [
  steroids,
  painKiller,
  antiAnxiety,
  antiParasite,
  adhdWakefulness,
  edMedicines,
].filter(
  (category) =>
    category &&
    Array.isArray(category.products) &&
    category.products.length > 0,
);

// =====================================
// INACTIVE / OTHER CATEGORIES
// =====================================
const otherCategories = [
  {
    slug: "antibiotics",
    title: "Antibiotics",
  },
  {
    slug: "weight-loss",
    title: "Weight Loss ",
  },
  {
    slug: "anti-diabetics",
    title: "Anti Diabetics",
  },
  {
    slug: "anti-hypertensives",
    title: "Anti Hypertensives",
  },
  {
    slug: "skin-creams",
    title: "Skin Creams",
  },
  {
    slug: "veterinary-products",
    title: "Veterinary Products",
  },
  {
    slug: "hcgs-and-hgh",
    title: "HCGs And HGH",
  },
  {
    slug: "hair-loss-medicines",
    title: "Hair Loss Medicines",
  },
  {
    slug: bloodPressure.slug,
    title: "Blood Pressure",
  },
  {
    slug: hypoLipidaemic.slug,
    title: "Hypo Lipidaemic",
  },
];

// =====================================
// RESPONSIVE PRODUCT MEGA MENU
// =====================================
function ProductMegaMenu({ category, onSelect }) {
  const products = category.products || [];

  return (
    <div
      id="category-mega-menu"
      className="
        w-full
        max-h-[min(65vh,500px)]
        overflow-y-auto
        overscroll-contain
        bg-[#FFFCF7]
        shadow-[0_12px_25px_rgba(0,0,0,0.12)]
        [scrollbar-width:thin]
      "
    >
      {/* MAIN CONTAINER */}
      <div
        className="
          mx-auto w-full
          max-w-[1440px]
          px-[16px] py-[20px]
          sm:px-[25px]
          lg:px-[40px]
          xl:px-[60px]
        "
      >
        {/* HORIZONTAL + VERTICAL GRID */}
        <div
          className="
            grid w-full
            grid-cols-2
            gap-x-[12px]
            gap-y-[4px]

            sm:grid-cols-3
            sm:gap-x-[18px]

            md:grid-cols-4
            md:gap-x-[20px]

            lg:grid-cols-5
            lg:gap-x-[22px]

            xl:grid-cols-5
            xl:gap-x-[25px]
          "
        >
          {products.map((product, index) => (
            <button
              key={`${product.slug}-${index}`}
              type="button"
              onClick={() => onSelect(category, product)}
              className="
                flex min-w-0
                min-h-[46px]
                items-center
                rounded-[5px]
                px-[9px] py-[10px]
                text-left
                
                text-[12px]
                font-normal
                leading-[1.4]
                text-[#29241F]
                cursor-pointer
                transition-all duration-200
                transform-gpu
                transition-[transform,background-color,color] duration-200 ease-out
                hover:scale-[1.03]

                hover:text-[#ff6f61]

                focus-visible:outline-2
                focus-visible:outline-[#E87816]

                sm:text-[13px]
                lg:text-[14px]
                xl:text-[15px]
              "
            >
              <img
                src={product.image}
                alt={product.name}
                className="mr-[8px] h-[32px] w-[32px] shrink-0 rounded-[4px] object-contain"
              />
              <span className="break-words">{product.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// =====================================
// OTHER CATEGORIES MENU
// =====================================
function OtherCategoriesMenu({ onSelect }) {
  return (
    <div
      id="category-mega-menu"
      className="
        w-full
        max-h-[min(65vh,500px)]
        overflow-y-auto
        overscroll-contain
        bg-[#FFFCF7]
        shadow-[0_12px_25px_rgba(0,0,0,0.12)]
      "
    >
      <div
        className="
          mx-auto w-full
          max-w-[1440px]
          px-[16px] py-[20px]
          sm:px-[25px]
          lg:px-[40px]
          xl:px-[60px]
        "
      >
        <div
          className="
            grid w-full
            grid-cols-2
            gap-x-[12px]
            gap-y-[4px]
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-8
            xl:grid-cols-8
          "
        >
          {otherCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onSelect(category)}
              className="
                flex min-w-0
                min-h-[46px]
                items-center
                rounded-[5px]
                px-[9px] py-[10px]
                text-left
                text-[12px]
                leading-[1.4]
                text-[#29241F]
                cursor-pointer
                transform-gpu
                transition-[transform,background-color,color] duration-200 ease-out

                hover:text-[#E87816]
                hover:scale-[1.03]

                focus-visible:outline-2
                focus-visible:outline-[#E87816]

                sm:text-[13px]
                lg:text-[14px]
                xl:text-[15px]
              "
            >
              <span className="break-words">{category.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// =====================================
// MAIN CATEGORY NAVBAR
// =====================================
export default function CategoryNavbar({ onCategorySelect = () => {} }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownState, setDropdownState] = useState(null);
  const activeDropdown =
    dropdownState?.locationKey === location.key ? dropdownState.slug : null;

  const setActiveDropdown = useCallback(
    (slug) => {
      setDropdownState(
        slug === null ? null : { locationKey: location.key, slug },
      );
    },
    [location.key],
  );

  const navRef = useRef(null);

  // =====================================
  // NAVBAR CATEGORIES
  // =====================================
  const categories = [
    ...activeCategories,
    {
      slug: "other-categories",
      title: "Other Categories",
      products: [],
    },
  ];

  // =====================================
  // CLOSE ON OUTSIDE CLICK & ESCAPE
  // =====================================
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);

      document.removeEventListener("keydown", handleEscape);
    };
  }, [setActiveDropdown]);

  // =====================================
  // TOGGLE DROPDOWN
  // =====================================
  const handleCategoryClick = (category) => {
    setActiveDropdown(activeDropdown === category.slug ? null : category.slug);
  };

  // =====================================
  // HANDLE PRODUCT SELECTION
  // =====================================
  const handleProductSelect = (category, product) => {
    setActiveDropdown(null);

    onCategorySelect(product, category);

    navigate(
      `/product/${encodeURIComponent(
        category.slug,
      )}/${encodeURIComponent(product.slug)}`,
    );
  };

  // =====================================
  // HANDLE OTHER CATEGORY SELECTION
  // =====================================
  const handleOtherCategorySelect = (category) => {
    const productCategory =
      category.slug === "antibiotics"
        ? antiBiotics
        : [bloodPressure, hypoLipidaemic].find(
            (item) => item.slug === category.slug,
          );

    if (productCategory) {
      setActiveDropdown(productCategory.slug);
      return;
    }

    setActiveDropdown(null);

    onCategorySelect(category);

    navigate(`/products?category=${encodeURIComponent(category.slug)}`);
  };

  // =====================================
  // ACTIVE CATEGORY DATA
  // =====================================
  const selectedCategory = activeCategories.find(
    (category) => category.slug === activeDropdown,
  );
  const selectedOtherProductCategory = [bloodPressure, hypoLipidaemic].find(
    (category) => category.slug === activeDropdown,
  );

  return (
    <nav
      ref={navRef}
      aria-label="Product categories"
      onMouseLeave={() => setActiveDropdown(null)}
      className="
        relative z-40
        h-[39px]
        w-full
        bg-[#ff6f61]
      "
    >
      {/* =====================================
          NAVBAR SCROLL CONTAINER
      ===================================== */}
      <div
        className="
          mx-auto h-full w-full
          max-w-[1440px]
          overflow-x-auto
          overflow-y-hidden
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        <div
          className="
            flex h-full
            w-max min-w-full
            items-center
            justify-start
            gap-[15px]
            px-[16px]

            md:justify-center
            md:px-[24px]

            xl:gap-[25px]
          "
        >
          {categories.map((category) => {
            const isOpen = activeDropdown === category.slug;

            return (
              <div
                key={category.slug}
                onMouseEnter={() => setActiveDropdown(category.slug)}
                className="
                  flex h-full
                  shrink-0
                  items-center
                "
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? "category-mega-menu" : undefined}
                  aria-haspopup="true"
                  onClick={() => handleCategoryClick(category)}
                  className="
                    flex h-full
                    items-center
                    justify-center
                    gap-[5px]
                    whitespace-nowrap
                    text-[12px]
                    font-normal
                    leading-none
                    text-white
                    cursor-pointer
                    transition-opacity
                    duration-200

                    hover:opacity-80

                    focus-visible:outline-2
                    focus-visible:outline-white

                    sm:text-[12.5px]
                    lg:text-[15px]
                    xl:text-[16px]
                  "
                >
                  <span>{category.title}</span>

                  <ChevronDown
                    size={12}
                    strokeWidth={2}
                    className={`
                      shrink-0
                      transition-transform duration-200
                      ${isOpen ? "rotate-180" : ""}
                    `}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================
          RESPONSIVE MEGA DROPDOWN
      ===================================== */}
      {activeDropdown && (
        <div
          className="
            absolute left-0 top-full
            z-50 w-full
          "
        >
          {activeDropdown === "other-categories" ? (
            <OtherCategoriesMenu onSelect={handleOtherCategorySelect} />
          ) : activeDropdown === "anti-biotics" ? (
            <ProductMegaMenu
              category={antiBiotics}
              onSelect={handleProductSelect}
            />
          ) : selectedOtherProductCategory ? (
            <ProductMegaMenu
              category={selectedOtherProductCategory}
              onSelect={handleProductSelect}
            />
          ) : selectedCategory ? (
            <ProductMegaMenu
              category={selectedCategory}
              onSelect={handleProductSelect}
            />
          ) : null}
        </div>
      )}
    </nav>
  );
}
