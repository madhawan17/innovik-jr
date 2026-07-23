import React from 'react';
import { MapPin, Phone, Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenRegister: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenRegister }) => {
  return (
    <footer id="contact" className="bg-card border-t border-border relative overflow-hidden text-foreground font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center shadow">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg tracking-tight">INNOVIK JUNIOR HACKATHON 2026</h3>
                <p className="text-xs text-muted-foreground">Vikrant Group of Institutions, Indore</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Future Innovators Challenge — Exclusively designed for school students of Classes X, XI, and XII across CBSE, ICSE, and State Boards.
            </p>
            <div className="p-3.5 bg-primary/10 border border-primary/30 inline-block text-xs font-bold text-primary">
              Parallel Event with INNOVIK 6.0 International Hackathon 2026
            </div>
          </div>

          {/* Col 2: Event Venue */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Event Venue</h4>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong>Centre of Excellence</strong><br />
                  Vikrant Group of Institutions<br />
                  AB Road, Behind Malwa County, Indore, Madhya Pradesh
                </span>
              </div>
            </div>
          </div>

          {/* Col 3: Coordinator Contact Card */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Event Coordinator</h4>
            <div className="p-4 bg-background border border-border space-y-2">
              <h5 className="text-sm font-bold text-foreground">Dr. Sanmati Kumar Jain</h5>
              <p className="text-xs text-muted-foreground">
                Head, Department of Computer Science & Engineering<br />
                Vikrant Group of Institutions, Indore
              </p>
              <div className="pt-2 flex flex-col gap-1.5 text-xs font-mono">
                <a
                  href="tel:9926465107"
                  className="flex items-center gap-2 text-primary hover:underline font-bold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 9926465107</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 INNOVIK Junior Hackathon • Vikrant Group of Institutions, Indore. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={onOpenRegister} className="text-primary font-bold hover:underline">
              Free Registration
            </button>
            <span>•</span>
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <span>•</span>
            <a href="#problems" className="hover:text-foreground transition-colors">15 Tracks</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
