import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, CheckCircle } from "lucide-react";

export function StrategyCTA() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h2 className="text-5xl lg:text-6xl font-bold font-heading mb-8 leading-tight">
            <span className="block text-white">Stop Planning.</span>
            <span className="block bg-gradient-to-r from-green-600 via-green-500 to-green-400 bg-clip-text text-transparent">Start Automating.</span>
          </h2>

          {/* Description */}
          <p className="text-xl text-gray-300 leading-relaxed mb-12 max-w-3xl mx-auto">
            Book your free strategy session today. In 30 minutes, we'll identify your #1 automation opportunity and give you a concrete plan to tackle it next week.
          </p>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
              <span className="text-gray-300">Identify Top Opportunity</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
              <span className="text-gray-300">Get Concrete Action Plan</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
              <span className="text-gray-300">Start Next Week</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-12 py-6 rounded-lg text-xl transition-colors group">
            <Calendar className="mr-3 w-6 h-6" />
            Book My Free Session
            <ArrowRight className="ml-3 w-6 h-6 transition-transform group-hover:translate-x-1" />
          </Button>

          {/* Trust Elements */}
          <div className="mt-8 flex items-center justify-center space-x-8 text-gray-400 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>30-Minute Session</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>No Obligation</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>100% Free</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}