import { Link } from "react-router-dom";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Linkedin, 
  Instagram, 
  ArrowUpRight,
  Download
} from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/team" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Dental Laboratory", href: "/services#lab" },
    { name: "Clinical Care", href: "/services#clinic" },
    { name: "Technology Solutions", href: "/services#tech" },
    { name: "Projects", href: "/projects" },
  ],
  resources: [
    { name: "Investor Materials", href: "#" },
    { name: "Case Studies", href: "/blog" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-xl">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-tight text-secondary-foreground">
                  Sanora India
                </span>
                <span className="text-xs text-secondary-foreground/60 leading-tight">Pvt. Ltd.</span>
              </div>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-6 max-w-sm">
              Bridging 32 years of clinical excellence with future-driven AI solutions. 
              Your trusted partner in precision dentistry and innovative fintech.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Green Park, New Delhi, India</span>
              </a>
              <a 
                href="tel:+911234567890"
                className="flex items-center gap-3 text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 123 456 7890</span>
              </a>
              <a 
                href="mailto:info@sanoraindia.com"
                className="flex items-center gap-3 text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@sanoraindia.com</span>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-secondary-foreground/70 hover:text-primary transition-colors inline-flex items-center gap-1"
                  >
                    {link.name}
                    {link.name === "Investor Materials" && <Download className="w-3 h-3" />}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="font-heading font-semibold text-sm mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-secondary-foreground/60">
              © {currentYear} Sanora India Pvt. Ltd. All rights reserved. MSME Registered.
            </p>
            <div className="flex items-center gap-2 text-sm text-secondary-foreground/60">
              <span>Made with precision in</span>
              <span className="text-gold">🇮🇳 India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
