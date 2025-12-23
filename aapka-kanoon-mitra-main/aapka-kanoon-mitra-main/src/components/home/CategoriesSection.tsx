import { Link } from "react-router-dom";
import { 
  Gavel, 
  Building, 
  ShoppingCart, 
  Heart, 
  Home, 
  Briefcase, 
  Shield,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  {
    id: "criminal",
    icon: Gavel,
    title: "Criminal",
    description: "Theft, assault, fraud, cheating, cybercrime and more",
    examples: ["FIR filing", "Bail applications", "Police complaint"],
    className: "category-criminal border-l-4",
  },
  {
    id: "civil",
    icon: Building,
    title: "Civil",
    description: "Contract disputes, money recovery, property matters",
    examples: ["Money recovery suit", "Specific performance", "Injunctions"],
    className: "category-civil border-l-4",
  },
  {
    id: "consumer",
    icon: ShoppingCart,
    title: "Consumer",
    description: "Defective products, service issues, refunds",
    examples: ["Consumer forum complaint", "Product returns", "Service deficiency"],
    className: "category-consumer border-l-4",
  },
  {
    id: "family",
    icon: Heart,
    title: "Family",
    description: "Divorce, custody, maintenance, domestic violence",
    examples: ["Divorce petition", "Custody rights", "Maintenance claims"],
    className: "category-family border-l-4",
  },
  {
    id: "property",
    icon: Home,
    title: "Property",
    description: "Land disputes, registration, tenancy issues",
    examples: ["Property transfer", "Tenant eviction", "Title disputes"],
    className: "category-property border-l-4",
  },
  {
    id: "employment",
    icon: Briefcase,
    title: "Employment",
    description: "Wrongful termination, wages, workplace issues",
    examples: ["Wrongful termination", "Unpaid wages", "Harassment claims"],
    className: "category-employment border-l-4",
  },
  {
    id: "cyber",
    icon: Shield,
    title: "Cyber Crime",
    description: "Online fraud, hacking, social media crimes",
    examples: ["Online fraud", "Identity theft", "Cyber harassment"],
    className: "category-cyber border-l-4",
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">Legal Categories</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            What Type of Legal Issue Do You Have?
          </h2>
          <p className="text-muted-foreground">
            Select a category to explore relevant laws, remedies, and document templates.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/case-intake?category=${category.id}`}
              className={`group p-5 rounded-xl bg-card ${category.className} hover:shadow-elevated transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" 
                     style={{ backgroundColor: 'currentColor', opacity: 0.1 }}>
                  <category.icon className="w-5 h-5" style={{ color: 'inherit' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-current transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {category.examples.slice(0, 2).map((example) => (
                      <span key={example} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/case-intake">
            <Button variant="default" size="lg">
              Not sure? Let AI help classify your case
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
