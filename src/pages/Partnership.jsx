import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import PartnershipGlobalReach from "../componenets/PartnershipGlobalReach";
import PartnershipHero from "../componenets/PartnershipHero";
import PartnershipOpportunities from "../componenets/PartnershipOpportunities";
import PartnershipProcess from "../componenets/PartnershipProcess";
import PartnershipTestimonials from "../componenets/PartnershipTestimonials";
import PartnershipWhyPartnerWithUs from "../componenets/PartnershipWhyPartnerWithUs";

const Partnership = () => {
  return (
    <>
      <div className="flex flex-col gap-[60px]">
        <PartnershipHero />
        <PartnershipWhyPartnerWithUs />
        <PartnershipOpportunities />
        <PartnershipProcess />
        <PartnershipGlobalReach />
        <PartnershipTestimonials />
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default Partnership;
