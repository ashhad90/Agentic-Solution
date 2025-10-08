import { useEffect, useRef, useState } from "react";

export function MetricsStrip() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const metrics = [
    { value: 3, suffix: "x", label: "Faster Pipeline Growth" },
    { value: 70, suffix: "%", label: "Lower Cost Than Hiring" },
    { value: 200, suffix: "+", label: "Calls Per Hour" },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-r from-black via-gray-900 to-black border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
            Your Reps Waste <span className="text-[#39FF14]">70%</span> of Their Day Dialing.{" "}
            <span className="text-[#39FF14]">Our Agent Doesn't.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="group text-center p-8 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl hover:border-[#39FF14]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              <div className="text-6xl md:text-7xl font-bold font-heading mb-4">
                <AnimatedCounter
                  end={metric.value}
                  suffix={metric.suffix}
                  isVisible={isVisible}
                  delay={index * 200}
                />
              </div>
              <p className="text-xl text-gray-300 font-semibold">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface AnimatedCounterProps {
  end: number;
  suffix: string;
  isVisible: boolean;
  delay: number;
}

function AnimatedCounter({ end, suffix, isVisible, delay }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = setTimeout(() => {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isVisible, end, delay]);

  return (
    <span className="text-[#39FF14] group-hover:scale-110 transition-transform inline-block">
      {count}
      {suffix}
    </span>
  );
}
