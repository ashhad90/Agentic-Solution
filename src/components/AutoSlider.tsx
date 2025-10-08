import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Zap, Users, TrendingUp, Mail, Database, Mic, FileText, Brain } from "lucide-react";

export function AutoSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const cards = [
    {
      title: "CRM Automation",
      subtitle: "Lead Processing",
      description: "Automate lead scoring and follow-ups",
      icon: Users,
      color: "bg-blue-500",
      gradient: "from-blue-500 to-purple-600",
      stats: { value: "98%", label: "Efficiency" }
    },
    {
      title: "Sales Bot",
      subtitle: "24/7 Support",
      description: "Intelligent customer service automation",
      icon: Bot,
      color: "bg-purple-500",
      gradient: "from-purple-500 to-pink-600",
      stats: { value: "24/7", label: "Uptime" }
    },
    {
      title: "Analytics AI",
      subtitle: "Smart Insights",
      description: "Transform data into actionable insights",
      icon: TrendingUp,
      color: "bg-green-500",
      gradient: "from-green-500 to-emerald-600",
      stats: { value: "85%", label: "Accuracy" }
    },
    {
      title: "Workflow Engine",
      subtitle: "Process Automation",
      description: "Streamline complex business processes",
      icon: Zap,
      color: "bg-orange-500",
      gradient: "from-orange-500 to-red-600",
      stats: { value: "60%", label: "Time Saved" }
    },
    {
      title: "Email Assistant",
      subtitle: "Smart Responses",
      description: "AI-powered email management",
      icon: Mail,
      color: "bg-pink-500",
      gradient: "from-pink-500 to-rose-600",
      stats: { value: "92%", label: "Open Rate" }
    },
    {
      title: "Data Mining",
      subtitle: "Pattern Recognition",
      description: "Discover hidden patterns in data",
      icon: Database,
      color: "bg-cyan-500",
      gradient: "from-cyan-500 to-blue-600",
      stats: { value: "95%", label: "Precision" }
    },
    {
      title: "Voice AI",
      subtitle: "Speech Processing",
      description: "Advanced voice recognition system",
      icon: Mic,
      color: "bg-indigo-500",
      gradient: "from-indigo-500 to-purple-600",
      stats: { value: "99%", label: "Recognition" }
    },
    {
      title: "Document AI",
      subtitle: "Auto Processing",
      description: "Intelligent document analysis",
      icon: FileText,
      color: "bg-red-500",
      gradient: "from-red-500 to-orange-600",
      stats: { value: "90%", label: "Processing" }
    },
    {
      title: "Neural Network",
      subtitle: "Deep Learning",
      description: "Advanced machine learning models",
      icon: Brain,
      color: "bg-teal-500",
      gradient: "from-teal-500 to-cyan-600",
      stats: { value: "97%", label: "Learning" }
    }
  ];

  const cardsPerSlide = 1;
  const totalSlides = Math.ceil(cards.length / cardsPerSlide);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(timer);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentCards = () => {
    const startIndex = currentSlide * cardsPerSlide;
    return cards.slice(startIndex, startIndex + cardsPerSlide);
  };

  return (
    <section className="relative py-32 bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-gray-dark/60 to-black/90" />
        
        {/* Animated Orbs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-neon/10 rounded-full blur-3xl animate-pulse opacity-60" />
        <div className="absolute top-1/2 right-20 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl animate-pulse opacity-50" 
             style={{animationDelay: '2s'}} />
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-cyan-400/8 rounded-full blur-3xl animate-pulse opacity-40" 
             style={{animationDelay: '4s'}} />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full bg-grid-white/[0.02] bg-[size:60px_60px]" />
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-neon/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 bg-neon/10 border border-neon/30 rounded-full text-neon text-sm font-semibold mb-8 backdrop-blur-sm">
            <Bot className="w-4 h-4 mr-2" />
            AI-Powered Solutions
          </div>
          
          <h2 className="text-6xl md:text-7xl font-bold mb-8 text-white font-heading">
            AI Solutions <br />
            <span className="bg-gradient-to-r from-neon via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Catalog
            </span>
          </h2>
          
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto font-poppins leading-relaxed">
            Explore our comprehensive suite of AI automation tools designed to transform your business operations
          </p>
        </div>

        {/* Enhanced Cards Container */}
        <div className="relative">
          <div className="overflow-hidden">
            <div className="flex justify-center transition-all duration-1000 ease-out">
              {getCurrentCards().map((card, index) => {
                const CardIcon = card.icon;
                return (
                  <div 
                    key={`${currentSlide}-${index}`}
                    className="relative max-w-2xl w-full group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Main Card */}
                    <div className="relative p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 hover:border-neon/50 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-neon/20 overflow-hidden">
                      
                      {/* Card Background Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-neon/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      
                      {/* Floating Elements */}
                      <div className="absolute top-8 right-8 w-24 h-24 bg-gradient-to-br from-neon/20 to-purple-500/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Content */}
                      <div className="relative z-10">
                        {/* Header Section */}
                        <div className="flex items-start justify-between mb-8">
                          <div className="flex items-center space-x-6">
                            <div className={`w-20 h-20 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                              <CardIcon className="w-10 h-10 text-white drop-shadow-lg" />
                            </div>
                            <div>
                              <h3 className="text-3xl font-bold text-white group-hover:text-neon transition-colors duration-500 font-heading mb-2">
                                {card.title}
                              </h3>
                              <p className="text-neon text-lg font-semibold opacity-80">
                                {card.subtitle}
                              </p>
                            </div>
                          </div>
                          
                          {/* Stats Badge */}
                          <div className="text-right">
                            <div className="text-4xl font-bold text-neon font-heading mb-1">{card.stats.value}</div>
                            <div className="text-sm text-gray-300 font-poppins">{card.stats.label}</div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-xl text-gray-300 mb-10 leading-relaxed group-hover:text-white transition-colors duration-500 font-poppins">
                          {card.description}
                        </p>

                        {/* Progress Indicator */}
                        <div className="mb-8">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm text-gray-400 font-poppins">Performance</span>
                            <span className="text-sm text-neon font-semibold">{card.stats.value}</span>
                          </div>
                          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${card.gradient} rounded-full transition-all duration-1000 group-hover:animate-shimmer relative overflow-hidden`}
                              style={{width: `${Math.random() * 30 + 70}%`}}
                            >
                              <div className="absolute inset-0 bg-white/20 animate-pulse" />
                            </div>
                          </div>
                        </div>

                        {/* Enhanced CTA Section */}
                        <div className="flex items-center justify-between">
                          <Button 
                            variant="neon" 
                            size="lg" 
                            className="px-8 py-4 text-lg font-semibold group/btn hover:shadow-lg hover:shadow-neon/30"
                          >
                            Deploy Now
                            <ArrowRight className="ml-3 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                          
                          <div className="flex items-center space-x-2 text-gray-400">
                            <Zap className="w-4 h-4" />
                            <span className="text-sm font-poppins">Instant Setup</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Decorative Elements */}
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Enhanced Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-16 h-16 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center hover:border-neon/50 hover:bg-neon/10 transition-all duration-300 group z-10"
          >
            <ArrowRight className="w-7 h-7 text-white rotate-180 group-hover:text-neon group-hover:translate-x-[-3px] transition-all duration-300" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-16 h-16 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center hover:border-neon/50 hover:bg-neon/10 transition-all duration-300 group z-10"
          >
            <ArrowRight className="w-7 h-7 text-white group-hover:text-neon group-hover:translate-x-1 transition-all duration-300" />
          </button>
        </div>

        {/* Enhanced Indicators */}
        <div className="flex justify-center items-center space-x-6 mt-16">
          {/* Slide Dots */}
          <div className="flex space-x-3">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`relative transition-all duration-300 ${
                  index === currentSlide 
                    ? 'w-8 h-3 bg-neon rounded-full shadow-lg shadow-neon/50' 
                    : 'w-3 h-3 bg-white/30 rounded-full hover:bg-white/50'
                }`}
              >
                {index === currentSlide && (
                  <div className="absolute inset-0 bg-white/30 rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </div>
          
          {/* Progress Counter */}
          <div className="text-gray-400 font-poppins text-sm">
            {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </div>

        {/* Enhanced Progress Bar */}
        <div className="max-w-lg mx-auto mt-8">
          <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full bg-gradient-to-r from-neon via-cyan-400 to-purple-400 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
              style={{ 
                width: `${((currentSlide + 1) / totalSlides) * 100}%`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}