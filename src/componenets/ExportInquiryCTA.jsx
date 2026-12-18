import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import PharmaceuticalVials from "../assets/pharmaceutical-vials.webp";

const EXPORT_CONTACT = {
  email: import.meta.env.VITE_ORDER_EMAIL?.trim() || "",
  whatsapp: import.meta.env.VITE_ORDER_WHATSAPP?.trim() || "",
  telegram: import.meta.env.VITE_ORDER_TELEGRAM?.trim() || "",
};

function getExportOptions() {
  const message =
    "Hello Keshavdas & Sons, I would like to request an export quote. Please share product availability, pricing, and export details.";
  const email = EXPORT_CONTACT.email;
  const whatsappNumber = EXPORT_CONTACT.whatsapp.replace(/\D/g, "");
  const telegramUsername = EXPORT_CONTACT.telegram
    .replace(/^https?:\/\/(?:www\.)?t\.me\//i, "")
    .replace(/^@/, "")
    .replace(/\/.*$/, "")
    .trim();

  return [
    {
      id: "email",
      title: "Request via Email",
      description: "Opens your email app with a ready-to-send quote request.",
      Icon: Mail,
      bg: "bg-[#FFF3E8]",
      iconColor: "text-[#F58220]",
      href: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? `mailto:${email}?subject=${encodeURIComponent("Export Quote Request")}&body=${encodeURIComponent(message)}`
        : "",
    },
    {
      id: "whatsapp",
      title: "Request via WhatsApp",
      description: "Opens a chat with a prefilled export quote request.",
      Icon: MessageCircle,
      bg: "bg-[#E8F9EF]",
      iconColor: "text-[#22C55E]",
      href: /^\d{8,15}$/.test(whatsappNumber)
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
        : "",
    },
    {
      id: "telegram",
      title: "Request via Telegram",
      description: "Opens our Telegram chat to send your quote request.",
      Icon: Send,
      bg: "bg-[#EAF6FF]",
      iconColor: "text-[#229ED9]",
      href: /^[a-zA-Z0-9_]{5,32}$/.test(telegramUsername)
        ? `https://t.me/${telegramUsername}`
        : "",
    },
  ];
}

function ExportQuotePopup({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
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
  const options = getExportOptions();

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-[5px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-quote-popup-title"
        className="relative max-h-[90vh] w-full max-w-[470px] overflow-y-auto rounded-[22px] bg-white p-5 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close export quote options"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F5F9] text-[#334155] transition-colors hover:bg-[#E2E8F0] cursor-pointer"
        >
          <X size={19} />
        </button>
        <div className="mb-5 flex h-[58px] w-[58px] items-center justify-center rounded-[16px] bg-[#FFF0E3]">
          <Mail size={28} className="text-[#F58220]" />
        </div>
        <h2
          id="export-quote-popup-title"
          className="pr-8 text-[26px] font-bold leading-tight text-[#0C2D56] sm:text-[30px]"
        >
          Request an Export Quote
        </h2>
        <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B]">
          Choose how you would like to send your export enquiry.
        </p>
        <div className="mt-7 flex flex-col gap-3">
          {options.map((option) => {
            const Icon = option.Icon;
            const available = Boolean(option.href);
            return (
              <a
                key={option.id}
                href={available ? option.href : undefined}
                target={option.id === "email" ? undefined : "_blank"}
                rel={option.id === "email" ? undefined : "noopener noreferrer"}
                aria-disabled={!available}
                onClick={(event) => {
                  if (!available) event.preventDefault();
                  else onClose();
                }}
                className={`group flex w-full items-center gap-4 rounded-[14px] border border-[#E2E8F0] bg-white p-4 transition-all duration-200 ${
                  available
                    ? "cursor-pointer hover:-translate-y-[2px] hover:border-[#F58220] hover:shadow-md"
                    : "cursor-not-allowed opacity-60"
                }`}
              >
                <span
                  className={`flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[12px] ${option.bg}`}
                >
                  <Icon size={24} className={option.iconColor} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold text-[#0C2D56]">
                    {option.title}
                  </span>
                  <span className="mt-1 block text-[12px] leading-[1.5] text-[#64748B]">
                    {available
                      ? option.description
                      : "Contact details not configured yet."}
                  </span>
                </span>
                <ArrowUpRight size={19} className="shrink-0 text-[#94A3B8]" />
              </a>
            );
          })}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function ExportInquiryCTA() {
  const phoneNumber = "+918042755758";
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  return (
    <section
      id="export-inquiry"
      className="w-full overflow-hidden bg-[#29436D] text-white"
    >
      <div
        className="
          mx-auto grid w-full max-w-[1440px] lg:min-w-[90%]
          grid-cols-1 items-center
          gap-12 px-5 py-14
          sm:px-10 sm:py-16
          lg:min-h-[650px]
          lg:grid-cols-[minmax(0,1fr)_minmax(0,488px)]
          lg:gap-[60px]
          lg:px-[80px]
          xl:h-[803px]
          xl:gap-[70px]
          xl:px-[104px]
          xl:py-0
        "
      >
        {/* LEFT SIDE - CONTENT */}
        <div className="flex min-w-0 flex-col items-start">
          {/* Small eyebrow */}
          <div className="mb-[16px] flex items-center gap-[12px]">
            <span className="h-px w-[24px] bg-[#7CC3E1]" />

            <span
              className="
                text-[12px] font-medium
                tracking-[0.2px] text-[#83C8E6]
                sm:text-[13px]
              "
            >
              Start an Export Inquiry
            </span>
          </div>

          {/* Main heading */}
          <h2
            className="
              max-w-[720px]
              text-[40px] font-medium
              leading-[1.08]
              tracking-[-1.6px]
              text-white
              sm:text-[52px]
              md:text-[62px]
              lg:text-[60px]
              xl:text-[74px]
              xl:tracking-[-2px]
            "
          >
            Let's Build Stronger
            <br className="hidden lg:block" /> Global Healthcare
            <br className="hidden lg:block" />{" "}
            <span className="text-[#ff6f61]">Connections.</span>
          </h2>

          {/* Description */}
          <p
            className="
              mt-[28px]
              max-w-[560px]
              text-[14px]
              font-normal
              leading-[1.75]
              text-[#C6D3E4]
              sm:text-[16px]
              lg:text-[17px]
              xl:mt-[32px]
            "
          >
            Connect with Keshavdas &amp; Sons Pharma Exporter to discuss
            pharmaceutical product availability, wholesale requirements and
            export inquiries.
          </p>

          {/* CTA Buttons */}
          <div
            className="
              mt-[35px]
              flex w-full flex-wrap
              items-center gap-[12px]
              sm:w-auto
              xl:mt-[42px]
            "
          >
            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => setIsQuoteOpen(true)}
              className="
                group inline-flex
                min-h-[54px]
                items-center justify-between
                gap-[20px]
                rounded-full
                bg-white
                py-[6px] pl-[26px] pr-[6px]
                text-[14px] font-medium
                text-[#29436D]
                transition-all duration-300
                hover:bg-[#F3F7FB]
                hover:shadow-lg
                sm:text-[15px]
                cursor-pointer
              "
            >
              Request an Export Quote
              <span
                className="
                  flex h-[42px] w-[42px]
                  shrink-0 items-center
                  justify-center rounded-full
                  bg-[#ff6f61]
                  text-white
                  transition-transform duration-300
                  group-hover:rotate-45
                "
              >
                <ArrowUpRight size={20} strokeWidth={2} />
              </span>
            </button>

            {/* Secondary CTA */}
            <Link
              to="/contact"
              className="
                group inline-flex
                min-h-[54px]
                items-center justify-between
                gap-[20px]
                rounded-full
                border border-[#607697]
                bg-transparent
                py-[6px] pl-[26px] pr-[6px]
                text-[14px] font-medium
                text-white
                transition-all duration-300
                hover:border-white
                hover:bg-white/10
                sm:text-[15px]
              "
            >
              Contact Our Team
              <span
                className="
                  flex h-[42px] w-[42px]
                  shrink-0 items-center
                  justify-center rounded-full
                  bg-[#D9E3ED]
                  text-[#FF9436]
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              >
                <ArrowRight size={19} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div
          className="
            relative mx-auto
            w-full max-w-[488px]
            lg:mx-0
          "
        >
          <div
            className="
              relative aspect-[488/540]
              w-full overflow-hidden
              rounded-[28px]
              bg-[#B9DBE1]
              sm:rounded-[30px]
            "
          >
            {/* Single pharmaceutical image */}
            <img
              src={PharmaceuticalVials}
              alt="Pharmaceutical glass vials"
              loading="lazy"
              className="
                block h-full w-full
                object-cover object-center
              "
            />

            {/* Contact card overlay */}
            <a
              href={`tel:${phoneNumber}`}
              aria-label="Call our export team"
              className="
                absolute bottom-[20px] left-[18px]
                inline-flex max-w-[calc(100%-36px)]
                items-center gap-[13px]
                rounded-[16px]
                bg-white
                px-[14px] py-[12px]
                shadow-[0_5px_18px_rgba(0,0,0,0.08)]
                transition-all duration-300
                hover:-translate-y-[3px]
                hover:shadow-lg
                sm:bottom-[22px]
                sm:left-[20px]
              "
            >
              {/* Phone icon */}
              <span
                className="
                  flex h-[44px] w-[44px]
                  shrink-0 items-center
                  justify-center
                  rounded-[12px]
                  bg-[#ff6f61]
                  text-white
                "
              >
                <Phone size={21} strokeWidth={2} />
              </span>

              {/* Contact information */}
              <span className="flex min-w-0 flex-col">
                <span
                  className="
                    text-[12px]
                    leading-[1.4]
                    text-[#89929C]
                    sm:text-[13px]
                  "
                >
                  Talk to our export team
                </span>

                <span
                  className="
                    text-[16px]
                    font-semibold
                    leading-[1.5]
                    text-[#141414]
                    sm:text-[18px]
                  "
                >
                  +91 88060 01214
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
      <ExportQuotePopup
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </section>
  );
}
