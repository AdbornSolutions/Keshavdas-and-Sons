import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import QualityAssurance from "../componenets/QualityAssurance";
import QualityCommitment from "../componenets/QualityCommitment";
import QualityHero from "../componenets/QualityHero";
import QualitySystems from "../componenets/QualitySystems";
import RegulatoryCompliance from "../componenets/RegulatoryCompliance";

const QualityCompliance = () => {
  return (
    <>
      <div className="flex flex-col gap-[60px]">
        <QualityHero />
        <QualityCommitment />
        <QualitySystems />
        <RegulatoryCompliance />
        <QualityAssurance />
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default QualityCompliance;
