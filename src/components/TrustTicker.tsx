import { Building2, TrendingUp, Clock, Star } from "lucide-react";

export function TrustTicker() {
  const trustMetrics = [
    { icon: Building2, value: "47", label: "Businesses Automated And growing every month" },
    { icon: TrendingUp, value: "$3,200", label: "Average Monthly Savings Per Client" },
    { icon: Clock, value: "3 Weeks", label: "Average Time to ROI When you break even" },
    { icon: Star, value: "4.9/5", label: "Client Rating From actual client reviews" },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <h2 className="text-large text-center text-white mb-12 font-heading">
          Real Results From Real Businesses
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustMetrics.map((metric, index) => (
            <div 
              key={index}
              className="text-center group hover-lift p-6 rounded-2xl hover:bg-white/5 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center transition-all duration-300">
                  <metric.icon className="w-8 h-8 text-white transition-all duration-300" />
                </div>
              </div>
              <div className="text-4xl font-bold text-white mb-2 font-heading">
                {metric.value}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Animated ticker for additional metrics */}
        <div className="mt-16 relative overflow-hidden">
          <div className="flex animate-ticker whitespace-nowrap">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-16 mr-16">
                <span className="text-lg text-gray-300">📈 200% Average ROI</span>
                <span className="text-lg text-gray-300">⚡ 24-Hour Deployment</span>
                <span className="text-lg text-gray-300">🔄 99.9% Uptime</span>
                <span className="text-lg text-gray-300">🚀 Zero Technical Debt</span>
                <span className="text-lg text-gray-300">🎯 100% Custom Solutions</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}