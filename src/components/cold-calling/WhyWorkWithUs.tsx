import { CheckCircle2 } from "lucide-react";

export function WhyWorkWithUs() {
  const reasons = [
    {
      number: 1,
      title: "We Build It, You Own It",
      description: "This isn't a subscription that locks you in. We deploy the agent into your ecosystem—you control it fully.",
    },
    {
      number: 2,
      title: "We Don't Upsell. We Solve.",
      description: "No bait-and-switch pricing, no surprise add-ons. You get exactly what we promised, every time.",
    },
    {
      number: 3,
      title: "Your Team Stays in the Loop",
      description: "We don't take over your sales process. We augment it. Your reps focus on closing, not dialing.",
    },
    {
      number: 4,
      title: "Fast Deployment, Faster Results",
      description: "Most automation projects drag on for months. We deploy in weeks and show ROI immediately.",
    },
    {
      number: 5,
      title: "We're Not Just Engineers. We're Sales People.",
      description: "We understand pipeline pressure, conversion rates, and what actually moves deals. That's why our agents work.",
    },
    {
      number: 6,
      title: "We Stick Around",
      description: "Continuous optimization, ongoing support, and regular updates—this isn't a one-and-done project.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Why Organizations Work With Us —{" "}
            <span className="text-[#39FF14]">and Don't Leave</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-8 bg-black/50 backdrop-blur-sm border border-white/10 rounded-xl hover:border-[#39FF14]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#39FF14] rounded-full flex items-center justify-center font-bold text-black text-lg shadow-[0_0_15px_rgba(57,255,20,0.5)]">
                  {reason.number}
                </div>
                <CheckCircle2 className="w-6 h-6 text-[#39FF14] flex-shrink-0 mt-1" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#39FF14] transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
