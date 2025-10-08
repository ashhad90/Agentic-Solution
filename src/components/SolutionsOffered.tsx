import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export function SolutionsOffered() {
  const solutions = [
    {
      title: "Option 1: Grab Ready Solutions",
      subtitle: "Pick specific fixes from our 500+ automations",
      price: "From $297/month",
      setupTime: "Setup: 24 hours",
      buttonText: "Browse Solutions",
      buttonVariant: "outline" as const,
      solutions: [
        { name: "Email Handler", price: "$297/mo" },
        { name: "Data Processor", price: "$497/mo" },
        { name: "Invoice Bot", price: "$597/mo" },
        { name: "Customer Service", price: "$397/mo" }
      ]
    },
    {
      title: "Option 2: Everything Done For You",
      subtitle: "We analyze, build, and manage it all",
      price: "Starting $4,997/month",
      setupTime: "Setup: 2 weeks",
      buttonText: "Get Started",
      buttonVariant: "default" as const,
      features: [
        "Complete automation strategy",
        "Custom-built for your business",
        "We handle everything ongoing",
        "Dedicated success manager"
      ]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-heading mb-6">
            <span className="text-white">HOW TO </span>
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              FIX THIS
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose your speed. We deliver results either way.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {solutions.map((solution, index) => (
            <Card key={index} className="bg-gray-800/50 border border-gray-700 p-8 hover:border-orange-500/50 transition-all duration-300">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-4">{solution.title}</h3>
                <p className="text-gray-300 mb-6">{solution.subtitle}</p>
                
                <div className="mb-6">
                  <div className="text-4xl font-bold text-orange-400 mb-2">{solution.price}</div>
                  <div className="text-gray-400">{solution.setupTime}</div>
                </div>
              </div>

              {solution.solutions && (
                <div className="space-y-3 mb-8">
                  {solution.solutions.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                      <span className="text-white">{item.name}</span>
                      <span className="text-orange-400 font-semibold">{item.price}</span>
                    </div>
                  ))}
                </div>
              )}

              {solution.features && (
                <div className="space-y-3 mb-8">
                  {solution.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              <Button 
                variant={solution.buttonVariant}
                className={`w-full py-6 text-lg font-semibold transition-colors ${
                  solution.buttonVariant === 'default' 
                    ? 'bg-orange-500 hover:bg-orange-600 text-black' 
                    : 'border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black'
                }`}
              >
                {solution.buttonText}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}