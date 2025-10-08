import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#39FF14] to-emerald-400 flex items-center justify-center">
              <Phone className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold text-white font-heading">Cold Calling Agent</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("how-it-works")} className="text-white/80 hover:text-[#39FF14] transition-colors">
              How It Works
            </button>
            <button onClick={() => scrollToSection("features")} className="text-white/80 hover:text-[#39FF14] transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="text-white/80 hover:text-[#39FF14] transition-colors">
              Testimonials
            </button>
            <button onClick={() => scrollToSection("faq")} className="text-white/80 hover:text-[#39FF14] transition-colors">
              FAQ
            </button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button className="bg-[#39FF14] hover:bg-[#39FF14]/90 text-black font-semibold px-6 py-2 rounded-lg transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.5)]">
              Get Started Free
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <nav className="flex flex-col gap-4">
              <button onClick={() => scrollToSection("how-it-works")} className="text-white/80 hover:text-[#39FF14] transition-colors text-left">
                How It Works
              </button>
              <button onClick={() => scrollToSection("features")} className="text-white/80 hover:text-[#39FF14] transition-colors text-left">
                Features
              </button>
              <button onClick={() => scrollToSection("testimonials")} className="text-white/80 hover:text-[#39FF14] transition-colors text-left">
                Testimonials
              </button>
              <button onClick={() => scrollToSection("faq")} className="text-white/80 hover:text-[#39FF14] transition-colors text-left">
                FAQ
              </button>
              <Button className="bg-[#39FF14] hover:bg-[#39FF14]/90 text-black font-semibold px-6 py-2 rounded-lg w-full">
                Get Started Free
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
