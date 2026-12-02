import ExploreByTopic from "../componenets/ExploreByTopic";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import FeaturedInsights from "../componenets/FeaturedInsights";
import IndustryTrends from "../componenets/IndustryTrends";
import InsightsHero from "../componenets/InsightsHero";
import ResourcesKnowledgeHub from "../componenets/ResourcesKnowledgeHub";

const Insights = () => {
  return (
    <>
      <div>
        <InsightsHero />
        <FeaturedInsights />
        <ExploreByTopic />
        <IndustryTrends />
        <ResourcesKnowledgeHub />
        <ExportInquiryCTA />
      </div>
    </>
  );
};

export default Insights;
