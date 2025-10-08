import { Mail, Target, Brain, FileText, BarChart3, Shield } from "lucide-react";

export function EnterprisePower() {
  const features = [
    {
      title: "Instant Voicemail Drop",
      description: "Leave pre-recorded messages instantly without waiting through the entire ring cycle.",
      icon: Mail,
    },
    {
      title: "Adaptive Pitching by Industry",
      description: "AI adjusts the pitch based on industry context, company size, and prospect role.",
      icon: Target,
    },
    {
      title: "Sentiment Detection on Calls",
      description: "Real-time analysis of prospect tone and engagement to optimize conversation flow.",
      icon: Brain,
    },
    {
      title: "Auto-Generated Call Summaries",
      description: "Every call is transcribed and summarized with key action items highlighted.",
      icon: FileText,
    },
    {
      title: "Live Performance Analytics",
      description: "Real-time dashboards showing call volume, conversion rates, and pipeline impact.",
      icon: BarChart3,
    },
    {
      title: "Global Compliance Built-In",
      description: "Automated adherence to TCPA, GDPR, and regional cold calling regulations.",
      icon: Shield,
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Not Just a Tool—An Agent Packed With{" "}
            <span className="text-[#39FF14]">Enterprise-Grade Power</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-black/50 backdrop-blur-sm border border-white/10 rounded-xl hover:border-[#39FF14]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              <div className="mb-4">
                <div className="w-14 h-14 bg-[#39FF14]/10 rounded-lg flex items-center justify-center group-hover:bg-[#39FF14]/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-[#39FF14]" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#39FF14] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-4 inline-block px-3 py-1 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-full">
                <span className="text-xs text-[#39FF14] font-semibold uppercase tracking-wider">
                  Enterprise Ready
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
