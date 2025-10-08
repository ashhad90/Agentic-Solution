import { useState } from "react";
import { Card } from "@/components/ui/card";
import { 
  Clock, 
  DollarSign, 
  Users, 
  AlertTriangle, 
  TrendingDown, 
  Zap 
} from "lucide-react";

interface ProblemCard {
  icon: any;
  problem: string;
  solution: string;
  impact: string;
}

const problemCards: ProblemCard[] = [
  {
    icon: Clock,
    problem: "Your team spends 40+ hours/week on repetitive tasks",
    solution: "AI agents handle routine work 24/7 without breaks",
    impact: "Save 32+ hours/week per employee"
  },
  {
    icon: DollarSign,
    problem: "Manual processes cost $50-100/hour in labor",
    solution: "Automation runs at $2-5/hour with zero errors",
    impact: "95% cost reduction on routine tasks"
  },
  {
    icon: Users,
    problem: "Can't hire fast enough to handle growth",
    solution: "Deploy AI workers instantly without onboarding",
    impact: "Scale infinitely without hiring delays"
  },
  {
    icon: AlertTriangle,
    problem: "Human errors cost thousands in fixes",
    solution: "AI processes with 99.9% accuracy guaranteed",
    impact: "Eliminate costly mistakes forever"
  },
  {
    icon: TrendingDown,
    problem: "Competitors move faster with automation",
    solution: "Leapfrog competition with cutting-edge AI",
    impact: "Become the market leader overnight"
  },
  {
    icon: Zap,
    problem: "Projects delayed by resource constraints",
    solution: "AI agents work parallel on multiple projects",
    impact: "3x faster project completion"
  }
];

export function ProblemSolutionGrid() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-large text-black mb-6 font-heading">
            YOUR DAILY PROBLEMS <span className="text-red-600">(THAT WE SOLVE):</span>
          </h2>
          <p className="text-xl text-gray-light max-w-3xl mx-auto">
            These daily frustrations are costing you thousands. Here's how we solve each one:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problemCards.map((card, index) => (
            <Card
              key={index}
              className={`relative p-8 border-2 cursor-pointer transition-all duration-500 hover-lift overflow-hidden group ${
                hoveredCard === index 
                  ? 'border-neon bg-black text-white transform scale-105' 
                  : 'border-gray-200 bg-white text-black hover:border-gray-300'
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient overlay for hover */}
              <div className={`absolute inset-0 bg-gradient-to-br from-neon/20 to-black transition-opacity duration-500 ${
                hoveredCard === index ? 'opacity-100' : 'opacity-0'
              }`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`mb-6 transition-all duration-300 ${
                  hoveredCard === index ? 'text-neon' : 'text-black'
                }`}>
                  <card.icon className="w-12 h-12" />
                </div>

                {/* Problem (always visible) */}
                <div className={`transition-opacity duration-300 ${
                  hoveredCard === index ? 'opacity-0 absolute' : 'opacity-100'
                }`}>
                  <h3 className="text-xl font-semibold mb-4 text-red-600">
                    The Problem:
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {card.problem}
                  </p>
                </div>

                {/* Solution (visible on hover) */}
                <div className={`transition-all duration-300 ${
                  hoveredCard === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute'
                }`}>
                  <h3 className="text-xl font-semibold mb-4 text-neon">
                    Our Solution:
                  </h3>
                  <p className="text-gray-light leading-relaxed mb-4">
                    {card.solution}
                  </p>
                  <div className="text-white font-semibold p-3 bg-neon/20 rounded-lg border border-neon/30">
                    💡 {card.impact}
                  </div>
                </div>
              </div>

              {/* Hover indicator */}
              <div className={`absolute bottom-4 right-4 text-xs font-medium transition-opacity duration-300 ${
                hoveredCard === index ? 'opacity-0' : 'opacity-60'
              }`}>
                Hover for solution →
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 animate-fade-in">
          <p className="text-2xl text-black font-semibold mb-2">
            Ready to stop bleeding money?
          </p>
          <p className="text-gray-light text-lg">
            Every day you wait costs you more. Let's fix this now.
          </p>
        </div>
      </div>
    </section>
  );
}