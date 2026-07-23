import React from 'react';
import { School, Users, Trophy, IndianRupee, Layers } from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const stats = [
    {
      icon: School,
      value: '50+',
      label: 'Schools Participating',
      detail: 'Across CBSE, ICSE & State Boards',
    },
    {
      icon: Users,
      value: '100+',
      label: 'Innovation Teams',
      detail: '2 to 4 Students per Team',
    },
    {
      icon: Layers,
      value: '300+',
      label: 'Student Innovators',
      detail: 'Classes X, XI & XII',
    },
    {
      icon: IndianRupee,
      value: '₹10,000',
      label: 'Total Cash Prize',
      detail: 'Plus Special Recognition Awards',
    },
  ];

  return (
    <section className="py-12 bg-background border-y border-border font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-card border border-border hover:border-primary transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-1 font-mono">
                  {stat.value}
                </h3>
                <p className="text-sm font-semibold text-foreground">{stat.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
