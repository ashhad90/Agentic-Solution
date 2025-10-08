import { Phone, UserCheck, MessageSquare, Filter, Database, RefreshCw } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "It Dials Without Burning Hours",
      description: "Reps waste half their day just listening to rings and voicemails. The agent skips the dead air and connects only when a real person picks up.",
      icon: Phone,
    },
    {
      number: 2,
      title: "It Personalizes Intros That Don't Sound Scripted",
      description: "Most cold calls die in the first 10 seconds. The agent opens with details that feel human—like it actually knows who it's talking to.",
      icon: UserCheck,
    },
    {
      number: 3,
      title: "It Handles Awkward 'Not Interested' Moments",
      description: "Where humans freeze or give up, the agent leans in. It pivots the conversation instead of hanging up, keeping the door cracked open.",
      icon: MessageSquare,
    },
    {
      number: 4,
      title: "It Filters Out the Time-Wasters",
      description: "Sales teams burn weeks chasing leads who were never going to buy. The agent asks the tough qualifying questions right away and drops the dead ends.",
      icon: Filter,
    },
    {
      number: 5,
      title: "It Logs Calls So You Don't Lose Data",
      description: "Half the time, reps forget to update CRMs after a call. This agent records the outcome instantly—no deals lost because 'someone forgot to write it down.'",
      icon: Database,
    },
    {
      number: 6,
      title: "It Follows Up When Humans Wouldn't Bother",
      description: "Reps move on too quickly after hearing 'call me later.' The agent doesn't. It comes back at the right time, again and again, until the door finally opens.",
      icon: RefreshCw,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            How Our Automated Cold Calling Agent Works
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Think of it like a sales rep that never stops. It dials, talks, handles objections, and follows up—step by step, without missing a beat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl hover:border-[#39FF14]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              {/* Number Badge */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#39FF14] rounded-full flex items-center justify-center font-bold text-black text-xl shadow-[0_0_20px_rgba(57,255,20,0.5)]">
                {step.number}
              </div>

              {/* Icon */}
              <div className="mb-6 mt-4">
                <div className="w-16 h-16 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-[#39FF14]/10 transition-colors">
                  <step.icon className="w-8 h-8 text-[#39FF14]" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#39FF14] transition-colors">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
