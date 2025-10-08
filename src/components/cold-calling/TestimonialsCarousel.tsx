import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    {
      quote: "We went from 30 qualified leads a month to 200. Same team size. The agent just doesn't stop working.",
      name: "Arty Grant",
      role: "VP of Sales",
      company: "SaaS Growth Co",
    },
    {
      quote: "Our SDRs were burning out after six months. Now they focus on closing, and the agent handles the grind. Turnover dropped 60%.",
      name: "Gülfem Ozan",
      role: "Head of Revenue",
      company: "Enterprise Solutions",
    },
    {
      quote: "I was skeptical. But after the first week, our pipeline was fuller than it had been all quarter. And we didn't hire a single new rep.",
      name: "Stacy Daniels",
      role: "CEO",
      company: "TechStart Inc",
    },
    {
      quote: "It's not just about volume. The agent asks better qualifying questions than half our team used to. We're closing deals faster.",
      name: "Mikhail Antonov",
      role: "Director of Sales",
      company: "Scale Dynamics",
    },
    {
      quote: "We tried three other automation tools. They felt robotic. This one actually sounds like it cares. Prospects stay on the line.",
      name: "Claire Whitmore",
      role: "Sales Operations Manager",
      company: "Revenue Labs",
    },
  ];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-b from-black to-gray-900"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
            What <span className="text-[#39FF14]">Sales Leaders</span> Are Saying
          </h2>
        </div>

        <div className="relative">
          {/* Testimonial Card */}
          <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl p-12 shadow-[0_0_50px_rgba(57,255,20,0.1)]">
            <Quote className="w-12 h-12 text-[#39FF14] mb-6 opacity-50" />
            
            <p className="text-2xl text-white leading-relaxed mb-8 italic">
              "{testimonials[currentIndex].quote}"
            </p>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#39FF14] rounded-full flex items-center justify-center font-bold text-black text-xl">
                {testimonials[currentIndex].name.charAt(0)}
              </div>
              <div>
                <p className="text-white font-bold text-lg">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-gray-400">
                  {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            onClick={goToPrevious}
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-black border-white/20 hover:border-[#39FF14] hover:bg-[#39FF14]/10 rounded-full"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            onClick={goToNext}
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-black border-white/20 hover:border-[#39FF14] hover:bg-[#39FF14]/10 rounded-full"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-[#39FF14] w-8"
                    : "bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
