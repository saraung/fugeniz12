import { Mail, MapPin, Phone, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border" id="contact">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl tracking-wider mb-4">
              FUGINEZ<span className="text-primary">12</span>
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              The 12th edition of our legendary college tech festival.
              Three days of innovation, competition, and celebration.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl tracking-wider mb-4">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/events" className="hover:text-primary transition-colors">Events</a></li>
              <li><a href="/#schedule" className="hover:text-primary transition-colors">Schedule</a></li>
              <li><a href="/#sponsors" className="hover:text-primary transition-colors">Sponsors</a></li>
              <li><a href="/#faq" className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl tracking-wider mb-4">CONTACT US</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:fuginez@college.edu" className="hover:text-primary transition-colors">
                  fuginez@college.edu
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>College Campus, City, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="marquee-border mt-12 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 Fuginez12. All rights reserved. Made with 🎬 by the Fuginez Team.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
