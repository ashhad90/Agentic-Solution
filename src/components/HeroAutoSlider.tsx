import { useState, useEffect } from "react";
import blogAutomation from "@/assets/blog-automation.jpg";
import emailAutomation from "@/assets/email-automation.jpg";
import upsellAutomation from "@/assets/upsell-automation.jpg";
import cartAutomation from "@/assets/cart-automation.jpg";
import pdfAutomation from "@/assets/pdf-automation.jpg";

const solutions = [
  {
    title: "Blog Content Automation Agent",
    subtitle: "Automated Content Creation",
    description: "AI-powered blog content generation that researches topics, writes articles, and publishes directly to your blog with keyword optimization.",
    image: blogAutomation,
    gradient: "from-green-400 via-emerald-400 to-teal-500",
    stats: { speed: "10x", articles: "100+" }
  },
  {
    title: "Manual Cold Email Automation Agent", 
    subtitle: "Personalized Email Outreach",
    description: "Intelligent email automation that personalizes sequences, validates contacts, and tracks engagement for maximum conversion.",
    image: emailAutomation,
    gradient: "from-blue-400 via-cyan-400 to-sky-500",
    stats: { openRate: "45%", leads: "500+" }
  },
  {
    title: "Instant Upsell Automation Agent",
    subtitle: "Smart Revenue Optimization", 
    description: "AI-driven upsell recommendations that analyze customer behavior and automatically suggest relevant products at checkout.",
    image: upsellAutomation,
    gradient: "from-purple-400 via-violet-400 to-indigo-500",
    stats: { revenue: "+35%", conversion: "28%" }
  },
  {
    title: "Abandon Cart Upsell Automation Agent",
    subtitle: "Recovery & Retention",
    description: "Intelligent cart abandonment recovery that sends personalized offers and follow-ups to convert lost sales.",
    image: cartAutomation,
    gradient: "from-orange-400 via-red-400 to-pink-500",
    stats: { recovery: "28%", saves: "1k+" }
  },
  {
    title: "PDF Summarizer Agent",
    subtitle: "Document Intelligence",
    description: "Advanced AI that extracts, analyzes, and summarizes PDF documents, creating structured insights automatically.",
    image: pdfAutomation,
    gradient: "from-emerald-400 via-green-400 to-lime-500",
    stats: { timeSaved: "90%", docs: "10k+" }
  }
];

export function HeroAutoSlider() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % solutions.length);
      setProgress(0);
    }, 5000);

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        {/* Dynamic Orbs */}
        <div className="absolute top-10 right-20 w-[400px] h-[400px] bg-gradient-to-br from-neon/15 to-purple-500/15 rounded-full blur-3xl animate-float opacity-80" />
        <div className="absolute bottom-10 right-32 w-80 h-80 bg-gradient-to-br from-blue-400/15 to-cyan-400/15 rounded-full blur-2xl animate-float opacity-60" style={{animationDelay: '2s'}} />
        <div className="absolute top-1/2 right-10 w-64 h-64 bg-gradient-to-br from-violet-400/10 to-pink-400/10 rounded-full blur-xl animate-float opacity-40" style={{animationDelay: '4s'}} />
        
        {/* Geometric Shapes */}
        <div className="absolute top-20 right-1/4 w-32 h-32 border border-neon/20 rotate-45 animate-spin" style={{animationDuration: '20s'}} />
        <div className="absolute bottom-1/4 right-20 w-24 h-24 border-2 border-purple-400/20 rounded-full animate-pulse" />
      </div>

      {/* Main Solution Card */}
      <div className="absolute top-1/4 right-12 w-96">
        {solutions.map((solution, index) => {
          const isActive = index === currentIndex;
          
          return (
            <div
              key={index}
              className={`absolute w-full transition-all duration-1000 ${
                isActive ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
              }`}
            >
              <div className={`relative rounded-3xl overflow-hidden glass-effect group hover-lift`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                
                {/* Workflow Image */}
                <div className="relative z-10 p-6">
                  <div className="w-full h-64 rounded-2xl overflow-hidden mb-6 bg-black/40 backdrop-blur-sm">
                    <img 
                      src={solution.image} 
                      alt={solution.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-heading mb-1 text-white">{solution.title}</h3>
                      <p className="text-neon text-sm uppercase tracking-wider">{solution.subtitle}</p>
                    </div>
                    <div className="text-xs text-white/60 font-mono">#{String(index + 1).padStart(2, '0')}</div>
                  </div>

                  {/* Description */}
                  <p className="text-white/80 mb-6 leading-relaxed text-sm">{solution.description}</p>

                  {/* Stats */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="space-y-1">
                      <div className="text-2xl font-bold gradient-text">{Object.values(solution.stats)[0]}</div>
                      <div className="text-xs text-white/60 uppercase tracking-wider">{Object.keys(solution.stats)[0]}</div>
                    </div>
                    <div className="space-y-1 text-right">
                      <div className="text-2xl font-bold gradient-text">{Object.values(solution.stats)[1]}</div>
                      <div className="text-xs text-white/60 uppercase tracking-wider">{Object.keys(solution.stats)[1]}</div>
                    </div>
                  </div>

                  {/* Progress & Navigation */}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {solutions.map((_, i) => (
                        <div key={i} className="relative">
                          <div
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              i === currentIndex ? 'bg-neon scale-125' : 'bg-white/30'
                            }`}
                          />
                          {i === currentIndex && (
                            <div className="absolute inset-0 bg-neon rounded-full animate-ping opacity-75" />
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="text-xs font-mono text-white/60 uppercase tracking-widest">
                      AI • INNOVATION
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-neon to-purple-400 transition-all duration-100 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Enhanced Floating Elements */}
      <div className="absolute top-32 right-32 w-4 h-4 bg-neon/60 rounded-full animate-pulse glow-neon" />
      <div className="absolute bottom-40 right-24 w-3 h-3 bg-purple-400/60 rounded-full animate-float" />
      <div className="absolute top-1/2 right-8 w-5 h-5 bg-blue-400/60 rounded-full animate-pulse" style={{animationDelay: '1s'}} />
      <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-cyan-400/60 rounded-full animate-bounce" style={{animationDelay: '2s'}} />

      {/* Dynamic Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
        <defs>
          <linearGradient id="dynamicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--neon) / 0.6)" />
            <stop offset="50%" stopColor="rgba(147, 51, 234, 0.4)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0.3)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <path
          d="M 50% 20% Q 70% 40% 80% 60% Q 85% 75% 90% 85%"
          stroke="url(#dynamicGradient)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
          className="animate-pulse"
          style={{animationDuration: '4s'}}
        />
        
        <path
          d="M 60% 15% L 75% 30% L 85% 45%"
          stroke="hsl(var(--neon) / 0.4)"
          strokeWidth="1"
          fill="none"
          className="animate-pulse"
          style={{animationDelay: '1s', animationDuration: '3s'}}
        />
      </svg>
    </div>
  );
}