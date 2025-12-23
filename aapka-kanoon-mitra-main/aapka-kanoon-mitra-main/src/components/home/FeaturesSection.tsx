import { 
  MessageSquare, 
  Scale, 
  FileText, 
  BookOpen, 
  Landmark, 
  Users,
  Mic,
  Globe
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Smart Case Intake",
    description: "Describe your legal situation via text or voice. Our AI asks intelligent follow-up questions to understand your case.",
    color: "bg-category-civil/10 text-category-civil",
  },
  {
    icon: Scale,
    title: "Law Reference Engine",
    description: "Get relevant IPC, BNS, CrPC sections and Constitutional articles mapped to your case — explained in simple terms.",
    color: "bg-category-criminal/10 text-category-criminal",
  },
  {
    icon: FileText,
    title: "Document Drafts",
    description: "Generate FIR drafts, legal notices, consumer complaints, and more. Download in Word or PDF format.",
    color: "bg-category-consumer/10 text-category-consumer",
  },
  {
    icon: BookOpen,
    title: "Legal Education",
    description: "'Explain like I'm 15' mode helps you understand complex legal terms and procedures in everyday language.",
    color: "bg-category-family/10 text-category-family",
  },
  {
    icon: Landmark,
    title: "Court Guidance",
    description: "Know which court or authority to approach, required documents, fees, and approximate timelines.",
    color: "bg-category-property/10 text-category-property",
  },
  {
    icon: Users,
    title: "Human Escalation",
    description: "Connect with pro bono lawyers, legal aid clinics, and NGOs when you need professional help.",
    color: "bg-category-employment/10 text-category-employment",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">Features</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Everything You Need to Understand the Law
          </h2>
          <p className="text-muted-foreground">
            From understanding your rights to preparing documents — NyayaSahay guides you through every step.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card border border-border hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Features Banner */}
        <div className="mt-16 p-8 rounded-2xl gradient-hero text-primary-foreground">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">Multilingual</p>
                  <p className="text-sm text-primary-foreground/70">English, Hindi, + Regional</p>
                </div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-primary-foreground/20" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">Voice Input</p>
                  <p className="text-sm text-primary-foreground/70">Speak your case</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 text-center md:text-right max-w-md">
              Designed for accessibility — helping rural users, students, and first-time litigants understand their rights.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
