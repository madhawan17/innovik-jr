import React from 'react';
import { Clock, CheckSquare, CheckCircle2 } from 'lucide-react';

export const DeliverablesSchedule: React.FC = () => {
  const scheduleItems = [
    { time: '09:00 AM – 09:30 AM', title: 'Reporting & Welcome Desk', desc: 'Arrival at Centre of Excellence, team badge collection, and kit distribution.' },
    { time: '09:30 AM – 10:00 AM', title: 'Grand Inauguration & Briefing', desc: 'Keynote address by dignitaries and event orientation rules.' },
    { time: '10:00 AM – 01:00 PM', title: 'Hacking & Prototype Sprint', desc: '3-hour intensive development session with round-the-table mentor guidance.' },
    { time: '01:00 PM – 01:45 PM', title: 'Networking Lunch', desc: 'Complimentary buffet lunch provided for all school participants and teachers.' },
    { time: '01:45 PM – 03:00 PM', title: 'Final Refinements & Slides Submission', desc: 'Finalizing prototype build and uploading max 5-slide pitch deck.' },
    { time: '03:00 PM – 03:45 PM', title: 'Jury Evaluation & Exhibition', desc: 'Live demonstration of prototypes to expert panel judges.' },
    { time: '03:45 PM – 04:00 PM', title: 'Valedictory & Prize Distribution', desc: 'Announcement of ₹10,000 cash prizes, trophies, and certificate ceremony.' },
  ];

  const deliverables = [
    { title: 'Project Title & Selected Track', desc: 'Clear title and problem statement code.' },
    { title: 'Working Prototype / Model', desc: 'Software app, web demo, IoT device, or physical model.' },
    { title: '5-Slide Presentation Deck', desc: 'Max 5 slides explaining problem, solution, & tech stack.' },
    { title: 'Innovation Highlights & Future Scope', desc: 'Unique selling points and real-world scalability.' },
  ];

  return (
    <section id="schedule" className="py-20 bg-background font-mono border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Event Schedule Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/30 text-primary text-xs uppercase mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>15 September 2026 Timeline</span>
              </div>
              <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
                Event Schedule (1-Day Sprint)
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                A structured 7-hour event packed with innovation, mentoring, lunch, and rewards.
              </p>
            </div>

            {/* Timeline Item List */}
            <div className="relative pl-6 border-l-2 border-primary/40 space-y-6">
              {scheduleItems.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline node icon */}
                  <div className="absolute -left-[31px] top-1 w-4 h-4 bg-primary border-4 border-background group-hover:scale-125 transition-transform" />
                  
                  <div className="p-4 bg-card border border-border hover:border-primary transition-colors">
                    <span className="text-xs font-bold text-primary">{item.time}</span>
                    <h3 className="text-base font-bold text-foreground mt-0.5">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Deliverables Checklist */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-card border border-border space-y-6">
              <div>
                <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center mb-4 border border-primary/20">
                  <CheckSquare className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Submission Deliverables
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  What each participating team needs to submit for jury evaluation.
                </p>
              </div>

              <div className="space-y-4">
                {deliverables.map((del, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 bg-background border border-border">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-foreground">{del.title}</h4>
                      <p className="text-[11px] text-muted-foreground">{del.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-muted border border-border text-xs text-muted-foreground">
                <span className="font-bold text-primary block mb-1">Presentation Format:</span>
                Maximum 5 slides covering Problem Statement, Solution Architecture, Tech Stack, Live Demo, & Team Roles.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
