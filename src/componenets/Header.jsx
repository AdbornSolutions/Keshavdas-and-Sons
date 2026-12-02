import { ChevronDown, Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import KNSLogo from "../assets/kns-logo.webp";
import { getAllProducts } from "../data/productCatalog";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Ayurveda", href: "/ayurveda" },
  { label: "Partnership", href: "/partnership" },
];

// Category selector is visual only for now. It does not filter suggestions.
const categories = [
  { label: "All Categories", value: "all" },
  { label: "Ayurveda", value: "ayurveda" },
  { label: "Medicines", value: "medicines" },
  { label: "Wellness", value: "wellness" },
];

const normalize = (value = "") =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const MAX_SUGGESTIONS = 8;

function Suggestions({ id, open, results, activeIndex, onSelect }) {
  if (!open || results.length === 0) return null;

  return (
    <ul
      id={id}
      role="listbox"
      aria-label="Suggested products"
      className="absolute left-0 right-0 top-[calc(100%+6px)] z-[100] max-h-[350px] overflow-y-auto rounded-[13px] border border-[#DAE3EB] bg-white py-2 shadow-[0_12px_32px_rgba(15,23,42,0.16)]"
    >
      {results.map((product, index) => (
        <li
          key={`${product.categorySlug}/${product.slug}`}
          id={`${id}-option-${index}`}
          role="option"
          aria-selected={activeIndex === index}
        >
          <button
            type="button"
            // Prevent input blur before the click is processed.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSelect(product)}
            className={`flex w-full items-center gap-3 px-4 py-[11px] text-left transition-colors ${
              activeIndex === index ? "bg-[#FFF2E8]" : "hover:bg-[#F6F8FB]"
            }`}
          >
            <Search size={15} className="shrink-0 text-[#8390A0]" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#243746] sm:text-[14px]">
              {product.name}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const desktopRef = useRef(null);
  const mobileRef = useRef(null);
  const inputDesktopRef = useRef(null);
  const inputMobileRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [focusedSearch, setFocusedSearch] = useState(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [error, setError] = useState("");
  const routeKey = `${location.pathname}${location.search}`;
  const [previousRouteKey, setPreviousRouteKey] = useState(routeKey);

  if (routeKey !== previousRouteKey) {
    setPreviousRouteKey(routeKey);
    setFocusedSearch(null);
    setActiveIndex(-1);
    setMenuOpen(false);
  }

  const products = useMemo(() => {
    const seen = new Set();
    return getAllProducts().filter((product) => {
      if (!product?.name || !product?.slug || !product?.categorySlug)
        return false;
      const key = normalize(product.name);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const suggestions = useMemo(() => {
    const term = normalize(query);
    if (!term) return [];
    const matching = products.filter((product) =>
      normalize(product.name).includes(term),
    );
    // Exact names first, then names beginning with the input, then other matches.
    return matching
      .sort((a, b) => {
        const rank = (product) => {
          const name = normalize(product.name);
          if (name === term) return 0;
          if (name.startsWith(term)) return 1;
          return 2;
        };
        return rank(a) - rank(b);
      })
      .slice(0, MAX_SUGGESTIONS);
  }, [products, query]);

  const dropdownOpen = Boolean(
    focusedSearch && query.trim() && suggestions.length,
  );

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        !desktopRef.current?.contains(event.target) &&
        !mobileRef.current?.contains(event.target)
      ) {
        setFocusedSearch(null);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("pointerdown", handleOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  function selectProduct(product) {
    if (!product) return;
    setQuery("");
    setError("");
    setFocusedSearch(null);
    setActiveIndex(-1);
    setMenuOpen(false);
    navigate(
      `/product/${encodeURIComponent(product.categorySlug)}/${encodeURIComponent(product.slug)}`,
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!normalize(query)) {
      setError("Please enter a product name.");
      return;
    }
    if (!suggestions.length) {
      setError("No matching product found.");
      return;
    }
    selectProduct(suggestions[activeIndex >= 0 ? activeIndex : 0]);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setFocusedSearch(null);
      setActiveIndex(-1);
      return;
    }
    if (!suggestions.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setFocusedSearch(
        event.currentTarget.id === "desktop-search" ? "desktop" : "mobile",
      );
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setFocusedSearch(
        event.currentTarget.id === "desktop-search" ? "desktop" : "mobile",
      );
      setActiveIndex((index) =>
        index <= 0 ? suggestions.length - 1 : index - 1,
      );
    }
  }

  function handleQueryChange(event) {
    setQuery(event.target.value);
    setActiveIndex(-1);
    setError("");
  }

  return (
    <header className="relative z-50 w-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.07)]">
      <div className="relative mx-auto flex h-[93px] w-full max-w-[1440px] items-center justify-between px-5 md:px-10 lg:min-w-[90%] xl:px-[86px]">
        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden shrink-0 items-center gap-[24px] lg:flex"
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={label}
              to={href}
              className="whitespace-nowrap text-[18px] font-medium text-[#243746] transition-colors hover:text-[#f68e26] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f68e26]"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Center logo */}
        <Link
          to="/"
          aria-label="Home"
          className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        >
          <img
            src={KNSLogo}
            alt="Keshavdas & Sons"
            className="h-auto w-[150px] object-contain sm:w-[170px] xl:w-[187px]"
          />
        </Link>

        {/* Desktop search + suggestions. Keep the dropdown OUTSIDE the overflow-hidden form. */}
        <div
          ref={desktopRef}
          className="relative ml-auto hidden w-[382px] shrink-0 lg:block"
        >
          <form
            onSubmit={handleSubmit}
            role="search"
            className="flex h-[48px] w-full items-center overflow-hidden rounded-[13px] border border-[#cbdbe8] bg-[#f6f7f8] shadow-[0_3px_7px_rgba(0,0,0,0.07)]"
          >
            <label className="sr-only" htmlFor="desktop-search">
              Search medicines
            </label>
            <input
              ref={inputDesktopRef}
              id="desktop-search"
              type="search"
              placeholder="Search medicines"
              value={query}
              onChange={handleQueryChange}
              onFocus={() => {
                setFocusedSearch("desktop");
                setError("");
              }}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={dropdownOpen && focusedSearch === "desktop"}
              aria-controls="desktop-product-suggestions"
              aria-activedescendant={
                dropdownOpen && focusedSearch === "desktop" && activeIndex >= 0
                  ? `desktop-product-suggestions-option-${activeIndex}`
                  : undefined
              }
              className="min-w-0 flex-1 bg-transparent px-[13px] text-[12px] text-[#24313e] outline-none placeholder:text-[#aeb4bb]"
            />
            <span className="h-[23px] w-px bg-[#cdd2d8]" aria-hidden="true" />
            <label htmlFor="desktop-category" className="sr-only">
              Category
            </label>
            <div className="relative flex h-full w-[146px] shrink-0 items-center">
              <select
                id="desktop-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-full w-full cursor-pointer appearance-none bg-transparent pl-[17px] pr-7 text-[12px] text-[#233243] outline-none"
              >
                {categories.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={12}
                className="pointer-events-none absolute right-[15px] text-[#34536c]"
              />
            </div>
            <button
              type="submit"
              aria-label="Search product"
              className="flex h-full w-[69px] shrink-0 items-center justify-center bg-[#ff912e] text-white transition-colors hover:bg-[#ed7e1f]"
            >
              <Search size={24} strokeWidth={2} />
            </button>
          </form>
          <Suggestions
            id="desktop-product-suggestions"
            open={dropdownOpen && focusedSearch === "desktop"}
            results={suggestions}
            activeIndex={activeIndex}
            onSelect={selectProduct}
          />
          {error && (
            <p
              role="alert"
              className="absolute left-0 top-[calc(100%+6px)] z-[101] rounded-md bg-white px-3 py-2 text-xs text-red-600 shadow-md"
            >
              {error}
            </p>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1b2936] hover:bg-slate-100 lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile/tablet search + suggestions */}
      <div
        ref={mobileRef}
        className="relative mx-auto w-[calc(100%-32px)] max-w-[600px] lg:hidden"
      >
        <form
          onSubmit={handleSubmit}
          role="search"
          className="flex h-[44px] w-full items-center overflow-hidden rounded-[11px] border border-[#cbdbe8] bg-[#f6f7f8] shadow-sm"
        >
          <label htmlFor="mobile-search" className="sr-only">
            Search medicines
          </label>
          <input
            ref={inputMobileRef}
            id="mobile-search"
            type="search"
            value={query}
            onChange={handleQueryChange}
            onFocus={() => {
              setFocusedSearch("mobile");
              setError("");
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search medicines"
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={dropdownOpen && focusedSearch === "mobile"}
            aria-controls="mobile-product-suggestions"
            aria-activedescendant={
              dropdownOpen && focusedSearch === "mobile" && activeIndex >= 0
                ? `mobile-product-suggestions-option-${activeIndex}`
                : undefined
            }
            className="min-w-0 flex-1 bg-transparent px-3 text-xs outline-none placeholder:text-[#aeb4bb]"
          />
          <label htmlFor="mobile-category" className="sr-only">
            Category
          </label>
          <div className="relative flex w-[118px] shrink-0 items-center border-l border-[#cdd2d8] sm:w-[146px]">
            <select
              id="mobile-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-full w-full appearance-none bg-transparent pl-2 pr-5 text-[10px] text-[#233243] outline-none sm:text-xs"
            >
              {categories.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={11}
              className="pointer-events-none absolute right-2"
            />
          </div>
          <button
            type="submit"
            aria-label="Search product"
            className="flex h-full w-[50px] shrink-0 items-center justify-center bg-[#ff912e] text-white"
          >
            <Search size={21} />
          </button>
        </form>
        <Suggestions
          id="mobile-product-suggestions"
          open={dropdownOpen && focusedSearch === "mobile"}
          results={suggestions}
          activeIndex={activeIndex}
          onSelect={selectProduct}
        />
        {error && (
          <p
            role="alert"
            className="absolute left-0 top-[calc(100%+6px)] z-[101] rounded-md bg-white px-3 py-2 text-xs text-red-600 shadow-md"
          >
            {error}
          </p>
        )}
      </div>

      <div className="h-3 lg:hidden" />

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-0 top-full w-full border-t border-slate-100 bg-white px-5 py-3 shadow-lg lg:hidden"
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={label}
              to={href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-md px-3 py-3 text-[15px] text-[#1b2936] hover:bg-orange-50 hover:text-[#f68e26]"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
