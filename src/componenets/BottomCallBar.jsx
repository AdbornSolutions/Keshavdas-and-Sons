import { CheckCircle2, LoaderCircle, PhoneCall, X } from "lucide-react";

import { useState } from "react";

import PhoneInput, {
  isValidPhoneNumber,
  parsePhoneNumber,
} from "react-phone-number-input";

import "react-phone-number-input/style.css";

const SUPPORT_NUMBER = "18002122323";
const SUPPORT_DISPLAY = "1800-212-2323";

const CALLBACK_API_URL = import.meta.env.VITE_CALLBACK_API_URL;

export default function BottomCallBar() {
  const [open, setOpen] = useState(true);

  const [phone, setPhone] = useState("");

  const [status, setStatus] = useState("idle");

  const [message, setMessage] = useState("");

  async function requestCallback(event) {
    event.preventDefault();

    // Validate international phone number
    if (!phone || !isValidPhoneNumber(phone)) {
      setStatus("error");
      setMessage("Please enter a valid phone number for the selected country.");
      return;
    }

    if (!CALLBACK_API_URL) {
      setStatus("error");
      setMessage(
        "Callback service is not configured yet. Please contact our support team.",
      );
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const parsedPhone = parsePhoneNumber(phone);

      const response = await fetch(CALLBACK_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          phone: phone,
          country: parsedPhone?.country || null,
          countryCallingCode: parsedPhone?.countryCallingCode || null,
          source: "bottom-call-bar",
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus("success");
      setMessage("Callback request received.");
      setPhone("");
    } catch {
      setStatus("error");
      setMessage("We couldn't submit your request. Please try again.");
    }
  }

  if (!open) return null;

  return (
    <aside
      aria-label="Order medicines by phone"
      className="
        fixed inset-x-0 bottom-0 z-[9999]
        border-t border-[#E7E9EC]
        bg-[#F8F9FA]
        shadow-[0_-2px_12px_rgba(0,0,0,0.04)]
      "
    >
      <div
        className="
          mx-auto flex w-full
          max-w-[1440px]
          flex-col gap-3
          px-4 py-3

          sm:px-6

          lg:min-h-[60px]
          lg:flex-row
          lg:items-center
          lg:justify-between
          lg:gap-6
          lg:px-[5%]
          lg:py-2
        "
      >
        {/* LEFT SIDE */}
        <div
          className="
            flex min-w-0
            items-center gap-[9px]
            pr-9

            lg:flex-1
            lg:pr-0
          "
        >
          <PhoneCall
            className="
              h-[24px] w-[24px]
              shrink-0
              text-[#268DC8]
            "
            strokeWidth={2.8}
            aria-hidden="true"
          />

          <p
            className="
              text-[12px]
              leading-[1.45]
              text-[#242424]

              sm:text-[13px]

              lg:text-[14px]
            "
          >
            <strong className="font-semibold text-[#151515]">
              Order Medicines
            </strong>{" "}
            <span>Call us at </span>
            <a
              href={`tel:${SUPPORT_NUMBER}`}
              className="
                font-semibold
                text-[#25875A]
                hover:underline
              "
            >
              {SUPPORT_DISPLAY}
            </a>
            <span> or get a call back</span>
          </p>
        </div>

        {/* RIGHT SIDE */}
        <form
          onSubmit={requestCallback}
          className="
            flex w-full min-w-0
            flex-col gap-2
            pr-9

            sm:flex-row
            sm:items-center

            lg:w-auto
            lg:flex-none
            lg:gap-[10px]
            lg:pr-10
          "
        >
          {/* INTERNATIONAL PHONE INPUT */}
          <div
            className="
              flex h-[41px] w-full
              min-w-0 items-center

              rounded-[6px]
              border border-[#9199A1]
              bg-white

              focus-within:border-[#268DC8]
              focus-within:ring-1
              focus-within:ring-[#268DC8]

              sm:flex-1

              lg:w-[298px]
              lg:flex-none
            "
          >
            <PhoneInput
              id="bottom-call-phone"
              international
              withCountryCallingCode
              countryCallingCodeEditable={false}
              defaultCountry="IN"
              value={phone}
              onChange={(value) => {
                setPhone(value || "");

                if (status !== "loading") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              placeholder="Enter Phone Number"
              disabled={status === "loading"}
              aria-label="International phone number"
              aria-invalid={status === "error"}
              aria-describedby={message ? "bottom-call-feedback" : undefined}
              className="international-phone-input"
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="
              inline-flex h-[41px]
              w-full shrink-0
              items-center justify-center
              gap-[7px]

              rounded-[6px]
              bg-[#ff6f61]
              px-4

              text-[12px]
              font-semibold text-white

              transition-colors
              hover:bg-[#FF594E]

              disabled:cursor-wait
              disabled:opacity-70

              sm:w-[246px]
              cursor-pointer
            "
          >
            {status === "loading" ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : status === "success" ? (
              <CheckCircle2 size={16} />
            ) : (
              <PhoneCall size={16} fill="currentColor" />
            )}

            {status === "loading"
              ? "Submitting..."
              : status === "success"
                ? "Request Sent"
                : "Get a Call to Order Medicines"}
          </button>
        </form>

        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close order-by-phone bar"
          className="
            absolute right-3 top-3
            flex h-8 w-8
            items-center justify-center
            rounded-md
            text-[#151515]

            transition-colors
            hover:bg-[#E9ECEF]

            lg:right-[3.7%]
            lg:top-1/2
            lg:-translate-y-1/2

            cursor-pointer
          "
        >
          <X size={22} strokeWidth={1.9} />
        </button>
      </div>

      {/* FEEDBACK MESSAGE */}
      {message && (
        <div
          id="bottom-call-feedback"
          role="status"
          className={`
            mx-auto max-w-[1440px]
            px-4 pb-2
            text-[12px]

            sm:px-6

            lg:px-[5%]

            ${status === "error" ? "text-red-600" : "text-green-700"}
          `}
        >
          {message}
        </div>
      )}
    </aside>
  );
}
