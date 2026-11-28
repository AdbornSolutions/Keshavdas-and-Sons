import {
  ArrowRight,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";

const enquiryTypes = [
  "Product Enquiry",
  "Wholesale Enquiry",
  "International Sourcing",
  "Export Enquiry",
  "Business Partnership",
  "Other",
];

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Japan",
  "South Korea",
  "Philippines",
  "Thailand",
  "New Zealand",
  "Other",
];

const dialingCodes = [
  { country: "India", flag: "🇮🇳", code: "+91" },
  { country: "USA / Canada", flag: "🇺🇸", code: "+1" },
  { country: "UK", flag: "🇬🇧", code: "+44" },
  { country: "Australia", flag: "🇦🇺", code: "+61" },
  { country: "Japan", flag: "🇯🇵", code: "+81" },
  { country: "South Korea", flag: "🇰🇷", code: "+82" },
  { country: "Philippines", flag: "🇵🇭", code: "+63" },
  { country: "Thailand", flag: "🇹🇭", code: "+66" },
  { country: "New Zealand", flag: "🇳🇿", code: "+64" },
];

const initialForm = {
  firstName: "",
  companyName: "",
  email: "",
  phoneCode: "+91",
  phone: "",
  country: "",
  enquiryType: "",
  message: "",
};

/* ----------------------------------
   REUSABLE FORM FIELD
---------------------------------- */

function FormInput({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
}) {
  return (
    <label className="flex min-w-0 flex-col">
      <span
        className="
          mb-[9px]
          text-[14px] font-semibold
          leading-[1.25]
          text-[#101A34]
          sm:text-[16px]
          2xl:text-[19px]
        "
      >
        {label}
        <span className="ml-[4px] text-[#FF4D3A]">*</span>
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className="
          h-[48px] w-full min-w-0
          rounded-[10px]
          border border-[#BDCDE3]
          bg-white
          px-[16px]
          text-[14px]
          text-[#183766]
          outline-none
          transition-all duration-200
          placeholder:text-[#77859E]
          focus:border-[#FF8420]
          focus:ring-[3px]
          focus:ring-[#FF8420]/10
          sm:h-[52px]
          sm:text-[15px]
          2xl:text-[18px]
        "
      />
    </label>
  );
}

/* ----------------------------------
   CONTACT DETAILS
---------------------------------- */

const contactDetails = [
  {
    id: "phone",
    label: "Call Us",
    value: "+91 80427 55758",
    href: "tel:+918042755758",
    icon: Phone,
  },
  {
    id: "website",
    label: "Visit Our Website",
    value: "onlineglobalpharmacy.com",
    href: "https://onlineglobalpharmacy.com",
    icon: Globe2,
  },
  {
    id: "location",
    label: "Our Location",
    value: "India",
    href: null,
    icon: MapPin,
  },
];

function SocialIcon({ icon: Icon, label, href }) {
  const styles = `
    flex h-[54px] w-[54px]
    items-center justify-center
    rounded-full
    border border-white/80
    text-white
    transition-all duration-300
    sm:h-[65px] sm:w-[65px]
    2xl:h-[75px] 2xl:w-[75px]
  `;

  if (!href) {
    return (
      <span aria-hidden="true" className={styles}>
        <Icon size={28} strokeWidth={1.7} className="sm:h-[32px] sm:w-[32px]" />
      </span>
    );
  }

  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`
        ${styles}
        hover:border-[#FF9436]
        hover:bg-[#FF9436]
      `}
    >
      <Icon size={28} strokeWidth={1.7} className="sm:h-[32px] sm:w-[32px]" />
    </a>
  );
}

function ContactInformation({ emailAddress, linkedinUrl, whatsappUrl }) {
  return (
    <aside
      className="
        relative flex h-full
        min-w-0 flex-col
        overflow-hidden
        rounded-[22px]
        bg-gradient-to-br
        from-[#195592]
        via-[#13508D]
        to-[#0C417C]
        px-[22px] py-[28px]
        text-white
        shadow-[0_12px_28px_rgba(26,76,130,0.12)]
        sm:px-[32px]
        sm:py-[35px]
        lg:min-h-[600px]
        2xl:min-h-[655px]
        2xl:px-[33px]
        2xl:py-[46px]
      "
    >
      {/* Soft blue light effect */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-[100px]
          bottom-[10px]
          h-[310px] w-[310px]
          rounded-full
          bg-[#4489C8]/25
          blur-[60px]
        "
      />

      {/* Contact details */}
      <div className="relative z-10">
        {contactDetails.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className={`
                flex items-center
                gap-[17px]
                py-[22px]
                2xl:gap-[28px]
                2xl:py-[25px]
                ${index !== 0 ? "border-t border-white/35" : "pt-0"}
              `}
            >
              {/* Icon background */}
              <div
                className="
                  flex h-[66px] w-[66px]
                  shrink-0 items-center
                  justify-center
                  rounded-[17px]
                  bg-white/15
                  2xl:h-[80px]
                  2xl:w-[80px]
                "
              >
                <Icon
                  size={30}
                  strokeWidth={1.8}
                  className={
                    item.id === "phone" || item.id === "location"
                      ? "text-[#FF9436]"
                      : "text-white"
                  }
                />
              </div>

              {/* Information */}
              <div className="min-w-0">
                <p
                  className="
                    text-[15px]
                    font-normal
                    leading-[1.4]
                    text-white
                    2xl:text-[19px]
                  "
                >
                  {item.label}
                </p>

                {item.href ? (
                  <a
                    href={item.href}
                    target={item.id === "website" ? "_blank" : undefined}
                    rel={
                      item.id === "website" ? "noopener noreferrer" : undefined
                    }
                    className="
                      mt-[7px] block
                      break-words
                      text-[16px] font-bold
                      leading-[1.35]
                      text-white
                      transition-colors
                      hover:text-[#FFB674]
                      2xl:text-[21px]
                    "
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    className="
                      mt-[7px]
                      text-[17px] font-bold
                      text-white
                      2xl:text-[23px]
                    "
                  >
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Social connections */}
      <div
        className="
          relative z-10
          mt-[65px]
          sm:mt-auto
          sm:pt-[55px]
        "
      >
        <div className="flex items-center gap-[9px]">
          <span className="h-[3px] w-[29px] bg-[#FF9436]" />

          <h3
            className="
              text-[15px]
              font-medium
              text-white
              sm:text-[17px]
              2xl:text-[18px]
            "
          >
            Connect With Us Globally
          </h3>
        </div>

        <div
          className="
            mt-[22px]
            flex items-center
            gap-[15px]
            sm:gap-[20px]
            2xl:mt-[25px]
          "
        >
          <SocialIcon
            icon={Mail}
            label="Email us"
            href={emailAddress ? `mailto:${emailAddress}` : undefined}
          />

          <SocialIcon
            icon={FaLinkedinIn}
            label="Connect on LinkedIn"
            href={linkedinUrl}
          />

          <SocialIcon
            icon={MessageCircle}
            label="Contact on WhatsApp"
            href={whatsappUrl}
          />
        </div>
      </div>
    </aside>
  );
}

/* ----------------------------------
   ENQUIRY FORM
---------------------------------- */

function EnquiryForm({ onSubmitEnquiry }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (typeof onSubmitEnquiry !== "function") {
      setStatus({
        type: "info",
        message:
          "Please connect the enquiry form to your backend to enable submissions.",
      });
      return;
    }

    try {
      setSubmitting(true);
      setStatus({ type: "", message: "" });

      await onSubmitEnquiry({
        ...form,
        fullPhone: `${form.phoneCode}${form.phone}`,
      });

      setForm(initialForm);

      setStatus({
        type: "success",
        message: "Your enquiry has been submitted successfully.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: "Unable to submit your enquiry. Please try again.",
      });
      console.log(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="
        relative h-full min-w-0
        rounded-[22px]
        bg-white
        px-[20px] py-[28px]
        shadow-[0_12px_28px_rgba(26,76,130,0.12)]
        sm:px-[35px]
        sm:py-[32px]
        2xl:min-h-[655px]
        2xl:px-[39px]
        2xl:py-[22px]
      "
    >
      {/* Form heading */}
      <div
        className="
          mb-[25px]
          flex items-center
          gap-[14px]
          2xl:mb-[24px]
        "
      >
        <span
          className="
            h-[5px] w-[40px]
            shrink-0
            bg-[#FF7A0A]
            sm:w-[48px]
          "
        />

        <h2
          className="
            font-serif
            text-[32px]
            font-bold
            leading-[1.1]
            tracking-[-0.5px]
            text-[#0C2D63]
            sm:text-[42px]
            2xl:text-[51px]
          "
        >
          Send an Enquiry
        </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col">
        {/* Input grid */}
        <div
          className="
            grid grid-cols-1
            gap-x-[40px]
            gap-y-[20px]
            md:grid-cols-2
            2xl:gap-y-[18px]
          "
        >
          <FormInput
            label="First Name"
            name="firstName"
            value={form.firstName}
            onChange={updateField}
            placeholder="Enter your first name"
            autoComplete="given-name"
          />

          <FormInput
            label="Company Name"
            name="companyName"
            value={form.companyName}
            onChange={updateField}
            placeholder="Enter your company name"
            autoComplete="organization"
          />

          <FormInput
            label="Work Email"
            name="email"
            value={form.email}
            onChange={updateField}
            type="email"
            placeholder="Enter your work email"
            autoComplete="email"
          />

          {/* Phone number with country code */}
          <label className="flex min-w-0 flex-col">
            <span
              className="
                mb-[9px]
                text-[14px] font-semibold
                text-[#101A34]
                sm:text-[16px]
                2xl:text-[19px]
              "
            >
              Phone Number
              <span className="ml-[4px] text-[#FF4D3A]">*</span>
            </span>

            <div
              className="
                flex h-[48px] w-full
                overflow-hidden
                rounded-[10px]
                border border-[#BDCDE3]
                bg-white
                transition-all
                focus-within:border-[#FF8420]
                focus-within:ring-[3px]
                focus-within:ring-[#FF8420]/10
                sm:h-[52px]
              "
            >
              <select
                name="phoneCode"
                value={form.phoneCode}
                onChange={updateField}
                aria-label="Country dialing code"
                className="
                  w-[100px] shrink-0
                  border-r border-[#BDCDE3]
                  bg-white
                  px-[7px]
                  text-[12px]
                  font-medium
                  text-[#173B68]
                  outline-none
                  sm:w-[112px]
                  sm:px-[9px]
                  sm:text-[14px]
                "
              >
                {dialingCodes.map((item) => (
                  <option
                    key={`${item.country}-${item.code}`}
                    value={item.code}
                  >
                    {item.flag} {item.code}
                  </option>
                ))}
              </select>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={updateField}
                required
                autoComplete="tel-national"
                placeholder="Enter your phone number"
                className="
                  h-full w-full min-w-0
                  bg-transparent
                  px-[12px]
                  text-[13px]
                  text-[#173B68]
                  outline-none
                  placeholder:text-[#77859E]
                  sm:px-[15px]
                  sm:text-[15px]
                  2xl:text-[18px]
                "
              />
            </div>
          </label>

          {/* Country */}
          <label className="flex min-w-0 flex-col">
            <span
              className="
                mb-[9px]
                text-[14px]
                font-semibold
                text-[#101A34]
                sm:text-[16px]
                2xl:text-[19px]
              "
            >
              Country
              <span className="ml-[4px] text-[#FF4D3A]">*</span>
            </span>

            <select
              name="country"
              value={form.country}
              onChange={updateField}
              required
              autoComplete="country-name"
              className="
                h-[48px] w-full
                rounded-[10px]
                border border-[#BDCDE3]
                bg-white
                px-[15px]
                text-[14px]
                text-[#173B68]
                outline-none
                focus:border-[#FF8420]
                focus:ring-[3px]
                focus:ring-[#FF8420]/10
                sm:h-[52px]
                sm:text-[15px]
                2xl:text-[18px]
              "
            >
              <option value="">Select country</option>

              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </label>

          {/* Enquiry type */}
          <label className="flex min-w-0 flex-col">
            <span
              className="
                mb-[9px]
                text-[14px] font-semibold
                text-[#101A34]
                sm:text-[16px]
                2xl:text-[19px]
              "
            >
              Enquiry Type
              <span className="ml-[4px] text-[#FF4D3A]">*</span>
            </span>

            <select
              name="enquiryType"
              value={form.enquiryType}
              onChange={updateField}
              required
              className="
                h-[48px] w-full
                rounded-[10px]
                border border-[#BDCDE3]
                bg-white
                px-[15px]
                text-[14px]
                text-[#173B68]
                outline-none
                focus:border-[#FF8420]
                focus:ring-[3px]
                focus:ring-[#FF8420]/10
                sm:h-[52px]
                sm:text-[15px]
                2xl:text-[18px]
              "
            >
              <option value="">Select enquiry type</option>

              {enquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Message */}
        <label
          className="
            mt-[20px]
            flex flex-col
            2xl:mt-[18px]
          "
        >
          <span
            className="
              mb-[9px]
              text-[14px] font-semibold
              text-[#101A34]
              sm:text-[16px]
              2xl:text-[19px]
            "
          >
            Message
            <span className="ml-[4px] text-[#FF4D3A]">*</span>
          </span>

          <textarea
            name="message"
            value={form.message}
            onChange={updateField}
            placeholder="Tell us about your requirement (products, quantity, market, etc.)"
            required
            rows={4}
            className="
              min-h-[118px] w-full
              resize-y
              rounded-[10px]
              border border-[#BDCDE3]
              bg-white
              px-[17px] py-[13px]
              text-[14px]
              leading-[1.5]
              text-[#173B68]
              outline-none
              placeholder:text-[#77859E]
              focus:border-[#FF8420]
              focus:ring-[3px]
              focus:ring-[#FF8420]/10
              sm:text-[16px]
              2xl:text-[18px]
            "
          />
        </label>

        {/* Submit button */}
        <div className="mt-[23px]">
          <button
            type="submit"
            disabled={submitting}
            className="
              inline-flex h-[54px]
              min-w-[215px]
              cursor-pointer
              items-center justify-center
              gap-[30px]
              rounded-full
              bg-[#FF7905]
              px-[27px]
              text-[16px]
              font-semibold
              text-white
              transition-all duration-300
              hover:bg-[#EC6F00]
              hover:shadow-[0_8px_20px_rgba(255,121,5,0.22)]
              disabled:cursor-not-allowed
              disabled:opacity-60
              sm:h-[62px]
              sm:min-w-[270px]
              sm:text-[19px]
              2xl:h-[67px]
              2xl:min-w-[336px]
              2xl:text-[22px]
            "
          >
            {submitting ? "Submitting..." : "Send Enquiry"}

            <ArrowRight size={25} strokeWidth={2} className="shrink-0" />
          </button>
        </div>

        {/* Form response */}
        {status.message && (
          <p
            role="status"
            className={`
              mt-[13px]
              text-[13px] leading-[1.5]
              ${
                status.type === "success"
                  ? "text-green-700"
                  : status.type === "error"
                    ? "text-red-600"
                    : "text-[#476586]"
              }
            `}
          >
            {status.message}
          </p>
        )}
      </form>
    </div>
  );
}

/* ----------------------------------
   MAIN COMPONENT
---------------------------------- */

export default function ContactEnquiry({
  onSubmitEnquiry,
  emailAddress,
  linkedinUrl,
  whatsappUrl,
}) {
  return (
    <section
      id="contact-enquiry"
      className="
        w-full
        bg-gradient-to-b
        from-[#EAF5FF]
        via-[#F3F9FF]
        to-[#E7F3FF]
      "
    >
      <div
        className="
          mx-auto w-full
          max-w-[1400px]
          lg:min-w-[90%]
          px-5 py-[45px]
          sm:px-8 sm:py-[60px]
          lg:px-[60px]
          xl:px-[78px]
        "
      >
        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-[20px]
            lg:grid-cols-[30%_minmax(0,1fr)]
            lg:gap-[25px]
            2xl:grid-cols-[486px_minmax(0,1fr)]
            2xl:gap-[28px]
          "
        >
          {/* Left contact information */}
          <ContactInformation
            emailAddress={emailAddress}
            linkedinUrl={linkedinUrl}
            whatsappUrl={whatsappUrl}
          />

          {/* Right enquiry form */}
          <EnquiryForm onSubmitEnquiry={onSubmitEnquiry} />
        </div>
      </div>
    </section>
  );
}
