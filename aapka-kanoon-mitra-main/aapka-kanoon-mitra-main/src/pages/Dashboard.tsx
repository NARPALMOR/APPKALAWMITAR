import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  FileText, Clock, CheckCircle2, AlertCircle, Plus, 
  ChevronRight, Scale, Download, Trash2, MoreVertical
} from "lucide-react";

const cases = [
  {
    id: "1",
    title: "Employment Salary Dispute",
    category: "Employment",
    status: "in-progress",
    date: "Dec 15, 2024",
    description: "Unpaid salary for 3 months from private company",
  },
  {
    id: "2",
    title: "Consumer Complaint - Defective Product",
    category: "Consumer",
    status: "completed",
    date: "Dec 10, 2024",
    description: "Mobile phone replacement issue with e-commerce seller",
  },
  {
    id: "3",
    title: "Property Tenant Dispute",
    category: "Property",
    status: "pending",
    date: "Dec 5, 2024",
    description: "Security deposit not returned by landlord",
  },
];

const documents = [
  { id: "1", name: "Legal Notice - Salary.pdf", type: "legal-notice", date: "Dec 15, 2024" },
  { id: "2", name: "Consumer Complaint Draft.docx", type: "consumer-complaint", date: "Dec 10, 2024" },
  { id: "3", name: "FIR Draft - Fraud.pdf", type: "fir", date: "Dec 8, 2024" },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-accent/10 text-accent">
          <CheckCircle2 className="w-3 h-3" />
          Completed
        </span>
      );
    case "in-progress":
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-secondary/20 text-secondary">
          <Clock className="w-3 h-3" />
          In Progress
        </span>
      );
    case "pending":
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-muted text-muted-foreground">
          <AlertCircle className="w-3 h-3" />
          Pending Review
        </span>
      );
    default:
      return null;
  }
};

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">My Dashboard</h1>
              <p className="text-muted-foreground">Manage your cases, documents, and legal resources</p>
            </div>
            <Link to="/case-intake">
              <Button variant="hero">
                <Plus className="w-5 h-5" />
                New Case
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-card border border-border shadow-soft">
              <p className="text-2xl font-bold text-foreground">3</p>
              <p className="text-sm text-muted-foreground">Total Cases</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border shadow-soft">
              <p className="text-2xl font-bold text-secondary">1</p>
              <p className="text-sm text-muted-foreground">In Progress</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border shadow-soft">
              <p className="text-2xl font-bold text-accent">1</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border shadow-soft">
              <p className="text-2xl font-bold text-foreground">3</p>
              <p className="text-sm text-muted-foreground">Documents</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cases */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg text-foreground flex items-center gap-2">
                  <Scale className="w-5 h-5 text-primary" />
                  My Cases
                </h2>
                <Button variant="ghost" size="sm">
                  View All
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-4">
                {cases.map((caseItem) => (
                  <div
                    key={caseItem.id}
                    className="p-4 rounded-xl bg-card border border-border shadow-soft hover:shadow-elevated transition-all group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {caseItem.title}
                          </h3>
                          {getStatusBadge(caseItem.status)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{caseItem.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="px-2 py-0.5 rounded-full bg-muted">{caseItem.category}</span>
                          <span>{caseItem.date}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg text-foreground flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Saved Documents
                </h2>
              </div>

              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-lg bg-card border border-border hover:shadow-soft transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.date}</p>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/documents" className="block mt-4">
                <Button variant="outline" className="w-full">
                  <Plus className="w-4 h-4" />
                  Create New Document
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-12 p-6 rounded-2xl bg-muted/30 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="flex flex-wrap gap-3">
              <Link to="/case-intake">
                <Button variant="default">Submit New Case</Button>
              </Link>
              <Link to="/documents">
                <Button variant="outline">Generate Document</Button>
              </Link>
              <Link to="/learn">
                <Button variant="outline">Learn About Law</Button>
              </Link>
              <Button variant="ghost">Contact Pro Bono Lawyer</Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
