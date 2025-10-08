import { useState } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTAModal } from "./CTAModal";

export function FinalCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-32 bg-gradient-to-br from-[#39FF14]/5 via-black to-[#39FF14]/5 border-y border-[#39FF14]/20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#39FF14]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 mb-8">
          <TrendingUp className="w-6 h-6 text-[#39FF14]" />
          <span className="text-[#39FF14] font-semibold uppercase tracking-wider">
            Ready to Scale?
          </span>
        </div>

        <h2 className="text-5xl md:text-7xl font-bold font-heading text-white mb-8 leading-tight">
          Close Deals <span className="text-[#39FF14]">3x Faster</span>
          <br />
          Without Hiring a Single Rep.
        </h2>

        <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Stop losing deals to competitors who automate faster. Deploy your AI-powered cold calling agent and start filling your pipeline today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#39FF14] hover:bg-[#39FF14]/90 text-black font-semibold px-10 py-7 rounded-lg text-xl transition-all hover:shadow-[0_0_40px_rgba(57,255,20,0.6)] hover:scale-105"
          >
            Get Free Automation Strategy Session
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
          <Button
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-black px-10 py-7 rounded-lg text-xl transition-all"
          >
            Explore Ready-Made AI Agents
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#39FF14] rounded-full"></div>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#39FF14] rounded-full"></div>
            <span>Live in 24-48 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#39FF14] rounded-full"></div>
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>

      <CTAModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
