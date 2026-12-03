import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import InternationalStandards from "../componenets/InternationalStandards";
import RegulatoryComplianceProcess from "../componenets/RegulatoryComplianceProcess";
import RegulatoryExportDocuments from "../componenets/RegulatoryExportDocuments";
import RegulatoryFramework from "../componenets/RegulatoryFramework";
import RegulatoryInformationHero from "../componenets/RegulatoryInformationHero";

const RegulatoryInformation = () => {
  return (
    <>
      <div className="flex flex-col gap-[60px]">
        <RegulatoryInformationHero />
        <RegulatoryFramework />
        <RegulatoryExportDocuments />
        <RegulatoryComplianceProcess />
        <InternationalStandards />
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default RegulatoryInformation;
