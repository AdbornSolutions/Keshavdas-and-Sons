import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import FAQBrowseTopics from "../componenets/FAQBrowseTopics";
import FAQDocumentation from "../componenets/FAQDocumentation.jsx";
import FAQExportProcess from "../componenets/FAQExportProcess.jsx";
import FAQHero from "../componenets/FAQHero";
import FAQOrdersPaymentsSupport from "../componenets/FAQOrdersPaymentsSupport.jsx";
import FAQPopularQuestions from "../componenets/FAQPopularQuestions.jsx";

const FAQs = () => {
  return (
    <>
      <div className="flex flex-col gap-[60px]">
        <FAQHero />
        <FAQBrowseTopics />
        <FAQPopularQuestions />
        <FAQExportProcess />
        <FAQDocumentation />
        <FAQOrdersPaymentsSupport />
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default FAQs;
