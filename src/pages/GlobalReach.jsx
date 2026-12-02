import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import InternationalReach from "../componenets/GlobalReach";
import GlobalReachHero from "../componenets/GlobalReachHero";
import InternationalRequirements from "../componenets/InternationalRequirements";
import MarketsWeServe from "../componenets/MarketsWeServe";
import ReliableExportNetwork from "../componenets/ReliableExportNetwork";
import TrustedAcrossBorders from "../componenets/TrustedAcrossBorders";

const GlobalReach = () => {
  return (
    <>
      <div className="flex flex-col gap-[60px]">
        <GlobalReachHero />
        <MarketsWeServe />
        <InternationalReach />
        <ReliableExportNetwork />
        <InternationalRequirements />
        <TrustedAcrossBorders />
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default GlobalReach;
