import { useEffect, useRef, useState } from "react";
import { 
  MessageSquare, 
  Settings, 
  Rocket, 
  BarChart3, 
  CheckCircle, 
  ArrowRight 
} from "lucide-react";

interface TimelineStep {
  number: number;
  title: string;
  description: string;
  icon: any;
  duration: string;
  details: string[];
}

const timelineSteps: TimelineStep[] = [
  {
    number: 1,
    title: "Strategy Call",
    description: "We map your biggest time-wasters and cost-centers",
    icon: MessageSquare,
    duration: "Day 1",
    details: [
      "Map biggest time-wasters",
      "Identify cost-centers",
      "ROI calculation",
      "Custom roadmap"
    ]
  },
  {
    number: 2,
    title: "Build Week",
    description: "Our team builds and tests your automation",
    icon: Settings,
    duration: "Days 2-7",
    details: [
      "AI agent development",
      "System integrations",
      "Comprehensive testing",
      "Quality assurance"
    ]
  },
  {
    number: 3,
    title: "Go-Live",
    description: "Your new AI team member starts work",
    icon: Rocket,
    duration: "Day 8",
    details: [
      "Production deployment",
      "Team training",
      "Live monitoring",
      "Immediate support"
    ]
  },
  {
    number: 4,
    title: "Optimize",
    description: "We fine-tune for max savings every month",
    icon: BarChart3,
    duration: "Ongoing",
    details: [
      "Performance monitoring",
      "Monthly optimization",
      "Continuous improvement",
      "Feature additions"
    ]
  }
];

export function ProcessTimeline() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const [activeStep, setActiveStep] = useState(-1);
  const [progressWidth, setProgressWidth] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stepIndex = parseInt(entry.target.getAttribute('data-step') || '0');
            setVisibleSteps(prev => [...new Set([...prev, stepIndex])]);
            setActiveStep(stepIndex);
            
            const progress = ((stepIndex + 1) / timelineSteps.length) * 100;
            setProgressWidth(progress);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (timelineRef.current) {
      const steps = timelineRef.current.querySelectorAll('[data-step]');
      steps.forEach(step => observer.observe(step));
    }

    return () => observer.disconnect();
  }, []);

  // Auto-animation: Show steps one by one
  useEffect(() => {
    const timer = setTimeout(() => {
      timelineSteps.forEach((_, index) => {
        setTimeout(() => {
          setVisibleSteps(prev => [...new Set([...prev, index])]);
          setActiveStep(index);
          setProgressWidth(((index + 1) / timelineSteps.length) * 100);
        }, index * 1500); // Slower animation for better visibility
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Orbital positions for each step
  const getOrbitalPosition = (index: number, total: number) => {
    const angle = (index * 360) / total - 90; // Start from top
    const radius = 280; // Distance from center
    const centerX = 50; // Center percentage
    const centerY = 50; // Center percentage
    
    const x = centerX + (radius * Math.cos(angle * Math.PI / 180)) / 8;
    const y = centerY + (radius * Math.sin(angle * Math.PI / 180)) / 8;
    
    return { x: `${x}%`, y: `${y}%`, angle };
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-24 overflow-hidden">
      {/* Cosmic Background */}
      <div className="absolute inset-0">
        {/* Animated starfield */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-neon rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
        
        {/* Rotating cosmic ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[800px] h-[800px] border border-neon/20 rounded-full animate-mesh-rotate" style={{animationDuration: '60s'}} />
          <div className="absolute w-[600px] h-[600px] border border-neon/10 rounded-full animate-mesh-rotate" style={{animationDuration: '80s', animationDirection: 'reverse'}} />
          <div className="absolute w-[400px] h-[400px] border border-neon/30 rounded-full animate-mesh-rotate" style={{animationDuration: '40s'}} />
        </div>
        
        {/* Nebula effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neon/10 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center px-8 py-4 rounded-full bg-black/50 backdrop-blur-xl border border-neon/50 mb-8 hover-lift">
            <div className="w-3 h-3 bg-neon rounded-full animate-pulse mr-4" />
            <span className="text-neon text-sm font-bold uppercase tracking-[0.3em] font-inter">
              Transformation Constellation
            </span>
            <div className="w-3 h-3 bg-neon rounded-full animate-pulse ml-4" />
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-white">HOW WE GET YOU THERE</span>
            <span className="block gradient-text glow-neon">(The Process)</span>
          </h1>
          
          <div className="relative inline-block mb-8">
            <div className="text-6xl font-bold text-neon glow-neon animate-pulse-glow">
              14 Day Orbit
            </div>
            <div className="absolute -inset-2 bg-neon/20 rounded-full blur-xl opacity-50" />
          </div>
          
          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
            No guesswork. Just a proven path to your automation going live.
          </p>
        </div>

        {/* Orbital Timeline */}
        <div ref={timelineRef} className="relative">
          <div className="relative w-full h-[800px] mx-auto">
            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-neon to-neon/70 glow-neon flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-black/90 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-neon text-2xl font-bold">{Math.round(progressWidth)}%</div>
                      <div className="text-xs text-white/60 uppercase tracking-wider">Complete</div>
                    </div>
                  </div>
                </div>
                {/* Central pulse rings */}
                <div className="absolute inset-0 rounded-full border-2 border-neon/30 animate-ping" />
                <div className="absolute inset-0 rounded-full border border-neon/20 animate-ping" style={{animationDelay: '1s'}} />
              </div>
            </div>

            {/* Orbital Steps */}
            {timelineSteps.map((step, index) => {
              const position = getOrbitalPosition(index, timelineSteps.length);
              const isVisible = visibleSteps.includes(index);
              const isActive = index <= activeStep;
              const isHovered = hoveredStep === index;
              
              return (
                <div key={step.number} data-step={index}>
                  {/* Orbital Path Line */}
                  {isVisible && (
                    <div 
                      className="absolute top-1/2 left-1/2 origin-center border-t border-neon/40 animate-fade-in"
                      style={{
                        width: '280px',
                        transform: `translate(-50%, -50%) rotate(${position.angle}deg)`,
                        transformOrigin: 'left center',
                        animationDelay: `${index * 0.3}s`
                      }}
                    />
                  )}
                  
                  {/* Step Node */}
                  <div
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ${
                      isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                    style={{
                      left: position.x,
                      top: position.y,
                      animationDelay: `${index * 0.4}s`,
                      zIndex: isHovered ? 30 : 10
                    }}
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                  >
                    {/* Connection beam to center */}
                    {isActive && (
                      <div 
                        className="absolute top-1/2 left-1/2 w-1 bg-gradient-to-r from-neon to-transparent animate-pulse z-0"
                        style={{
                          height: '280px',
                          transform: `translate(-50%, -50%) rotate(${position.angle + 180}deg)`,
                          transformOrigin: 'top center'
                        }}
                      />
                    )}
                    
                    {/* Step Icon */}
                    <div className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive 
                        ? 'bg-neon text-black glow-neon scale-110' 
                        : 'bg-gray-800 text-white/60 border-2 border-white/20'
                    } ${isHovered ? 'scale-125' : ''}`}>
                      <step.icon className="w-10 h-10" />
                      {isActive && (
                        <div className="absolute inset-0 bg-neon rounded-full animate-ping opacity-30" />
                      )}
                    </div>
                    
                    {/* Step Number */}
                    <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      isActive ? 'bg-neon text-black' : 'bg-gray-800 text-white/60'
                    }`}>
                      {step.number}
                    </div>
                    
                    {/* Floating Card */}
                    <div className={`absolute transition-all duration-500 ${
                      isHovered 
                        ? 'opacity-100 scale-100 pointer-events-auto' 
                        : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                    style={{
                      left: index % 2 === 0 ? '120px' : '-420px',
                      top: '-150px',
                      width: '350px'
                    }}>
                      <div className="relative">
                        <div className="absolute -inset-2 bg-neon/30 rounded-2xl blur opacity-50" />
                        <div className="relative bg-black/95 backdrop-blur-xl border border-neon/40 rounded-2xl p-6">
                          {/* Card header */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="text-neon font-bold text-lg">{step.duration}</div>
                            <div className="text-xs text-white/60 uppercase tracking-wider">Phase {step.number}</div>
                          </div>
                          
                          <h3 className="text-xl font-bold text-white mb-3 font-heading">
                            {step.title}
                          </h3>
                          
                          <p className="text-sm text-white/80 mb-4 leading-relaxed">
                            {step.description}
                          </p>
                          
                          <div className="space-y-2">
                            {step.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-neon mt-0.5 flex-shrink-0" />
                                <span className="text-xs text-white/70">{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission Control CTA */}
        <div className="text-center mt-20 animate-fade-in">
          <div className="relative max-w-5xl mx-auto">
            {/* Orbital rings around CTA */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-64 border border-neon/20 rounded-full animate-mesh-rotate" style={{animationDuration: '30s'}} />
            </div>
            
            <div className="relative bg-black/70 backdrop-blur-xl border border-neon/40 p-12 rounded-3xl">
              <div className="mb-8">
                <div className="inline-flex items-center px-6 py-2 rounded-full bg-neon/20 border border-neon/40 mb-4">
                  <span className="text-neon text-sm font-bold uppercase tracking-wider">Mission Control</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 font-heading">
                  Ready to Launch Your Digital Transformation?
                </h3>
                <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                  Join the constellation of successful businesses orbiting around 
                  <span className="text-neon font-semibold"> automated excellence</span>.
                </p>
              </div>
              
              {/* Mission Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {[
                  { value: "500+", label: "Successful Launches", icon: "🚀" },
                  { value: "14", label: "Day Mission Duration", icon: "⚡" },
                  { value: "∞", label: "Orbital Efficiency", icon: "🌟" }
                ].map((stat, index) => (
                  <div key={index} className="relative group">
                    <div className="absolute -inset-1 bg-neon/20 rounded-xl blur opacity-25 group-hover:opacity-50 transition-opacity" />
                    <div className="relative bg-black/50 backdrop-blur-xl border border-neon/20 p-6 rounded-xl text-center hover-lift">
                      <div className="text-4xl mb-3 animate-float" style={{animationDelay: `${index * 0.5}s`}}>
                        {stat.icon}
                      </div>
                      <div className="text-3xl font-bold text-neon mb-2 animate-pulse-glow">
                        {stat.value}
                      </div>
                      <div className="text-white/60 text-sm uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Launch Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button className="group relative px-12 py-4 bg-neon text-black font-bold text-lg rounded-xl hover-lift glow-neon transition-all duration-300 hover:scale-105 font-inter overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <span className="relative">🚀 Launch Mission</span>
                </button>
                <button className="px-12 py-4 bg-black/70 border border-neon/40 text-white font-bold text-lg rounded-xl hover-lift hover:border-neon/60 hover:text-neon transition-all duration-300 font-inter">
                  📡 Mission Briefing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}