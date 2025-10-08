import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Sparkles } from "lucide-react";

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Starter",
      price: isAnnual ? 2999 : 3499,
      period: isAnnual ? "/year" : "/month",
      description: "Perfect for small businesses getting started with AI automation",
      features: [
        "5 AI Agents included",
        "Basic automation workflows",
        "Email & chat support",
        "Monthly strategy sessions",
        "Standard integrations",
        "Basic analytics dashboard"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: isAnnual ? 7999 : 8999,
      period: isAnnual ? "/year" : "/month",
      description: "Advanced automation for growing businesses and teams",
      features: [
        "25 AI Agents included",
        "Advanced workflow automation",
        "Priority support & phone",
        "Weekly strategy sessions",
        "Premium integrations",
        "Advanced analytics & reporting",
        "Custom AI training",
        "API access"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Unlimited automation for large organizations",
      features: [
        "Unlimited AI Agents",
        "Custom enterprise workflows",
        "Dedicated success manager",
        "Daily check-ins available",
        "All integrations included",
        "White-label solutions",
        "On-premise deployment",
        "SLA guarantees",
        "Advanced security features"
      ],
      popular: false
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-heading">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-xl text-gray-light max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your business. All plans include 24-hour deployment 
            and unlimited revisions in the first month.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-dark rounded-full p-1 mb-12">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isAnnual ? 'bg-neon text-black' : 'text-gray-light hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all relative ${
                isAnnual ? 'bg-neon text-black' : 'text-gray-light hover:text-white'
              }`}
            >
              Annual
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Save 15%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border transition-all duration-300 hover-lift ${
                plan.popular
                  ? 'border-neon bg-gradient-to-b from-neon/5 to-transparent'
                  : 'border-gray-dark glass-effect'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-neon text-black px-4 py-2 rounded-full text-sm font-bold flex items-center">
                    <Sparkles className="w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2 font-heading">{plan.name}</h3>
                <p className="text-gray-light text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold">
                    {typeof plan.price === 'number' ? `$${plan.price.toLocaleString()}` : plan.price}
                  </span>
                  <span className="text-gray-light ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-neon mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-gray-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "neon" : "neon-outline"}
                size="lg"
                className="w-full group"
              >
                {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-16 p-8 glass-effect rounded-2xl">
          <h3 className="text-2xl font-bold mb-4 font-heading">
            30-Day Money-Back Guarantee
          </h3>
          <p className="text-gray-light max-w-2xl mx-auto">
            Not satisfied with your AI automation? Get a full refund within 30 days, 
            no questions asked. We're confident you'll love the results.
          </p>
        </div>
      </div>
    </section>
  );
}