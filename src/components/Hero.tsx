import React from 'react';
import { Calendar, Clock, MapPin, Award, ShieldCheck, ArrowRight, Sparkles, School } from 'lucide-react';

interface HeroProps {
  onOpenRegister: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegister }) => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-background">
      {/* Background Grid & Glow Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-accent/20 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center font-mono">
        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-card border border-border shadow mb-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-foreground">
            Exclusively for School Students <span className="text-primary font-bold">(Class X, XI & XII)</span>
          </span>
        </div>

        {/* Main Title Header */}
        <div className="space-y-4 mb-8">
          <p className="text-xs sm:text-sm font-mono tracking-widest text-primary uppercase font-bold">
            Vikrant Group of Institutions, Indore Presents
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            INNOVIK JUNIOR <br className="hidden sm:block" />
            <span className="text-primary">
              HACKATHON 2026
            </span>
          </h1>
          <p className="text-lg sm:text-2xl font-bold text-foreground max-w-2xl mx-auto">
            Future Innovators Challenge
          </p>
          <blockquote className="italic text-muted-foreground text-sm sm:text-base font-serif">
            &ldquo;Young Minds. Bold Ideas. Bright Future.&rdquo;
          </blockquote>
        </div>

        {/* Event Quick Info Banner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10 text-left">
          <div className="flex items-center gap-3 p-4 bg-card border border-border min-w-0">
            <div className="p-2.5 bg-primary/10 text-primary shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] text-muted-foreground uppercase font-mono tracking-wider font-semibold">Date</p>
              <p className="text-xs sm:text-sm font-bold text-foreground truncate">15 September 2026</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-card border border-border min-w-0">
            <div className="p-2.5 bg-primary/10 text-primary shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] text-muted-foreground uppercase font-mono tracking-wider font-semibold">Time</p>
              <p className="text-xs sm:text-sm font-bold text-foreground truncate">09:00 AM – 04:00 PM</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-card border border-border min-w-0">
            <div className="p-2.5 bg-primary/10 text-primary shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] text-muted-foreground uppercase font-mono tracking-wider font-semibold">Venue</p>
              <p className="text-xs sm:text-sm font-bold text-foreground leading-tight">Centre of Excellence, VGI</p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={onOpenRegister}
            className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-bold text-sm sm:text-base border border-primary hover:bg-ring transition-all flex items-center justify-center gap-2 group shadow-lg"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Register Your Team (Free)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#problems"
            className="w-full sm:w-auto px-7 py-4 bg-card border border-border text-foreground font-semibold text-sm sm:text-base hover:bg-muted transition-all flex items-center justify-center gap-2"
          >
            <span>Explore 15 Problem Statements</span>
          </a>
        </div>

        {/* Highlighting Tag Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-card border border-border">
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            <span>100% Free Registration</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-card border border-border">
            <Award className="w-3.5 h-3.5 text-primary" />
            <span>Cash Prizes Worth ₹10,000</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-card border border-border">
            <School className="w-3.5 h-3.5 text-primary" />
            <span>CBSE, ICSE & State Boards</span>
          </div>
        </div>
      </div>
    </section>
  );
};
