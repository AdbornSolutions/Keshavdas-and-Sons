import ExportDocumentation from "../componenets/ExportDocumentation";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import ExportPackagingQuality from "../componenets/ExportPackagingQuality";
import ExportProcessHero from "../componenets/ExportProcessHero";
import ExportProcessSteps from "../componenets/ExportProcessSteps";
import ExportShippingCoordination from "../componenets/ExportShippingCoordination";
import ExportSupport from "../componenets/ExportSupport";

const ExportProcess = () => {
  return (
    <>
      <div className="flex flex-col gap-[60px]">
        <ExportProcessHero />
        <ExportProcessSteps />
        <ExportDocumentation />
        <ExportPackagingQuality />
        <ExportShippingCoordination />
        <ExportSupport />
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default ExportProcess;
