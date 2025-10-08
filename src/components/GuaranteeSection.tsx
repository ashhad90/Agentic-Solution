import { Button } from "@/components/ui/button";
import { Shield, Clock, Lock, DollarSign, ArrowRight } from "lucide-react";

export function GuaranteeSection() {
  const guarantees = [
    {
      icon: Shield,
      title: "30-Day Perfect Fit Guarantee",
      description: "Not satisfied? We'll refund your first month.",
      color: "text-green-400"
    },
    {
      icon: Clock,
      title: "Clear SLAs",
      description: "Guaranteed uptime and support response times in your contract.",
      color: "text-blue-400"
    },
    {
      icon: Lock,
      title: "Data Security First",
      description: "Enterprise-grade, SOC 2 certified infrastructure. Your data is never used to train AI.",
      color: "text-purple-400"
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description: "One flat monthly rate. No hidden fees or surprise charges.",
      color: "text-orange-400"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-heading mb-6">
            <span className="text-white">ZERO-RISK </span>
            <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
              AUTOMATION
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your safety net is built into everything we do.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {guarantees.map((guarantee, index) => (
            <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 hover:border-gray-600 transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center ${guarantee.color}`}>
                  <guarantee.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{guarantee.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{guarantee.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-12 py-6 rounded-lg text-xl transition-colors group">
            <Shield className="mr-3 w-6 h-6" />
            Speak to Our Team
            <ArrowRight className="ml-3 w-6 h-6 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}