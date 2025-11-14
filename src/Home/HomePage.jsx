import { Box } from "@chakra-ui/react";
import HeroSection from "./HeroSection";
import ValuePropositions from "./ValuePropositions";
import ProductShowcase from "./ProductShowcase";
import WellnessJourney from "./WellnessJourney";
import OurStory from "./OurStory";
import Categories from "./Categories";
import Testimonials from "./Testimonials";
import BlogHighlights from "./BlogHighlights";
import CallToAction from "./CallToAction";

function HomePage() {
  return (
    <Box>
      <HeroSection />
      <ValuePropositions />
      <ProductShowcase />
      <WellnessJourney />
      <OurStory />
      <Categories />
      <Testimonials />
      <BlogHighlights />
      <CallToAction />
    </Box>
  );
}

export default HomePage;
