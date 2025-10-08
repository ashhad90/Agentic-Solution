import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTAModal } from "./CTAModal";

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#39FF14]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#39FF14] bg-[#39FF14]/10 mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#39FF14]" />
          <span className="text-[#39FF14] text-sm font-semibold uppercase tracking-wider">
            AI-Powered Sales Automation
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading mb-8 leading-tight animate-fade-in delay-200">
          <span className="block text-white">Close More Deals</span>
          <span className="block text-[#39FF14] my-4">Without Cold Callers</span>
          <span className="block text-white">on Payroll</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-12 max-w-3xl mx-auto animate-fade-in delay-400">
          Our Cold Calling Agent dials, pitches, and follows up with precision—automating outreach that normally takes whole teams. Scale your sales without scaling headcount.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in delay-600">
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

        {/* Animated Waveform Visualization */}
        <div className="flex justify-center gap-2 opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="w-2 bg-[#39FF14] rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 60 + 20}px`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>

      <CTAModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
