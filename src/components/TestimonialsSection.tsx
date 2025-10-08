import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO",
      company: "TechFlow Solutions",
      avatar: "SC",
      content: "AgenticAutomation transformed our customer service completely. We went from 12-hour response times to instant replies, and our customer satisfaction jumped 300%. The AI agents feel so natural that customers can't tell the difference.",
      rating: 5,
      results: "300% increase in customer satisfaction"
    },
    {
      name: "Marcus Rodriguez",
      role: "Operations Director",
      company: "Global Logistics Inc",
      avatar: "MR",
      content: "The workflow automation they built saved us 40 hours per week on manual data processing. What used to take our team 2 days now happens automatically in minutes. ROI was achieved in just 3 weeks.",
      rating: 5,
      results: "40 hours saved weekly"
    },
    {
      name: "Jessica Park",
      role: "Founder",
      company: "E-commerce Plus",
      avatar: "JP",
      content: "Their AI sales assistant increased our conversion rate by 85%. It handles complex product recommendations, answers technical questions, and even processes returns. It's like having a expert salesperson available 24/7.",
      rating: 5,
      results: "85% conversion increase"
    },
    {
      name: "David Thompson",
      role: "CTO",
      company: "FinTech Innovations",
      avatar: "DT",
      content: "The level of customization and integration capability is outstanding. They built us a complete AI-powered financial analysis system that processes thousands of transactions per minute with 99.9% accuracy.",
      rating: 5,
      results: "99.9% processing accuracy"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-32 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 opacity-50"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-br from-gray-900/80 via-black/80 to-gray-800/80 border border-white/20 backdrop-blur-sm mb-8">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-100"></div>
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-200"></div>
            </div>
            <span className="text-blue-400 font-semibold">Success Stories</span>
          </div>
          
          <h2 className="text-6xl lg:text-7xl font-bold mb-8 font-heading">
            <span className="block text-white mb-2">What Our</span>
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Real results from real businesses. See how AI automation has transformed 
            operations for companies across every industry.
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div className="relative max-w-5xl mx-auto mb-16">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-3xl"></div>
          
          <div className="relative bg-gradient-to-br from-gray-900/60 via-black/60 to-gray-800/60 backdrop-blur-md rounded-3xl p-12 lg:p-16 border border-white/20 overflow-hidden group">
            {/* Animated background patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-full -translate-y-32 translate-x-32 group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-gradient-to-tr from-purple-500/15 to-transparent rounded-full translate-y-28 -translate-x-28 group-hover:scale-125 transition-transform duration-1000"></div>

            <div className="relative z-10">
              {/* Quote Icon */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/30 flex items-center justify-center mb-8">
                <Quote className="w-10 h-10 text-blue-400" />
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-2xl lg:text-3xl leading-relaxed mb-10 font-light text-white">
                "{testimonials[currentIndex].content}"
              </blockquote>

              {/* Rating */}
              <div className="flex items-center mb-8">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current mr-1" />
                ))}
                <span className="text-yellow-400 font-semibold ml-2">5.0</span>
              </div>

              {/* Results Highlight */}
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-gray-900/40 via-black/40 to-gray-800/40 border border-blue-400/30 rounded-full mb-10 backdrop-blur-sm">
                <span className="text-blue-400 font-bold text-lg">
                  📈 {testimonials[currentIndex].results}
                </span>
              </div>

              {/* Author Info */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="flex items-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-2xl mr-6 shadow-lg">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <div>
                    <div className="font-bold text-2xl text-white mb-1">{testimonials[currentIndex].name}</div>
                    <div className="text-gray-300 text-lg">
                      {testimonials[currentIndex].role}
                    </div>
                    <div className="text-blue-400 font-semibold">
                      {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={prevTestimonial}
                    className="w-14 h-14 border border-white/30 rounded-full flex items-center justify-center hover:border-blue-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all duration-300 text-white"
                  >
                    <ChevronLeft className="w-7 h-7" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-14 h-14 border border-white/30 rounded-full flex items-center justify-center hover:border-blue-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all duration-300 text-white"
                  >
                    <ChevronRight className="w-7 h-7" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center mb-20 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 hover:scale-125 ${
                index === currentIndex 
                  ? 'bg-gradient-to-r from-blue-400 to-purple-400 shadow-lg' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Company Logos Grid */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-br from-gray-900/40 via-black/40 to-gray-800/40 border border-white/10 backdrop-blur-sm mb-12">
            <span className="text-gray-300 font-medium tracking-wide">Trusted by Industry Leaders</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {[
              { name: "TechFlow", color: "from-blue-400 to-blue-600" },
              { name: "GlobalLog", color: "from-purple-400 to-purple-600" },
              { name: "E-comm+", color: "from-pink-400 to-pink-600" },
              { name: "FinTech", color: "from-indigo-400 to-indigo-600" }
            ].map((company, index) => (
              <div key={index} className="group text-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div className="relative w-28 h-28 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 group-hover:border-white/40 transition-all duration-300">
                    <div className={`w-16 h-16 bg-gradient-to-br ${company.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      <span className="font-black text-white text-sm">{company.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}