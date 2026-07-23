import React from 'react';
import { Trophy, Award, Medal, Star, Sparkles, CheckCircle, Gift } from 'lucide-react';

export const PrizesSection: React.FC = () => {
  const cashPrizes = [
    {
      place: '1st Winner',
      amount: '₹5,000',
      badge: 'Gold Champion',
      icon: Trophy,
    },
    {
      place: '1st Runner-Up',
      amount: '₹3,000',
      badge: 'Silver Medalist',
      icon: Medal,
    },
    {
      place: '2nd Runner-Up',
      amount: '₹2,000',
      badge: 'Bronze Medalist',
      icon: Medal,
    },
  ];

  const specialAwards = [
    { title: 'Best Innovation Award', desc: 'For the most original and impactful technological concept.' },
    { title: 'Best Presentation Award', desc: 'For exceptional pitch clarity, slides, and Q&A delivery.' },
    { title: 'Young Innovator Award', desc: 'Recognizing outstanding junior student talent.' },
    { title: 'Jury Choice Award', desc: 'Special recognition chosen by expert evaluators.' },
  ];

  return (
    <section id="prizes" className="py-20 bg-background font-mono border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/30 text-primary text-xs uppercase">
            <Trophy className="w-3.5 h-3.5" />
            <span>Rewards & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Cash Prizes & Special Awards
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Total Cash Prize Worth <span className="font-extrabold text-primary">₹10,000</span> plus prestigious certificates and recognition for every participating school team.
          </p>
        </div>

        {/* Top 3 Cash Prizes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 items-stretch">
          {cashPrizes.map((prize, idx) => {
            const IconComp = prize.icon;
            return (
              <div
                key={idx}
                className="p-8 bg-card border border-border hover:border-primary transition-all duration-300 flex flex-col justify-between group shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-3 py-1 bg-background border border-border">
                      {prize.badge}
                    </span>
                    <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center shadow">
                      <IconComp className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-1">{prize.place}</h3>
                  <div className="flex items-baseline gap-1 my-4">
                    <span className="text-4xl sm:text-5xl font-extrabold text-primary">
                      {prize.amount}
                    </span>
                    <span className="text-xs text-muted-foreground font-semibold">Cash Prize</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span>Official Trophy + Excellence Certificate</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Special Awards & Participation Certificates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Special Category Awards */}
          <div className="lg:col-span-8 p-8 bg-card border border-border">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Gift className="w-5 h-5 text-primary" />
              <span>Special Recognition Awards</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {specialAwards.map((award, i) => (
                <div key={i} className="p-4 bg-background border border-border hover:border-primary transition-colors">
                  <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                    <Star className="w-4 h-4 text-primary" />
                    <span>{award.title}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{award.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* E-Certificate Banner */}
          <div className="lg:col-span-4 p-8 bg-card border border-border flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/30">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-foreground mb-2">
                100% Certificate Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                Every participating school student and mentor teacher will be awarded an official E-Certificate / Certificate of Participation from Vikrant Group of Institutions.
              </p>
            </div>

            <div className="flex items-center gap-2 p-3 bg-background border border-border text-primary text-xs font-semibold">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Valid for Academic Portfolios & Resumes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
