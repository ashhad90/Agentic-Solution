import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MessageSquare } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="bg-black text-white py-24 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-neon/10 rounded-full blur-3xl -top-48 -left-48 animate-float"></div>
        <div className="absolute w-64 h-64 bg-neon/5 rounded-full blur-2xl top-1/2 right-0 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute w-48 h-48 bg-neon/10 rounded-full blur-2xl bottom-0 left-1/3 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-hero font-heading mb-8">
            Stop Losing Money to{" "}
            <span className="gradient-text">Manual Work</span>
          </h2>
          
          <p className="text-2xl text-gray-light max-w-4xl mx-auto mb-4 leading-relaxed">
            Every day you delay automation costs you thousands in lost productivity.
          </p>
          
          <p className="text-xl text-neon font-semibold mb-12">
            Let's fix this in the next 24 hours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* Strategy Session Card */}
          <div className="bg-gray-dark p-8 rounded-2xl border border-gray-medium hover:border-neon transition-all duration-300 hover-lift animate-fade-in">
            <div className="mb-6">
              <Calendar className="w-12 h-12 text-neon mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-3">
                Free Strategy Session
              </h3>
              <p className="text-gray-light leading-relaxed">
                30-minute call to analyze your processes and create your custom automation roadmap.
              </p>
            </div>
            
            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">Process audit & ROI calculation</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">Custom automation roadmap</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">Timeline & pricing breakdown</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">No obligation consultation</span>
              </div>
            </div>

            <Button variant="neon" size="xl" className="w-full group">
              Book Free Strategy Call
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Quick Start Card */}
          <div className="bg-gray-dark p-8 rounded-2xl border border-gray-medium hover:border-neon transition-all duration-300 hover-lift animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="mb-6">
              <MessageSquare className="w-12 h-12 text-neon mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-3">
                Quick Start Package
              </h3>
              <p className="text-gray-light leading-relaxed">
                Deploy a pre-built AI agent today. Start saving money immediately.
              </p>
            </div>
            
            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">Choose from 500+ ready agents</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">Deploy within 24 hours</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">Fixed monthly pricing</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-neon rounded-full"></div>
                <span className="text-gray-light">30-day money-back guarantee</span>
              </div>
            </div>

            <Button variant="neon-outline" size="xl" className="w-full group">
              Browse AI Agents
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16 animate-fade-in">
          {[
            { number: "47+", label: "Businesses Automated" },
            { number: "$3,200", label: "Avg Monthly Savings" },
            { number: "3 Weeks", label: "Time to ROI" },
            { number: "24 Hours", label: "Deployment Time" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-neon mb-2 font-heading">
                {stat.number}
              </div>
              <div className="text-gray-light">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Final message */}
        <div className="animate-fade-in">
          <p className="text-gray-light text-lg mb-2">
            Join the businesses already saving thousands with automation
          </p>
          <p className="text-neon font-semibold text-xl">
            Your competitors are already using AI. Don't get left behind.
          </p>
        </div>
      </div>
      
      {/* Scroll to top indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-neon rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}