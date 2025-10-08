import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, ArrowLeft, CheckCircle, Sparkles, Clock, TrendingUp } from "lucide-react";

interface QuizQuestion {
  id: string;
  question: string;
  options: { text: string; value: string }[];
}

interface QuizResult {
  package: string;
  price: string;
  automations: string[];
  timeline: string;
  savings: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    id: "workType",
    question: "What type of work eats most of your time?",
    options: [
      { text: "Customer inquiries & support tickets", value: "support" },
      { text: "Data entry & spreadsheet work", value: "data" },
      { text: "Invoice, receipts & document handling", value: "documents" },
      { text: "Scheduling & appointment management", value: "scheduling" },
      { text: "Email responses & follow-ups", value: "email" },
      { text: "Inventory & order processing", value: "inventory" },
      { text: "Report generation & analytics", value: "reports" },
      { text: "Lead qualification & CRM updates", value: "crm" },
      { text: "Multiple of these", value: "multiple" },
    ]
  },
  {
    id: "currentHandle",
    question: "How's this work currently handled?",
    options: [
      { text: "1-2 people doing it manually", value: "small-manual" },
      { text: "3-5 people across departments", value: "medium-team" },
      { text: "Entire team spending partial time", value: "large-team" },
      { text: "Outsourced or contractors", value: "outsourced" },
      { text: "Piling up - can't keep up", value: "backlog" },
      { text: "Mix of tools and manual work", value: "hybrid" },
    ]
  },
  {
    id: "urgency",
    question: "When do you need this fixed?",
    options: [
      { text: "ASAP - it's urgent", value: "urgent" },
      { text: "Within 2 weeks", value: "fast" },
      { text: "Within a month", value: "standard" },
      { text: "Planning for next quarter", value: "planned" },
    ]
  },
  {
    id: "budget",
    question: "What's your monthly budget to fix this?",
    options: [
      { text: "Under $500", value: "micro" },
      { text: "$500 - $1,500", value: "starter" },
      { text: "$1,500 - $4,000", value: "growth" },
      { text: "$4,000 - $8,000", value: "scale" },
      { text: "$8,000+", value: "enterprise" },
      { text: "Depends on ROI", value: "flexible" },
    ]
  }
];

const getQuizResult = (answers: Record<string, string>): QuizResult => {
  // Simplified result logic - in reality this would be more sophisticated
  if (answers.workType === "inventory" || answers.workType === "multiple") {
    return {
      package: "Order Processing Package",
      price: "$2,500/month",
      automations: [
        "Order confirmation & tracking emails",
        "Inventory sync across channels",
        "Customer service chatbot",
        "Return/refund processing"
      ],
      timeline: "Week 1: Emails live, Week 2: Inventory, Week 3: Full system",
      savings: "32 hours/week = $5,100/month value"
    };
  } else if (answers.workType === "scheduling" || answers.workType === "support") {
    return {
      package: "Client Operations Package",
      price: "$2,000/month",
      automations: [
        "Client onboarding workflow",
        "Invoice & payment processing",
        "Project status updates",
        "Automated follow-ups"
      ],
      timeline: "Week 1: Onboarding, Week 2: Invoicing, Week 3: Full automation",
      savings: "28 hours/week = $4,500/month value"
    };
  } else {
    return {
      package: "Custom Automation Package",
      price: "$3,500/month",
      automations: [
        "Custom workflow automation",
        "Data processing pipeline",
        "Intelligent routing system",
        "Performance analytics dashboard"
      ],
      timeline: "Week 1: Core system, Week 2: Integrations, Week 3: Optimization",
      savings: "40+ hours/week = $6,400/month value"
    };
  }
};

export function InteractiveQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string>("");

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleAnswer = (value: string) => {
    const question = quizQuestions[currentQuestion];
    setAnswers(prev => ({ ...prev, [question.id]: value }));
    setSelectedOption(value);
    
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedOption("");
      } else {
        setShowResult(true);
      }
    }, 300);
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setSelectedOption("");
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
    setSelectedOption("");
  };

  if (showResult) {
    const result = getQuizResult(answers);
    
    return (
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800">
        <div className="max-w-4xl mx-auto px-6">
          {/* Result Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-neon to-neon/80 rounded-full mb-6">
              <CheckCircle className="w-10 h-10 text-black" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">
              Your Personalized Plan
            </h2>
            <p className="text-xl text-gray-light max-w-2xl mx-auto">
              Based on your answers, here's the perfect automation solution for your business
            </p>
          </div>

          {/* Result Card */}
          <Card className="p-8 md:p-12 border-2 border-neon/30 bg-gradient-to-br from-gray-dark/95 to-black/95 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            {/* Package Header */}
            <div className="text-center mb-10 pb-8 border-b border-border">
              <div className="inline-flex items-center px-4 py-2 bg-neon/20 text-neon rounded-full text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4 mr-2" />
                Recommended Package
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">
                {result.package}
              </h3>
              <div className="text-4xl md:text-5xl font-bold text-neon mb-2">
                {result.price}
              </div>
              <p className="text-gray-light">Complete automation solution</p>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-10 mb-10">
              {/* Automations */}
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-neon rounded-lg flex items-center justify-center mr-3">
                    <CheckCircle className="w-5 h-5 text-black" />
                  </div>
                  <h4 className="text-xl font-semibold text-white">What's Included</h4>
                </div>
                <div className="space-y-3">
                  {result.automations.map((automation, index) => (
                    <div 
                      key={index} 
                      className="flex items-start p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-200"
                    >
                      <div className="w-2 h-2 bg-neon rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-white font-medium">{automation}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline & ROI */}
              <div className="space-y-8">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-white">Timeline</h4>
                  </div>
                  <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-400/30">
                    <p className="text-gray-light">{result.timeline}</p>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-white">ROI Impact</h4>
                  </div>
                  <div className="p-4 bg-green-500/10 rounded-lg border border-green-400/30">
                    <p className="text-green-400 font-bold text-xl mb-1">{result.savings}</p>
                    <p className="text-green-300">Estimated monthly savings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="neon" size="lg" className="text-lg px-8 py-6 group">
                Start My Automation
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="neon-outline" 
                size="lg" 
                onClick={resetQuiz}
                className="text-lg px-8 py-6"
              >
                Take Quiz Again
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="max-w-4xl mx-auto px-6">
        {/* Quiz Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 bg-neon/20 text-neon rounded-full text-sm font-semibold mb-8">
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Business Assessment
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-heading">
            Find Your Perfect <br />
            <span className="text-neon">Automation Solution</span>
          </h1>
          
          <p className="text-xl text-gray-light max-w-3xl mx-auto mb-8">
            Answer 4 quick questions and get a personalized automation plan with exact pricing, timeline, and ROI projections
          </p>
          
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-light">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-neon" />
              2 minutes to complete
            </div>
            <div className="w-1 h-1 bg-gray-light rounded-full" />
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-neon" />
              Instant results
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-neon rounded-full flex items-center justify-center text-black font-bold text-lg">
                {currentQuestion + 1}
              </div>
              <div>
                <div className="text-lg font-semibold text-white">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </div>
                <div className="text-sm text-gray-light">
                  {Math.round(progress)}% complete
                </div>
              </div>
            </div>
            
            {currentQuestion > 0 && (
              <Button 
                variant="ghost" 
                onClick={goBack}
                className="text-gray-light hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
          </div>
          
          {/* Custom Progress Bar */}
          <div className="relative">
            {/* Background track */}
            <div className="w-full h-6 bg-gray-dark/50 rounded-full border border-white/10 overflow-hidden backdrop-blur-sm">
              {/* Progress fill */}
              <div 
                className="h-full bg-gradient-to-r from-neon via-green-400 to-cyan-400 rounded-full relative overflow-hidden transition-all duration-1000 ease-out"
                style={{ width: `${progress}%` }}
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                {/* Glow effect */}
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
            
            {/* Step markers */}
            <div className="absolute top-0 left-0 w-full h-6 flex justify-between items-center px-1">
              {quizQuestions.map((_, index) => (
                <div 
                  key={index}
                  className={`
                    w-4 h-4 rounded-full border-2 transition-all duration-500 z-10
                    ${index <= currentQuestion 
                      ? 'bg-white border-neon shadow-lg shadow-neon/50 scale-110' 
                      : 'bg-gray-dark border-white/30'
                    }
                  `}
                />
              ))}
            </div>
            
            {/* Progress percentage display */}
            <div className="absolute -top-8 left-0 w-full">
              <div 
                className="bg-neon text-black px-3 py-1 rounded-full text-sm font-bold transition-all duration-1000 ease-out inline-block"
                style={{ marginLeft: `calc(${progress}% - 24px)` }}
              >
                {Math.round(progress)}%
              </div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-8 md:p-12 border-2 border-neon/30 bg-gradient-to-br from-gray-dark/95 to-black/95 backdrop-blur-xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center font-heading">
            {question.question}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option, index) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`
                  text-left p-6 rounded-xl border-2 transition-all duration-200 group
                  ${selectedOption === option.value 
                    ? 'border-neon bg-neon/10 scale-[1.02]' 
                    : 'border-white/20 hover:border-neon/50 hover:bg-white/5'
                  }
                `}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium text-lg group-hover:text-neon transition-colors">
                    {option.text}
                  </span>
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                    ${selectedOption === option.value 
                      ? 'border-neon bg-neon' 
                      : 'border-gray-light group-hover:border-neon'
                    }
                  `}>
                    {selectedOption === option.value && (
                      <div className="w-2 h-2 bg-black rounded-full" />
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}