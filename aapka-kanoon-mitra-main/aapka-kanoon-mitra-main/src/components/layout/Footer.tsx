import { Link } from "react-router-dom";
import { Scale, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Legal Disclaimer Banner */}
      <div className="bg-secondary/20 border-b border-primary-foreground/10">
        <div className="container mx-auto px-4 py-4">
          <p className="text-sm text-center text-primary-foreground/80">
            ⚖️ <strong>Important Disclaimer:</strong> NyayaSahay is an AI-powered legal information platform. 
            It does NOT provide legal advice and is NOT a substitute for a licensed advocate. 
            Always consult a qualified lawyer for legal matters.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-lg">NyayaSahay</span>
                <p className="text-xs text-primary-foreground/60">न्याय सहाय</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70">
              Empowering Indian citizens with accessible legal information and guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/case-intake" className="hover:text-primary-foreground transition-colors">Submit a Case</Link></li>
              <li><Link to="/documents" className="hover:text-primary-foreground transition-colors">Draft Documents</Link></li>
              <li><Link to="/learn" className="hover:text-primary-foreground transition-colors">Legal Education</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-foreground transition-colors">My Dashboard</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a href="https://ecourts.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors flex items-center gap-1">
                  eCourts India <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://nalsa.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors flex items-center gap-1">
                  Legal Aid (NALSA) <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://consumerhelpline.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors flex items-center gap-1">
                  Consumer Helpline <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                support@nyayasahay.in
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                1800-XXX-XXXX (Toll Free)
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                New Delhi, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-primary-foreground/60 text-center md:text-left">
            <p>© 2024 NyayaSahay. All rights reserved.</p>
            <p className="mt-1">Developed by <span className="text-secondary font-medium">Aakash Kumar Jha</span></p>
          </div>
          <div className="flex gap-6 text-sm text-primary-foreground/60">
            <Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
            <Link to="/disclaimer" className="hover:text-primary-foreground transition-colors">Legal Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
