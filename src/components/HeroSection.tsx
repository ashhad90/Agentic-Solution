import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Zap, Users, TrendingUp } from "lucide-react";
import { HeroAutoSlider } from "./HeroAutoSlider";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Top Tag */}
          <div className="inline-flex items-center px-4 py-2 rounded-full border-2 border-green-500 mb-8">
            <span className="text-green-500 text-sm font-semibold uppercase tracking-wider">
              THE AI. AUTOMATION
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl lg:text-7xl xl:text-8xl font-bold font-heading mb-8 leading-tight">
            <span className="block text-white">Deploy AI Agents in</span>
            <span className="block bg-gradient-to-r from-green-600 via-green-500 to-green-400 bg-clip-text text-transparent">24 Hours</span>
            <span className="block text-white">or Get Custom Business Automation</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-400 leading-relaxed mb-10 max-w-2xl">
            Ready-to-use AI agents live in 24 hours. Or let us build custom automation that runs itself. You choose the speed, we deliver the results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
              Get Free Automation Strategy Session
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-lg text-lg transition-colors">
              Explore 500+ Ready-Made AI Agents
            </Button>
          </div>

          {/* Enhanced Trust Indicators */}
          <div className="grid grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="text-3xl font-bold gradient-text font-heading mb-2">We Build Your AI</div>
              <div className="text-gray-light text-xs uppercase tracking-wider">Custom automation for YOUR specific processes</div>
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-neon to-transparent mt-2 opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-center group">
              <div className="text-3xl font-bold gradient-text font-heading mb-2">Live in Days</div>
              <div className="text-gray-light text-xs uppercase tracking-wider">Most automations running within 2 weeks</div>
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-neon to-transparent mt-2 opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-center group">
              <div className="text-3xl font-bold gradient-text font-heading mb-2">Monthly Retainer</div>
              <div className="text-gray-light text-xs uppercase tracking-wider">Predictable costs. Continuous improvement.</div>
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-neon to-transparent mt-2 opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-center group">
              <div className="text-3xl font-bold gradient-text font-heading mb-2">Dedicated Team</div>
              <div className="text-gray-light text-xs uppercase tracking-wider">Not freelancers. Your permanent automation team.</div>
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-neon to-transparent mt-2 opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>

        {/* Right Side - Enhanced Auto Slider */}
        <div className="relative lg:block hidden">
          <div className="relative w-full h-[800px]">
            <HeroAutoSlider />
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 group">
        <div className="flex flex-col items-center space-y-4 animate-float">
          <span className="text-xs text-gray-light uppercase tracking-widest font-heading opacity-70 group-hover:opacity-100 transition-opacity">
            Discover More
          </span>
          <div className="relative">
            <div className="w-8 h-12 border-2 border-neon/40 rounded-full flex justify-center glass-effect group-hover:border-neon/80 transition-colors">
              <div className="w-1.5 h-4 bg-neon rounded-full mt-3 animate-pulse glow-neon" />
            </div>
            <div className="absolute -inset-2 rounded-full bg-neon/5 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </section>
  );
}