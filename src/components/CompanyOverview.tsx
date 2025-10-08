import { Building2, Users, Cog, Zap, Shield, Clock } from "lucide-react";

export function CompanyOverview() {
  const features = [
    {
      icon: Building2,
      title: "AI stuck in endless pilots",
      description: "Scale pilots into real workflows ➝ Start Scaling, Not Experimenting"
    },
    {
      icon: Users,
      title: "Data laws blocking automation rollouts",
      description: "Agents built for compliance & sovereignty ➝ Automate Without Breaking the Law"
    },
    {
      icon: Cog,
      title: "Teams buried in disconnected tools",
      description: "Unify 12+ tools into one system ➝ Finally Kill App Overload"
    },
    {
      icon: Zap,
      title: "Costs rising faster than productivity",
      description: "Automate to outpace wage inflation ➝ Cut Costs Before Payroll Hits"
    },
    {
      icon: Shield,
      title: "Customer trust eroding from AI mistakes",
      description: "Human-in-the-loop, accuracy-first automation ➝ Win Back Customer Confidence"
    },
    {
      icon: Clock,
      title: "Supply chains stalling growth",
      description: "Adaptive workflows for supply shocks ➝ Keep Moving When Markets Don't"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-heading">
            Why Choose <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">AgenticAutomation</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're not just another automation company. We're your strategic AI partner, 
            delivering cutting-edge solutions that transform how your business operates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-gray-900/60 via-black/60 to-gray-800/60 backdrop-blur-md border border-white/20 hover:border-blue-400/50 hover:shadow-xl transition-all duration-300 hover-lift"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300">
                  <Icon className="w-8 h-8 text-white transition-all duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-heading">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}

      </div>
    </section>
  );
}