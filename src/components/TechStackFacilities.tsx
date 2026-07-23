import React from 'react';
import {
  Wifi,
  Monitor,
  UserCheck,
  Wrench,
  Utensils,
  Award,
  Presentation,
  Trophy,
  Code2,
  Cpu,
  Smartphone,
  Layout,
  Layers,
  Sparkles,
} from 'lucide-react';

export const TechStackFacilities: React.FC = () => {
  const technologies = [
    { name: 'Artificial Intelligence (AI)', icon: Cpu },
    { name: 'Machine Learning', icon: Layers },
    { name: 'Robotics', icon: Code2 },
    { name: 'Internet of Things (IoT)', icon: Cpu },
    { name: 'Python', icon: Code2 },
    { name: 'Scratch', icon: Layout },
    { name: 'MIT App Inventor', icon: Smartphone },
    { name: 'Arduino', icon: Cpu },
    { name: 'Web Development', icon: Layout },
    { name: 'Mobile App Dev', icon: Smartphone },
    { name: 'UI/UX Design', icon: Layout },
    { name: 'Canva & Figma', icon: Layout },
  ];

  const facilities = [
    { title: 'High-Speed Wi-Fi', desc: 'Seamless internet connectivity throughout the venue.', icon: Wifi },
    { title: 'Dedicated Workspace', desc: 'Spacious desk setup for your team prototype building.', icon: Monitor },
    { title: 'Expert Mentors', desc: 'Guidance from CSE faculty & industry specialists.', icon: UserCheck },
    { title: 'Technical Assistance', desc: 'On-spot hardware & software troubleshooting support.', icon: Wrench },
    { title: 'Lunch & Refreshments', desc: 'Complimentary meals and snacks for all participants.', icon: Utensils },
    { title: 'Project Exhibition Area', desc: 'Dedicated booths to demonstrate prototypes to jury.', icon: Presentation },
    { title: 'Certificates for All', desc: 'Official participation certificates awarded to all.', icon: Award },
    { title: 'Grand Prize Ceremony', desc: 'Awards and cash prize presentation at closing.', icon: Trophy },
  ];

  return (
    <section className="py-20 bg-background font-mono border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Suggested Tech Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/30 text-primary text-xs uppercase">
            <Code2 className="w-3.5 h-3.5" />
            <span>Allowed Tech & Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Build With Any Tool You Love
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            From block coding in Scratch to Python AI models, IoT microcontrollers, or physical working models — all creative approaches are welcome!
          </p>
        </div>

        {/* Tech Badges Grid */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-20 max-w-4xl mx-auto">
          {technologies.map((tech, idx) => {
            const IconComp = tech.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2 px-4 py-2.5 bg-card border border-border text-foreground text-xs sm:text-sm font-semibold hover:border-primary transition-all group"
              >
                <IconComp className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>

        {/* Facilities Provided Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/30 text-primary text-xs uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>On-Site Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Comprehensive Facilities Provided
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Everything your school team needs to focus 100% on innovation during the 1-day hackathon.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((fac, i) => {
            const IconComp = fac.icon;
            return (
              <div
                key={i}
                className="p-6 bg-card border border-border hover:border-primary transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors border border-primary/20">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">{fac.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{fac.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
