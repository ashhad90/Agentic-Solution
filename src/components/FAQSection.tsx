import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How long does it take to implement AI automation for my business?",
    answer: "Most implementations take 2-6 weeks depending on complexity. Simple automations like email responses can be deployed in days, while complex multi-system integrations may take several weeks. We provide a detailed timeline during our initial consultation."
  },
  {
    question: "Do I need technical knowledge to use your AI solutions?",
    answer: "Not at all! Our AI solutions are designed for business users, not technical experts. We provide intuitive dashboards, comprehensive training, and ongoing support to ensure your team can effectively use and manage the systems."
  },
  {
    question: "How much can I expect to save with AI automation?",
    answer: "Most clients see 30-70% reduction in operational costs within the first year. Typical savings include reduced labor costs, fewer errors, faster processing times, and improved customer satisfaction leading to higher retention and sales."
  },
  {
    question: "Is my data secure with your AI solutions?",
    answer: "Absolutely. We use enterprise-grade security protocols, end-to-end encryption, and comply with GDPR, CCPA, and other data protection regulations. Your data never leaves your controlled environment without explicit permission."
  },
  {
    question: "Can your AI integrate with my existing business systems?",
    answer: "Yes! Our AI solutions are designed to integrate seamlessly with popular business tools like CRM systems, accounting software, e-commerce platforms, and communication tools. We support hundreds of integrations out of the box."
  },
  {
    question: "What if the AI makes mistakes or doesn't work as expected?",
    answer: "Our AI systems include human oversight controls and fallback mechanisms. We provide 24/7 monitoring, regular performance reviews, and continuous optimization. Plus, we offer a 90-day performance guarantee."
  },
  {
    question: "How do you ensure the AI learns and improves over time?",
    answer: "Our AI systems use machine learning to continuously improve from your business data and feedback. We also provide regular updates, performance analytics, and optimization recommendations to ensure peak efficiency."
  },
  {
    question: "What kind of support do you provide after implementation?",
    answer: "We provide comprehensive ongoing support including 24/7 technical assistance, regular performance reviews, system updates, additional training, and strategic consultation to help you maximize your AI investment."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-background via-background/50 to-primary/5 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Frequently Asked Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent mb-6">
            Everything You Need to Know
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get answers to the most common questions about implementing AI automation in your business
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden hover:border-primary/20 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-accent/5 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-foreground pr-8 group-hover:text-primary transition-colors">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-muted-foreground transition-all duration-300 flex-shrink-0",
                      openIndex === index ? "rotate-180 text-primary" : "group-hover:text-primary"
                    )}
                  />
                </button>
                
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300 ease-in-out",
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <div className="px-8 pb-6 pt-2">
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-4" />
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Still have questions? We're here to help!
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg hover:shadow-xl">
            Contact Our AI Experts
            <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
          </button>
        </div>
      </div>
    </section>
  );
}