import { CheckCircle2, LoaderCircle, PhoneCall, X } from "lucide-react";
import { useState } from "react";

const SUPPORT_NUMBER = "18002122323";
const SUPPORT_DISPLAY = "1800-212-2323";
const CALLBACK_API_URL = import.meta.env.VITE_CALLBACK_API_URL;

export default function BottomCallBar() {
  const [open, setOpen] = useState(true);
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  if (!open) return null;

  async function requestCallback(event) {
    event.preventDefault();
    const digits = phone.replace(/\D/g, "");

    if (!/^[6-9]\d{9}$/.test(digits)) {
      setStatus("error");
      setMessage("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!CALLBACK_API_URL) {
      setStatus("error");
      setMessage(
        "Callback service is not configured yet. Please call the number shown.",
      );
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch(CALLBACK_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: `+91${digits}`,
          source: "bottom-call-bar",
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("success");
      setMessage("Callback request received.");
      setPhone("");
    } catch {
      setStatus("error");
      setMessage("We couldn't submit your request. Please call us directly.");
    }
  }

  return (
    <aside
      aria-label="Order medicines by phone"
      className="fixed inset-x-0 bottom-0 z-[9999] border-t border-[#E7E9EC] bg-[#F8F9FA] shadow-[0_-2px_12px_rgba(0,0,0,0.04)]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-4 py-3 sm:px-6 lg:min-h-[60px] lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-[5%] lg:py-2">
        {/* Left: call information */}
        <div className="flex min-w-0 items-center gap-[9px] pr-9 lg:flex-1 lg:pr-0">
          <PhoneCall
            className="h-[24px] w-[24px] shrink-0 text-[#268DC8]"
            strokeWidth={2.8}
            aria-hidden="true"
          />
          <p className="text-[12px] leading-[1.45] text-[#242424] sm:text-[13px] lg:whitespace-nowrap lg:text-[14px]">
            <strong className="font-semibold text-[#151515]">
              Order Medicines
            </strong>{" "}
            <span>Call us at </span>
            <a
              href={`tel:${SUPPORT_NUMBER}`}
              className="font-semibold text-[#25875A] hover:underline"
            >
              {SUPPORT_DISPLAY}
            </a>
            <span> or get a call back</span>
          </p>
        </div>

        {/* Right: phone input and request button */}
        <form
          onSubmit={requestCallback}
          className="flex w-full min-w-0 flex-col gap-2 pr-9 sm:flex-row sm:items-center lg:w-auto lg:flex-none lg:gap-[10px] lg:pr-10"
        >
          <div className="flex h-[41px] w-full items-center overflow-hidden rounded-[6px] border border-[#9199A1] bg-white focus-within:border-[#268DC8] focus-within:ring-1 focus-within:ring-[#268DC8] sm:flex-1 lg:w-[298px] lg:flex-none">
            <span
              className="shrink-0 pl-[13px] text-[20px] leading-none"
              aria-hidden="true"
            >
              🇮🇳
            </span>
            <span className="ml-2 border-r border-[#D8DDE1] pr-[9px] text-[13px] text-[#7E858C]">
              +91
            </span>
            <label htmlFor="bottom-call-phone" className="sr-only">
              Enter Phone Number
            </label>
            <input
              id="bottom-call-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                if (status !== "loading") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              disabled={status === "loading"}
              aria-invalid={status === "error"}
              aria-describedby={message ? "bottom-call-feedback" : undefined}
              className="h-full min-w-0 flex-1 bg-transparent px-[10px] text-[13px] text-[#222] outline-none placeholder:text-[#80868C]"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-[41px] w-full shrink-0 items-center justify-center gap-[7px] rounded-[6px] bg-[#ff6f61] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#FF594E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF594E] disabled:cursor-wait disabled:opacity-70 sm:w-[246px]"
          >
            {status === "loading" ? (
              <LoaderCircle
                size={16}
                className="animate-spin"
                aria-hidden="true"
              />
            ) : status === "success" ? (
              <CheckCircle2 size={16} aria-hidden="true" />
            ) : (
              <PhoneCall size={16} fill="currentColor" aria-hidden="true" />
            )}
            {status === "loading"
              ? "Submitting..."
              : status === "success"
                ? "Request Sent"
                : "Get a Call to Order Medicines"}
          </button>
        </form>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close order-by-phone bar"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md text-[#151515] transition-colors hover:bg-[#E9ECEF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#268DC8] lg:right-[3.7%] lg:top-1/2 lg:-translate-y-1/2"
        >
          <X size={22} strokeWidth={1.9} />
        </button>
      </div>
      {message && (
        <div
          id="bottom-call-feedback"
          role="status"
          className={`mx-auto max-w-[1440px] px-4 pb-2 text-[12px] sm:px-6 lg:px-[5%] ${status === "error" ? "text-red-600" : "text-green-700"}`}
        >
          {message}
        </div>
      )}
    </aside>
  );
}
