import { TrendingUp, Clock, DollarSign, Users, Zap, Target, Shield, Rocket, BarChart } from "lucide-react";

export function WhyLeaders() {
  const reasons = [
    {
      number: 1,
      title: "Reps Spend 70% of Their Day Just Dialing",
      description: "Most cold calls never connect. The agent eliminates wasted hours by only engaging when someone answers.",
      icon: Clock,
    },
    {
      number: 2,
      title: "Hiring a Rep Costs $80K/Year. This Costs a Fraction.",
      description: "Salary, benefits, training, turnover—it all adds up. The agent delivers output without the overhead.",
      icon: DollarSign,
    },
    {
      number: 3,
      title: "Onboarding Takes Months. The Agent Works Day One.",
      description: "No ramp time, no training cycles, no learning curve. It's productive from the first call.",
      icon: Rocket,
    },
    {
      number: 4,
      title: "Reps Burn Out. AI Doesn't.",
      description: "Cold calling is grueling. High turnover is expensive. The agent never gets tired, never quits.",
      icon: Zap,
    },
    {
      number: 5,
      title: "Human Error Kills Deals",
      description: "Forgotten follow-ups, missed CRM updates, inconsistent pitches—the agent eliminates these silent revenue leaks.",
      icon: Shield,
    },
    {
      number: 6,
      title: "It Scales Instantly",
      description: "Need to double outreach? Done. No hiring delays, no capacity constraints.",
      icon: TrendingUp,
    },
    {
      number: 7,
      title: "Your Best Rep Can't Work 24/7",
      description: "The agent operates around the clock, hitting global markets while your team sleeps.",
      icon: Users,
    },
    {
      number: 8,
      title: "It Learns From Every Call",
      description: "The agent gets smarter with each interaction, optimizing pitch timing, objection handling, and qualification.",
      icon: Target,
    },
    {
      number: 9,
      title: "You Get Data, Not Just Activity",
      description: "Real-time analytics on what's working, what's not, and where your pipeline is growing.",
      icon: BarChart,
    },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Why Leaders Replace Sales Reps With Our{" "}
            <span className="text-[#39FF14]">Cold Calling Agent</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl hover:border-[#39FF14]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              <div className="flex items-start gap-6">
                {/* Number Circle */}
                <div className="flex-shrink-0 w-12 h-12 bg-[#39FF14] rounded-full flex items-center justify-center font-bold text-black text-xl shadow-[0_0_20px_rgba(57,255,20,0.5)]">
                  {reason.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-[#39FF14]/10 transition-colors">
                      <reason.icon className="w-6 h-6 text-[#39FF14]" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#39FF14] transition-colors flex-1">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
