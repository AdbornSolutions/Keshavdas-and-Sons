import {
  ClipboardList,
  FileText,
  FlaskConical,
  Globe2,
  Package,
  ShieldCheck,
} from "lucide-react";
import documentsImage from "../assets/regulatory-export-documents.webp";

const documents = [
  {
    icon: FlaskConical,
    title: "Certificate of Analysis (COA)",
    description: "Batch-wise quality assurance and test reports.",
  },
  {
    icon: FileText,
    title: "Commercial Invoice",
    description: "Product, quantity and value details for import.",
  },
  {
    icon: Package,
    title: "Packing List",
    description: "Detailed product and packaging information.",
  },
  {
    icon: ShieldCheck,
    title: "MSDS (Material Safety Data Sheet)",
    description: "Safety, handling and storage information.",
  },
  {
    icon: ClipboardList,
    title: "Shipping Bill",
    description: "Official export document as per Indian regulations.",
  },
  {
    icon: Globe2,
    title: "Other Market-Specific Certificates",
    description: "As required (e.g. Free Sale Certificate, CPP, etc.).",
  },
];

export default function RegulatoryExportDocuments() {
  return (
    <section
      id="regulatory-export-documents"
      aria-labelledby="regulatory-export-documents-title"
      className="relative isolate w-full overflow-hidden bg-[linear-gradient(110deg,#F8FBFE_0%,#F2F8FD_55%,#EAF5FD_100%)] text-[#091C42]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] lg:min-w-[90%] grid-cols-1 items-center gap-8 px-5 py-12 sm:px-10 sm:py-14 md:px-12 lg:min-h-[550px] lg:grid-cols-[61%_39%] lg:gap-0 lg:py-9 xl:min-h-[580px] xl:grid-cols-[62%_38%]">
        {/* LEFT: heading and document grid */}
        <div className="min-w-0 lg:pr-7 xl:pr-10">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#10264F] sm:text-[12px]">
            Regulatory Documentation
          </p>
          <span
            aria-hidden="true"
            className="mt-[9px] block h-[3px] w-[57px] bg-[#ff6f61]"
          />
          <h2
            id="regulatory-export-documents-title"
            className="mt-[13px] font-serif text-[clamp(32px,3.1vw,46px)] font-bold leading-[1.1] tracking-[-0.035em] text-[#081A40]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Key Export Documents
          </h2>
          <p className="mt-4 max-w-[740px] text-[14px] leading-[1.6] text-[#2B3C54] sm:text-[16px] lg:text-[15px] xl:text-[17px]">
            We provide complete and accurate documentation as per international
            regulatory requirements for smooth and compliant exports.
          </p>

          {/* Desktop: 3 columns x 2 rows; responsive smaller screens */}
          <div className="mt-7 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:gap-3 xl:grid-cols-3">
            {documents.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="flex min-w-0 items-start gap-3 rounded-[11px] border border-[#E6EDF5] bg-white/95 px-[12px] py-[16px] shadow-[0_5px_13px_rgba(36,79,121,0.09)] sm:px-[14px] lg:min-h-[122px] xl:gap-[10px] xl:px-[12px]"
              >
                <Icon
                  aria-hidden="true"
                  size={26}
                  strokeWidth={1.85}
                  className="mt-[2px] h-[26px] w-[26px] shrink-0 text-[#ff6f61]"
                />
                <div className="min-w-0">
                  <h3 className="text-[12px] font-extrabold leading-[1.3] text-[#0A1D43] sm:text-[13px] xl:text-[12px] 2xl:text-[13px]">
                    {title}
                  </h3>
                  <p className="mt-[6px] text-[11px] leading-[1.5] text-[#435269] sm:text-[12px] xl:text-[11px] 2xl:text-[12px]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* RIGHT: reference photo of labeled export-document binders */}
        <div className="relative h-[310px] w-full overflow-hidden rounded-[13px] bg-[#E2ECF4] sm:h-[440px] md:h-[490px] lg:h-[490px] xl:h-[520px]">
          <img
            src={documentsImage}
            alt="Organized regulatory export binders labeled COA, MSDS, Packing List, Commercial Invoice and Shipping Bill"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
