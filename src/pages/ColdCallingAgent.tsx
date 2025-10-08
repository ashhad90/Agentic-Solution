import { HeroSection } from "@/components/cold-calling/HeroSection";
import { TrustedBy } from "@/components/cold-calling/TrustedBy";
import { HowItWorks } from "@/components/cold-calling/HowItWorks";
import { EnterprisePower } from "@/components/cold-calling/EnterprisePower";
import { CTABanner } from "@/components/cold-calling/CTABanner";
import { WhyLeaders } from "@/components/cold-calling/WhyLeaders";
import { WhyWorkWithUs } from "@/components/cold-calling/WhyWorkWithUs";
import { MetricsStrip } from "@/components/cold-calling/MetricsStrip";
import { TestimonialsCarousel } from "@/components/cold-calling/TestimonialsCarousel";
import { PluggingAgents } from "@/components/cold-calling/PluggingAgents";
import { FinalCTA } from "@/components/cold-calling/FinalCTA";
import { FAQSection } from "@/components/cold-calling/FAQSection";
import { Footer } from "@/components/cold-calling/Footer";
import { Header } from "@/components/cold-calling/Header";

export default function ColdCallingAgent() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Header />
      <HeroSection />
      <TrustedBy />
      <HowItWorks />
      <EnterprisePower />
      <CTABanner />
      <WhyLeaders />
      <WhyWorkWithUs />
      <MetricsStrip />
      <TestimonialsCarousel />
      <PluggingAgents />
      <FinalCTA />
      <FAQSection />
      <Footer />
    </div>
  );
}
