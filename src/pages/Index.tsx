import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TrustTicker } from "@/components/TrustTicker";
import { CompanyOverview } from "@/components/CompanyOverview";
import { InteractiveQuiz } from "@/components/InteractiveQuiz";
import { ProblemSolutionGrid } from "@/components/ProblemSolutionGrid";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { AIAgentCatalog } from "@/components/AIAgentCatalog";
import { AutoSlider } from "@/components/AutoSlider";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { StrategyCTA } from "@/components/StrategyCTA";
import { ROI_CTA } from "@/components/ROI_CTA";
import { FinalCTA } from "@/components/FinalCTA";
import { SolutionsOffered } from "@/components/SolutionsOffered";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorFollower } from "@/components/CursorFollower";

const Index = () => {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <CursorFollower />
      <Header />
      <HeroSection />
      <TrustTicker />
      <CompanyOverview />
      <AutoSlider />
      <StrategyCTA />
      <InteractiveQuiz />
      <ProblemSolutionGrid />
      <SolutionsOffered />
      <ProcessTimeline />
      <AIAgentCatalog />
      <GuaranteeSection />
      <ROI_CTA />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
