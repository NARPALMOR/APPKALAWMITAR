import { MessageSquare, Brain, FileCheck, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Describe Your Situation",
    description: "Tell us what happened in your own words — via text or voice, in any supported language.",
  },
  {
    number: "02",
    icon: Brain,
    title: "AI Analyzes & Clarifies",
    description: "Our AI asks smart follow-up questions to understand your case better and classify it accurately.",
  },
  {
    number: "03",
    icon: FileCheck,
    title: "Get Guidance & Documents",
    description: "Receive relevant laws, remedies, procedures, and ready-to-use document drafts for your case.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Three Simple Steps to Legal Clarity
          </h2>
          <p className="text-muted-foreground">
            No legal jargon. No complicated forms. Just straightforward guidance.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection Lines (Desktop) */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-secondary via-accent to-primary" />

            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                {/* Step Number Circle */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-card border-2 border-border flex items-center justify-center shadow-soft">
                    <step.icon className="w-10 h-10 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full gradient-gold flex items-center justify-center text-sm font-bold text-foreground shadow-glow">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>

                {/* Arrow (Mobile) */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Example Flow */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="p-6 rounded-2xl bg-card border border-border shadow-soft">
            <h4 className="font-medium text-foreground mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-xs text-secondary">💬</span>
              Example Conversation
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <span className="text-muted-foreground shrink-0">You:</span>
                <p className="text-foreground">"My landlord is not returning my security deposit even after 6 months."</p>
              </div>
              <div className="flex gap-3">
                <span className="text-secondary shrink-0">AI:</span>
                <p className="text-muted-foreground">"I understand. Let me ask a few questions: 1) What city/state is the property in? 2) Do you have a rental agreement? 3) What was the deposit amount?"</p>
              </div>
              <div className="flex gap-3">
                <span className="text-muted-foreground shrink-0">You:</span>
                <p className="text-foreground">"Delhi, yes I have the agreement, and deposit was ₹50,000."</p>
              </div>
              <div className="flex gap-3">
                <span className="text-secondary shrink-0">AI:</span>
                <p className="text-muted-foreground">"Based on the Delhi Rent Control Act and your situation, here are your options: 1) Send a legal notice... 2) File in Rent Authority... [Shows relevant sections and draft notice]"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
