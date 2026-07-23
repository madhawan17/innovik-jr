import React from 'react';
import { Lightbulb, Target, CheckCircle2, UserCheck, Sparkles, Compass } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const objectives = [
    { title: 'Promote Innovation', desc: 'Transform creative ideas into real-world technological solutions.' },
    { title: 'Problem Solving', desc: 'Sharpen critical thinking & practical engineering capabilities.' },
    { title: 'STEM Education', desc: 'Hands-on exposure to AI, IoT, Robotics, Coding & Hardware.' },
    { title: 'Entrepreneurship', desc: 'Inspire young minds towards startup culture & research mindset.' },
    { title: 'Teamwork & Leadership', desc: 'Collaborate in groups of 2 to 4 to pitch and build prototypes.' },
    { title: 'National Platform', desc: 'Experience the electric atmosphere alongside INNOVIK 6.0 International Hackathon.' },
  ];

  const eligibility = [
    'Open exclusively for School Students',
    'Eligible Classes: X, XI & XII',
    'CBSE, ICSE & State Board Schools',
    'Team Size: 2 to 4 Students per team',
    'One School Teacher / Mentor (Optional)',
    '100% Free Registration — No Entry Fee',
  ];

  return (
    <section id="about" className="py-20 bg-background font-mono border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/30 text-primary text-xs uppercase">
            <Compass className="w-3.5 h-3.5" />
            <span>Discover INNOVIK Junior</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Nurturing Tomorrow's Tech Leaders Today
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            INNOVIK Junior Hackathon 2026 is a flagship one-day innovation challenge hosted at the state-of-the-art
            Centre of Excellence, Vikrant Group of Institutions, Indore alongside INNOVIK 6.0 — International Hackathon 2026.
          </p>
        </div>

        {/* Content Grid: About + Eligibility */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          {/* Main About Card */}
          <div className="lg:col-span-7 p-8 bg-card border border-border flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                What is INNOVIK Junior Hackathon?
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                This event provides young innovators with a premier platform to convert creative concepts into working prototypes,
                software apps, hardware models, or AI solutions under expert mentorship from industry and academia leaders.
              </p>
              <div className="p-4 bg-muted border border-border mb-6">
                <p className="text-xs sm:text-sm font-semibold text-primary flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  International Hackathon Atmosphere
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Organized in parallel with INNOVIK 6.0 International Hackathon, giving school participants firsthand exposure to global tech standards.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span>Date: 15 Sept 2026</span>
              <span>Indore, Madhya Pradesh</span>
            </div>
          </div>

          {/* Eligibility Card */}
          <div className="lg:col-span-5 p-8 bg-card border border-border flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-accent/20 border border-accent/40 flex items-center justify-center mb-6">
                <UserCheck className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Eligibility Guidelines
              </h3>
              <ul className="space-y-3 mb-6">
                {eligibility.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-foreground font-medium">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-background border border-border text-center">
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Registration Fee</span>
              <p className="text-xl font-extrabold text-foreground mt-0.5">₹0 (FREE)</p>
            </div>
          </div>
        </div>

        {/* Objectives Section Grid */}
        <div id="objectives" className="pt-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight flex items-center justify-center gap-2">
              <Target className="w-6 h-6 text-primary" />
              <span>Core Event Objectives</span>
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2">
              Designed to equip school students with 21st-century problem-solving capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj, i) => (
              <div
                key={i}
                className="p-6 bg-card border border-border hover:border-primary transition-all duration-300 group"
              >
                <div className="w-8 h-8 bg-primary/10 text-primary font-bold text-sm flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  0{i + 1}
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {obj.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {obj.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
