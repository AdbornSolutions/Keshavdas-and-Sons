import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Send,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import FreeDelivery from "../assets/free-delivery.webp";
import SpecialOffers from "../assets/special-offers.webp";
import WhyChooseUs from "../assets/why-choose-us.webp";
import WorldwideDelivery from "../assets/worldwide-delivery.webp";

// Configure these values in your Vite .env file, then restart the dev server.
// They are PUBLIC contact details (never put secrets/API keys in VITE_ variables).
const ORDER_CONTACT = {
  email: import.meta.env.VITE_ORDER_EMAIL?.trim() || "",
  whatsapp: import.meta.env.VITE_ORDER_WHATSAPP?.trim() || "",
  telegram: import.meta.env.VITE_ORDER_TELEGRAM?.trim() || "",
};

const banners = [
  {
    id: 1,
    image: WorldwideDelivery,
    alt: "Worldwide Delivery",
  },
  {
    id: 2,
    image: SpecialOffers,
    alt: "Special Offers",
  },
  {
    id: 3,
    image: WhyChooseUs,
    alt: "Why Choose Us",
  },
];

// ==========================================
// ORDER OPTIONS
// ==========================================

function getOrderOptions() {
  const message =
    "Hello, I would like to place an order. Please share product availability, pricing, and ordering details.";

  const email = ORDER_CONTACT.email;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // WhatsApp requires the international telephone number without + or spaces.
  const whatsappNumber = ORDER_CONTACT.whatsapp.replace(/\D/g, "");
  const validWhatsApp = /^\d{8,15}$/.test(whatsappNumber);

  // Accept an @username, a plain username, or a t.me/username link.
  const telegramUsername = ORDER_CONTACT.telegram
    .replace(/^https?:\/\/(?:www\.)?t\.me\//i, "")
    .replace(/^@/, "")
    .replace(/\/.*$/, "")
    .trim();
  const validTelegram = /^[a-zA-Z0-9_]{5,32}$/.test(telegramUsername);

  return [
    {
      id: "email",
      title: "Order via Email",
      description: "Opens your email app with a ready-to-send enquiry.",
      Icon: Mail,
      bg: "bg-[#FFF3E8]",
      iconColor: "text-[#F58220]",
      href: validEmail
        ? `mailto:${email}?subject=${encodeURIComponent("New Order Enquiry")}&body=${encodeURIComponent(message)}`
        : "",
    },
    {
      id: "whatsapp",
      title: "Order via WhatsApp",
      description: "Opens a chat with a prefilled order enquiry.",
      Icon: MessageCircle,
      bg: "bg-[#E8F9EF]",
      iconColor: "text-[#22C55E]",
      href: validWhatsApp
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
        : "",
    },
    {
      id: "telegram",
      title: "Order via Telegram",
      description: "Opens our Telegram chat to send your enquiry.",
      Icon: Send,
      bg: "bg-[#EAF6FF]",
      iconColor: "text-[#229ED9]",
      href: validTelegram ? `https://t.me/${telegramUsername}` : "",
    },
  ];
}

// ==========================================
// ORDER POPUP
// ==========================================

function OrderPopup({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const options = getOrderOptions();

  return createPortal(
    <div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-black/60
        px-4 py-6
        backdrop-blur-[5px]
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-popup-title"
        className="
          relative w-full
          max-w-[470px]
          max-h-[90vh]
          overflow-y-auto
          rounded-[22px]
          bg-white
          p-5
          shadow-2xl
          sm:p-8
        "
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order popup"
          className="
            absolute right-4 top-4
            flex h-9 w-9
            items-center justify-center
            rounded-full
            bg-[#F1F5F9]
            text-[#334155]
            transition-colors
            hover:bg-[#E2E8F0]
            cursor-pointer
          "
        >
          <X size={19} />
        </button>

        {/* POPUP ICON */}
        <div
          className="
            mb-5 flex h-[58px] w-[58px]
            items-center justify-center
            rounded-[16px]
            bg-[#FFF0E3]
          "
        >
          <ShoppingBag size={28} className="text-[#F58220]" />
        </div>

        {/* HEADING */}
        <h2
          id="order-popup-title"
          className="
            pr-8 text-[26px]
            font-bold
            leading-tight
            text-[#0C2D56]
            sm:text-[30px]
          "
        >
          How Would You Like to Order?
        </h2>

        <p
          className="
            mt-2 text-[14px]
            leading-[1.6]
            text-[#64748B]
          "
        >
          Choose your preferred platform to connect with our team and place your
          order.
        </p>

        {/* ORDER OPTIONS */}
        <div className="mt-7 flex flex-col gap-3">
          {options.map((option) => {
            const Icon = option.Icon;
            const isAvailable = Boolean(option.href);

            return (
              <a
                key={option.id}
                href={isAvailable ? option.href : undefined}
                target={option.id === "email" ? undefined : "_blank"}
                rel={option.id === "email" ? undefined : "noopener noreferrer"}
                aria-disabled={!isAvailable}
                onClick={(event) => {
                  if (!isAvailable) {
                    event.preventDefault();
                  } else {
                    onClose();
                  }
                }}
                className={`
                  group flex w-full
                  items-center gap-4
                  rounded-[14px]
                  border border-[#E2E8F0]
                  bg-white
                  p-4
                  transition-all duration-200

                  ${
                    isAvailable
                      ? "cursor-pointer hover:-translate-y-[2px] hover:border-[#F58220] hover:shadow-md"
                      : "cursor-not-allowed opacity-60"
                  }
                `}
              >
                {/* OPTION ICON */}
                <div
                  className={`
                    flex h-[50px] w-[50px]
                    shrink-0 items-center
                    justify-center
                    rounded-[12px]
                    ${option.bg}
                  `}
                >
                  <Icon size={24} className={option.iconColor} />
                </div>

                {/* OPTION TEXT */}
                <div className="min-w-0 flex-1">
                  <h3
                    className="
                      text-[15px]
                      font-bold
                      text-[#0C2D56]
                    "
                  >
                    {option.title}
                  </h3>

                  <p
                    className="
                      mt-1 text-[12px]
                      leading-[1.5]
                      text-[#64748B]
                    "
                  >
                    {isAvailable
                      ? option.description
                      : "Contact details not configured yet."}
                  </p>
                </div>

                <ArrowUpRight size={19} className="shrink-0 text-[#94A3B8]" />
              </a>
            );
          })}
        </div>

        <p
          className="
            mt-6 text-center
            text-[12px]
            leading-[1.6]
            text-[#94A3B8]
          "
        >
          Our team will assist you with product enquiries and order details.
        </p>
      </div>
    </div>,
    document.body,
  );
}

// ==========================================
// HERO BANNER
// ==========================================

export default function HeroBanner() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  return (
    <>
      <section className="w-full bg-white">
        <div
          className="
            mx-auto grid w-full
            grid-cols-[65.6944%_34.3056%]
            overflow-hidden
            aspect-[1440/316]

            max-md:aspect-auto
            max-md:grid-cols-1
          "
        >
          {/* LEFT SIDE - AUTO SLIDING */}
          <div
            className="
              relative min-w-0
              overflow-hidden

              max-md:aspect-[947/316]
            "
          >
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              speed={800}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
              }}
              className="hero-banner-swiper h-full w-full"
            >
              {banners.map((banner) => (
                <SwiperSlide key={banner.id}>
                  <div className="h-full w-full overflow-hidden">
                    <img
                      src={banner.image}
                      alt={banner.alt}
                      className="
                        block h-full w-full
                        object-fill
                      "
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* RIGHT SIDE - FIXED BANNER */}
          <div
            className="
              relative min-w-0
              overflow-hidden

              max-md:aspect-[493/316]
            "
          >
            <img
              src={FreeDelivery}
              alt="Free delivery on orders above $500"
              className="
                block h-full w-full
                object-fill
              "
            />

            {/* ORDER NOW BUTTON */}

            <button
              type="button"
              onClick={() => setIsOrderOpen(true)}
              className="
                absolute
                bottom-[14%] left-[5%] z-10
                        
                inline-flex
                items-center justify-center
                gap-1 sm:gap-1.5 lg:gap-2
                        
                whitespace-nowrap
                rounded-[6px] sm:rounded-[8px] lg:rounded-[12px]
                        
                bg-[#ff6f61]
                        
                px-5 py-3
                md:px-3 md:py-2
                lg:px-4 lg:py-2.5
                xl:px-5 xl:py-3
                2xl:px-8 2xl:py-4
                        
                text-[13px]
                xl:text-[15px]
                2xl:text-[18px]
                        
                font-bold
                leading-none
                text-white
                        
                shadow-[0_5px_15px_rgba(0,0,0,0.2)]
                        
                transition-all duration-300
                hover:-translate-y-[2px]
                hover:bg-[#FF594E]
                        
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#0C2D56]
                        
                cursor-pointer
              "
            >
              Order Now
              <ArrowUpRight
                aria-hidden="true"
                className="
      h-3 w-3
      sm:h-3.5 sm:w-3.5
      lg:h-4 lg:w-4
      xl:h-5 2xl:w-5
    "
              />
            </button>
          </div>
        </div>
      </section>

      {/* ORDER OPTIONS POPUP */}
      <OrderPopup isOpen={isOrderOpen} onClose={() => setIsOrderOpen(false)} />
    </>
  );
}
