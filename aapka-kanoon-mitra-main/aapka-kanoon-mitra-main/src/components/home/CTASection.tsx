import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M20%2020h20v20H20zM0%200h20v20H0z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Don't Let Legal Confusion Stop You From Getting Justice
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Whether it's understanding your rights or preparing legal documents, 
            NyayaSahay is here to help you take the first step with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/case-intake">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                Start Your Case Now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="glass" size="xl" className="text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/10">
              <Phone className="w-5 h-5" />
              Talk to Support
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-primary-foreground/10">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-secondary">50K+</p>
              <p className="text-sm text-primary-foreground/70">Cases Analyzed</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-secondary">15+</p>
              <p className="text-sm text-primary-foreground/70">Languages</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-secondary">500+</p>
              <p className="text-sm text-primary-foreground/70">Law Sections</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-secondary">4.8★</p>
              <p className="text-sm text-primary-foreground/70">User Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
