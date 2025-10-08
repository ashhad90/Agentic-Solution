import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How is this different from a regular autodialer?",
      answer: "Autodialers just dial. Our agent talks, qualifies, handles objections, and logs outcomes. It's a full sales rep, not just a dialing tool.",
    },
    {
      question: "Does it sound robotic?",
      answer: "No. The agent uses natural language AI trained on thousands of successful sales calls. Prospects engage because it feels conversational, not scripted.",
    },
    {
      question: "Can it really replace my SDR team?",
      answer: "It doesn't replace closers—it replaces the repetitive, soul-crushing parts of outbound. Your team focuses on deals, not dials.",
    },
    {
      question: "How long does deployment take?",
      answer: "Most clients are live within 2 weeks. We handle integration, script refinement, and training. You just approve and launch.",
    },
    {
      question: "What if prospects ask questions the agent can't answer?",
      answer: "The agent escalates to a human instantly. It knows when to hand off, so no deal is lost to a bad interaction.",
    },
    {
      question: "Is this compliant with TCPA and other regulations?",
      answer: "Yes. The agent is built with compliance baked in—consent tracking, do-not-call list integration, and regional regulation adherence.",
    },
    {
      question: "Can I customize the pitch?",
      answer: "Absolutely. We don't use generic scripts. Your pitch, your tone, your brand voice. We just make sure it works at scale.",
    },
    {
      question: "What CRMs do you integrate with?",
      answer: "Salesforce, HubSpot, Pipedrive, Zoho, and most major CRMs. If you have a custom stack, we build the integration.",
    },
    {
      question: "How do you price this?",
      answer: "Monthly retainer based on call volume and features. No per-seat pricing, no hidden fees. One flat rate.",
    },
    {
      question: "What happens if I want to cancel?",
      answer: "No contracts, no lock-ins. If it's not working, you walk away. That said, most clients scale up, not out.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            Frequently Asked <span className="text-[#39FF14]">Questions</span>
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know about our Cold Calling Agent
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-black/50 border border-white/10 rounded-xl overflow-hidden hover:border-[#39FF14]/30 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
                aria-expanded={openIndex === index}
              >
                <h3 className="text-lg font-bold text-white group-hover:text-[#39FF14] transition-colors pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-6 h-6 text-[#39FF14] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-8 pb-6 text-gray-300 leading-relaxed border-t border-white/10 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
