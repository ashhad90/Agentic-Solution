import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, DollarSign, Calculator } from "lucide-react";

export function ROI_CTA() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <h2 className="text-5xl lg:text-6xl font-bold font-heading mb-8 leading-tight">
            <span className="block text-white">Turn </span>
            <span className="block">
              <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">$15K Costs</span>
              <span className="text-white"> Into </span>
              <span className="bg-gradient-to-r from-green-500 to-green-400 bg-clip-text text-transparent">$297 Solutions</span>
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl text-gray-300 leading-relaxed mb-12 max-w-3xl mx-auto">
            Still paying $15K in manual labor for work an AI agent can do for $297? Stop losing 847% ROI every month you delay.
          </p>

          {/* ROI Comparison */}
          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto">
            {/* Manual Cost */}
            <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
              <DollarSign className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <div className="text-3xl font-bold text-red-400 mb-2">$15,000</div>
              <div className="text-gray-300">Monthly Manual Labor</div>
              <div className="text-sm text-gray-400 mt-2">+ Benefits, Training, Overhead</div>
            </div>

            {/* AI Solution */}
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6">
              <TrendingUp className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <div className="text-3xl font-bold text-green-400 mb-2">$297</div>
              <div className="text-gray-300">AI Agent Solution</div>
              <div className="text-sm text-gray-400 mt-2">24/7 Operations, No Breaks</div>
            </div>
          </div>

          {/* ROI Stats */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 mb-12 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Calculator className="w-8 h-8 text-orange-400 mr-3" />
              <span className="text-xl font-semibold text-white">Your Monthly Loss</span>
            </div>
            <div className="text-4xl font-bold text-orange-400 mb-2">$14,703</div>
            <div className="text-gray-300 mb-4">Wasted every month you delay</div>
            <div className="text-6xl font-bold text-red-400">847% ROI</div>
            <div className="text-gray-400 text-sm">Return on investment with automation</div>
          </div>

          {/* CTA Button */}
          <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-12 py-6 rounded-lg text-xl transition-colors group mb-8">
            <TrendingUp className="mr-3 w-6 h-6" />
            Book a Discovery Call
            <ArrowRight className="ml-3 w-6 h-6 transition-transform group-hover:translate-x-1" />
          </Button>

          {/* Urgency Message */}
          <div className="text-center">
            <p className="text-lg text-red-400 font-semibold mb-2">
              Every day costs you $490+ in lost productivity
            </p>
            <p className="text-gray-400">
              Stop the bleeding. Start automating today.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}