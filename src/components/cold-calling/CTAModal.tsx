import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface CTAModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CTAModal({ isOpen, onClose }: CTAModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Success state
    toast({
      title: "Success!",
      description: "We'll be in touch within 24 hours.",
    });
    
    onClose();
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-gray-900 border border-white/10 rounded-2xl p-8 max-w-md w-full relative shadow-[0_0_50px_rgba(57,255,20,0.2)]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold font-heading text-white mb-2">
          Get Your Free Strategy Session
        </h2>
        <p className="text-gray-400 mb-6">
          Let's discuss how AI automation can transform your sales process.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              placeholder="Your Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-black border-white/20 text-white placeholder:text-gray-500"
              required
            />
          </div>
          <div>
            <Input
              type="email"
              placeholder="Email Address *"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-black border-white/20 text-white placeholder:text-gray-500"
              required
            />
          </div>
          <div>
            <Input
              placeholder="Company Name"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="bg-black border-white/20 text-white placeholder:text-gray-500"
            />
          </div>
          <div>
            <Textarea
              placeholder="Tell us about your sales challenges..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-black border-white/20 text-white placeholder:text-gray-500 min-h-[100px]"
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-[#39FF14] hover:bg-[#39FF14]/90 text-black font-semibold py-6 rounded-lg transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.5)]"
          >
            Schedule My Free Session
          </Button>
        </form>
      </div>
    </div>
  );
}
