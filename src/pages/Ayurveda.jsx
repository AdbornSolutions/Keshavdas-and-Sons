import AyurvedaCategories from "../componenets/AyurvedaCategories";
import AyurvedaHero from "../componenets/AyurvedaHero";
import AyurvedaJourney from "../componenets/AyurvedaJourney";
import AyurvedaWisdom from "../componenets/AyurvedaWisdom";
import AyurvedicFeaturedBrands from "../componenets/AyurvedicFeaturedBrands";
import AyurvedicPortfolio from "../componenets/AyurvedicPortfolio";
// import AyurvedicWellnessJourney from "../componenets/AyurvedicWellnessJourney";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";

const Ayurveda = () => {
  return (
    <>
      <div className="flex flex-col gap-[60px]">
        <AyurvedaHero />
        <AyurvedaWisdom />
        <AyurvedaCategories />
        <AyurvedicFeaturedBrands />
        <AyurvedaJourney />
        <AyurvedicPortfolio />
        {/* <AyurvedicWellnessJourney /> */}
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default Ayurveda;
