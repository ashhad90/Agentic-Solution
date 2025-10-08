import { useState } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTAModal } from "./CTAModal";

export function CTABanner() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-24 bg-gradient-to-r from-[#39FF14]/10 via-transparent to-[#39FF14]/10 border-y border-[#39FF14]/20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 mb-6">
          <Zap className="w-6 h-6 text-[#39FF14]" />
          <span className="text-[#39FF14] font-semibold uppercase tracking-wider">
            The Numbers Don't Lie
          </span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-6">
          While Your Reps Make <span className="text-[#39FF14]">20 Calls</span>,<br />
          Our Agent Makes <span className="text-[#39FF14]">200</span>
        </h2>
        
        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
          Every hour you wait, competitors are filling their pipeline. Automate your cold calls today and outpace them before they notice.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#39FF14] hover:bg-[#39FF14]/90 text-black font-semibold px-8 py-6 rounded-lg text-lg transition-all hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] hover:scale-105"
          >
            Get Free Automation Strategy Session
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-6 rounded-lg text-lg transition-all"
          >
            Explore Ready-Made AI Agents
          </Button>
        </div>
      </div>

      <CTAModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
