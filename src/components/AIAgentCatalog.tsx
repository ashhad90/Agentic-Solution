import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  DollarSign, 
  Zap,
  ArrowRight 
} from "lucide-react";

interface AIAgent {
  name: string;
  category: string;
  description: string;
  price: string;
  deployTime: string;
  features: string[];
  popular?: boolean;
}

const aiAgents: AIAgent[] = [
  {
    name: "Email Response AI",
    category: "Customer Service",
    description: "Automatically respond to customer inquiries with personalized, accurate responses",
    price: "$299/mo",
    deployTime: "4 hours",
    features: ["24/7 response", "Multi-language", "CRM integration", "Sentiment analysis"],
    popular: true
  },
  {
    name: "Invoice Processing Bot",
    category: "Finance",
    description: "Extract data from invoices and automatically process payments",
    price: "$199/mo",
    deployTime: "2 hours",
    features: ["OCR scanning", "Approval workflow", "Accounting sync", "Error detection"]
  },
  {
    name: "Social Media Manager",
    category: "Marketing",
    description: "Create, schedule and optimize social media content across platforms",
    price: "$399/mo",
    deployTime: "6 hours",
    features: ["Content generation", "Auto-scheduling", "Analytics", "Brand voice matching"]
  },
  {
    name: "Lead Qualifier Pro",
    category: "Sales",
    description: "Score and qualify inbound leads automatically based on your criteria",
    price: "$249/mo",
    deployTime: "3 hours",
    features: ["Lead scoring", "CRM updates", "Email sequences", "Slack notifications"],
    popular: true
  },
  {
    name: "Data Entry Specialist",
    category: "Operations",
    description: "Process forms, documents and spreadsheets with 99.9% accuracy",
    price: "$149/mo",
    deployTime: "1 hour",
    features: ["Form processing", "Data validation", "Cloud sync", "Batch processing"]
  },
  {
    name: "Appointment Scheduler",
    category: "Operations",
    description: "Handle appointment booking, rescheduling and reminders automatically",
    price: "$179/mo",
    deployTime: "2 hours",
    features: ["Calendar sync", "Auto-reminders", "Timezone handling", "Conflict resolution"]
  }
];

export function AIAgentCatalog() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const itemsPerPage = 1;
  const maxSlides = Math.ceil(aiAgents.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  const currentAgents = aiAgents.slice(
    currentSlide * itemsPerPage,
    (currentSlide + 1) * itemsPerPage
  );

  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Dynamic Mesh Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(34,197,94,0.1),transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(59,130,246,0.08),transparent_70%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-[0.02]"></div>
        
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-neon/20 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/15 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-pulse"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Hero Header */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-neon/10 to-primary/10 border border-neon/30 backdrop-blur-md mb-12 hover:scale-105 transition-transform duration-300">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-neon rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-neon rounded-full animate-pulse delay-100"></div>
              <div className="w-2 h-2 bg-neon rounded-full animate-pulse delay-200"></div>
            </div>
            <span className="text-neon font-semibold tracking-wide">500+ Enterprise-Ready Agents</span>
          </div>
          
          <h2 className="text-7xl lg:text-8xl font-bold mb-8 font-heading leading-none">
            <span className="block text-white mb-4 animate-fade-in">Deploy</span>
            <span className="block bg-gradient-to-r from-neon via-primary to-accent bg-clip-text text-transparent animate-fade-in delay-200">
              AI Agents
            </span>
            <span className="block text-white/70 text-4xl lg:text-5xl mt-6 animate-fade-in delay-400">
              in <span className="text-neon font-black">24 Hours.</span> Start Saving by Tomorrow.
            </span>
          </h2>
          
          <p className="text-2xl text-gray-300 max-w-5xl mx-auto mb-16 leading-relaxed animate-fade-in delay-600">
            Browse our catalog of 500+ pre-built agents, each with documented ROI from thousands of deployments. 
            <br className="hidden md:block" />
            <span className="text-neon font-semibold">Deploy risk-free with our 30-day money-back guarantee and see the savings yourself.</span>
          </p>
        </div>

        {/* Interactive Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-24">
          {[
            { icon: Clock, number: "24", unit: "Hours", label: "Deploy Time", color: "neon" },
            { icon: Zap, number: "99.9%", unit: "%", label: "Uptime SLA", color: "primary" },
            { icon: DollarSign, number: "$3.2K", unit: "+", label: "Monthly Savings", color: "accent" },
            { icon: ArrowRight, number: "500", unit: "+", label: "Ready Agents", color: "neon" }
          ].map((stat, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-neon/40 transition-all duration-500 hover:scale-110 hover:-translate-y-2">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-neon/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative text-center">
                  <stat.icon className={`w-12 h-12 text-${stat.color} mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`} />
                  <div className="text-4xl font-black text-white mb-2 group-hover:text-neon transition-colors duration-300">
                    {stat.number}<span className="text-2xl">{stat.unit}</span>
                  </div>
                  <div className="text-sm text-gray-400 font-medium tracking-wide uppercase">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Agent Showcase */}
        <div className="relative max-w-6xl mx-auto mb-24">
          <div className="absolute inset-0 bg-gradient-to-r from-neon/10 via-transparent to-primary/10 rounded-3xl blur-3xl"></div>
          
          {currentAgents.map((agent, index) => (
            <div
              key={`${currentSlide}-${index}`}
              className="relative p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 hover:border-neon/50 transition-all duration-700 group overflow-hidden"
            >
              {/* Animated background elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-neon/20 to-transparent rounded-full -translate-y-48 translate-x-48 group-hover:scale-150 group-hover:rotate-45 transition-all duration-1000"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-primary/15 to-transparent rounded-full translate-y-36 -translate-x-36 group-hover:scale-125 group-hover:-rotate-45 transition-all duration-1000"></div>
              
              {agent.popular && (
                <div className="absolute top-8 right-8 px-6 py-3 bg-gradient-to-r from-neon to-primary rounded-full text-gray-900 font-bold text-lg shadow-lg shadow-neon/30 animate-pulse">
                  🔥 Most Popular
                </div>
              )}

              <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                {/* Left: Agent Info */}
                <div className="space-y-8">
                  <div className="inline-flex px-4 py-2 rounded-full bg-gradient-to-r from-gray-800 to-gray-700 border border-gray-600">
                    <span className="text-neon font-semibold text-sm tracking-wider uppercase">{agent.category}</span>
                  </div>

                  <h3 className="text-5xl lg:text-6xl font-black text-white mb-6 group-hover:text-neon transition-all duration-500 font-heading leading-tight">
                    {agent.name}
                  </h3>

                  <p className="text-xl text-gray-300 leading-relaxed mb-8">
                    {agent.description}
                  </p>

                  {/* Pricing & Deploy Time */}
                  <div className="flex items-center gap-12 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                    <div className="text-center">
                      <div className="text-4xl font-black text-white mb-1">{agent.price}</div>
                      <div className="text-sm text-gray-400 uppercase tracking-wide">Per Month</div>
                    </div>
                    <div className="w-px h-16 bg-gradient-to-b from-transparent via-gray-500 to-transparent"></div>
                    <div className="text-center">
                      <div className="text-4xl font-black text-neon mb-1">{agent.deployTime}</div>
                      <div className="text-sm text-gray-400 uppercase tracking-wide">To Deploy</div>
                    </div>
                  </div>

                  <Button className="group/btn bg-gradient-to-r from-neon to-primary hover:from-primary hover:to-neon text-gray-900 font-bold text-xl px-12 py-6 rounded-2xl shadow-lg shadow-neon/30 hover:shadow-neon/50 transition-all duration-300 hover:scale-105">
                    Deploy Now
                    <ArrowRight className="w-6 h-6 ml-3 transition-transform group-hover/btn:translate-x-2" />
                  </Button>
                </div>

                {/* Right: Features Grid */}
                <div className="space-y-6">
                  <h4 className="text-3xl font-bold text-white mb-8 flex items-center">
                    <Zap className="w-8 h-8 text-neon mr-3" />
                    Key Features
                  </h4>
                  
                  <div className="grid gap-4">
                    {agent.features.map((feature, featureIndex) => (
                      <div 
                        key={featureIndex} 
                        className="group/feature flex items-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-neon/30 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                      >
                        <div className="w-4 h-4 bg-gradient-to-r from-neon to-primary rounded-full mr-4 group-hover/feature:scale-125 transition-transform duration-300"></div>
                        <span className="text-lg text-gray-300 font-medium group-hover/feature:text-white transition-colors duration-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 p-8 rounded-2xl bg-gradient-to-br from-neon/10 to-primary/10 border border-neon/30 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-white mb-2">Ready to Deploy</div>
                        <div className="text-neon font-semibold">Enterprise-grade automation in 24 hours</div>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon to-primary flex items-center justify-center">
                        <Clock className="w-8 h-8 text-gray-900" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-12 mb-20">
          <Button
            variant="outline"
            size="lg"
            onClick={prevSlide}
            className="border-white/20 text-white hover:border-neon hover:text-neon hover:bg-neon/10 px-8 py-4 rounded-full transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 mr-2" />
            Previous
          </Button>

          <div className="flex gap-4">
            {Array.from({ length: maxSlides }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-6 h-6 rounded-full transition-all duration-300 hover:scale-125 ${
                  i === currentSlide 
                    ? 'bg-gradient-to-r from-neon to-primary shadow-lg shadow-neon/50' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="lg"
            onClick={nextSlide}
            className="border-white/20 text-white hover:border-neon hover:text-neon hover:bg-neon/10 px-8 py-4 rounded-full transition-all duration-300 hover:scale-110"
          >
            Next
            <ChevronRight className="w-6 h-6 ml-2" />
          </Button>
        </div>

        {/* Custom CTA Section */}
        <div className="text-center">
          <div className="relative max-w-5xl mx-auto p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-neon/5 via-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <h3 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Need Something <span className="text-neon">Custom?</span>
              </h3>
              <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                We build bespoke AI agents for any business process. Same lightning-fast deployment, 
                tailored to your exact requirements.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button className="bg-gradient-to-r from-neon to-primary hover:from-primary hover:to-neon text-gray-900 font-bold text-xl px-10 py-6 rounded-2xl shadow-lg shadow-neon/30 hover:shadow-neon/50 transition-all duration-300 hover:scale-105">
                  Request Custom Agent
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:border-neon hover:text-neon hover:bg-neon/10 text-xl px-10 py-6 rounded-2xl transition-all duration-300 hover:scale-105">
                  Browse All 500+ Agents
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}