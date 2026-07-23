import React, { useState } from 'react';
import {
  BookOpen,
  Cpu,
  Recycle,
  Droplet,
  Leaf,
  HeartPulse,
  UserCheck,
  ShieldAlert,
  Shield,
  Car,
  Globe,
  Trash2,
  Bot,
  AlertTriangle,
  Lightbulb,
  Search,
  ArrowRight,
  CheckCircle,
  X,
} from 'lucide-react';

interface ProblemStatementsProps {
  onSelectProblem: (title: string) => void;
}

export interface ProblemItem {
  id: number;
  title: string;
  category: 'Education' | 'Environment' | 'Health & Safety' | 'Smart Tech & AI' | 'Open Innovation';
  icon: any;
  description: string;
  suggestedTools: string[];
}

export const problemsData: ProblemItem[] = [
  {
    id: 1,
    title: 'Smart Classroom of the Future',
    category: 'Education',
    icon: BookOpen,
    description: 'Develop innovative ideas to improve classroom learning, student engagement, and interactive teaching using modern technology.',
    suggestedTools: ['Web Dev', 'Scratch', 'UI/UX Design', 'Canva'],
  },
  {
    id: 2,
    title: 'AI for Education',
    category: 'Education',
    icon: Cpu,
    description: 'Create AI-powered solutions that make learning personal, accessible, engaging, and easy for school students.',
    suggestedTools: ['Artificial Intelligence', 'Python', 'Machine Learning'],
  },
  {
    id: 3,
    title: 'Plastic-Free School',
    category: 'Environment',
    icon: Recycle,
    description: 'Design a sustainable technology or operational solution to track, segregate, and reduce plastic waste in school campuses.',
    suggestedTools: ['Hardware Prototype', 'Working Model', 'UI/UX'],
  },
  {
    id: 4,
    title: 'Smart Water Conservation',
    category: 'Environment',
    icon: Droplet,
    description: 'Develop ideas or hardware/software prototypes for efficient water monitoring, recycling, and conservation in schools and homes.',
    suggestedTools: ['Arduino', 'IoT', 'Sensors', 'Working Model'],
  },
  {
    id: 5,
    title: 'Green & Clean School Campus',
    category: 'Environment',
    icon: Leaf,
    description: 'Create innovative solutions for environmental sustainability, energy efficiency, and eco-friendly school environments.',
    suggestedTools: ['IoT', 'Solar/Green Tech', 'Mobile App'],
  },
  {
    id: 6,
    title: 'Student Health & Fitness',
    category: 'Health & Safety',
    icon: HeartPulse,
    description: 'Build applications or wearable/IoT systems that promote physical health, mental wellbeing, and healthy lifestyles among students.',
    suggestedTools: ['MIT App Inventor', 'Mobile App', 'Python'],
  },
  {
    id: 7,
    title: 'Smart Attendance System',
    category: 'Smart Tech & AI',
    icon: UserCheck,
    description: 'Develop an innovative automated attendance management solution using face recognition, RFID, or mobile technology.',
    suggestedTools: ['Python', 'AI / ML', 'Mobile App', 'Arduino'],
  },
  {
    id: 8,
    title: 'Cyber Safety for Students',
    category: 'Health & Safety',
    icon: ShieldAlert,
    description: 'Create awareness platforms or technology tools to protect students from cyberbullying, online scams, and digital threats.',
    suggestedTools: ['Website', 'Mobile App', 'UI/UX Design'],
  },
  {
    id: 9,
    title: 'Women Safety',
    category: 'Health & Safety',
    icon: Shield,
    description: 'Design smart emergency support systems, SOS hardware wearables, or safety mobile apps for girls and women.',
    suggestedTools: ['IoT', 'Arduino', 'Mobile App', 'Hardware Prototype'],
  },
  {
    id: 10,
    title: 'Smart Traffic & Road Safety',
    category: 'Smart Tech & AI',
    icon: Car,
    description: 'Develop innovative solutions for safer transportation, accident prevention near schools, and smart traffic control.',
    suggestedTools: ['Robotics', 'IoT', 'Arduino', 'Working Model'],
  },
  {
    id: 11,
    title: 'Digital India for Rural Communities',
    category: 'Education',
    icon: Globe,
    description: 'Build technology solutions to improve literacy, healthcare access, and public service delivery in rural areas.',
    suggestedTools: ['Web Development', 'Mobile App', 'Scratch'],
  },
  {
    id: 12,
    title: 'Waste Management using AI',
    category: 'Environment',
    icon: Trash2,
    description: 'Create smart automated waste segregation, bin fill detection, and recycling guidance solutions leveraging AI and computer vision.',
    suggestedTools: ['AI / ML', 'Python', 'Robotics', 'IoT'],
  },
  {
    id: 13,
    title: 'Future School using Robotics & IoT',
    category: 'Smart Tech & AI',
    icon: Bot,
    description: 'Imagine and prototype the next generation of intelligent schools utilizing autonomous robots, smart bells, and automated security.',
    suggestedTools: ['Robotics', 'IoT', 'Arduino', 'Hardware Prototype'],
  },
  {
    id: 14,
    title: 'Disaster Management & Emergency Response',
    category: 'Health & Safety',
    icon: AlertTriangle,
    description: 'Develop innovative ideas or systems for early disaster warning, flood/earthquake preparedness, and fast emergency response.',
    suggestedTools: ['IoT', 'Mobile App', 'Hardware Model'],
  },
  {
    id: 15,
    title: 'Open Innovation',
    category: 'Open Innovation',
    icon: Lightbulb,
    description: 'Present your own original, creative concept or working prototype that solves any pressing real-life problem of your choice.',
    suggestedTools: ['Any Technology', 'Software / Hardware', 'Idea Model'],
  },
];

export const ProblemStatements: React.FC<ProblemStatementsProps> = ({ onSelectProblem }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedModalProblem, setSelectedModalProblem] = useState<ProblemItem | null>(null);

  const categories = ['All', 'Education', 'Environment', 'Health & Safety', 'Smart Tech & AI', 'Open Innovation'];

  const filteredProblems = problemsData.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="problems" className="py-20 bg-background font-mono border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/30 text-primary text-xs uppercase">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Choose Your Track</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            15 Problem Statements
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Select a problem statement that excites your team, or submit your own idea under the <strong className="text-primary">Open Innovation</strong> track.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all border ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground border-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search problem statements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-card border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Grid of Problem Statement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProblems.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                className="group relative p-6 bg-card border border-border hover:border-primary transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 border border-primary/20">
                      PS #{item.id < 10 ? `0${item.id}` : item.id}
                    </span>
                    <span className="text-[11px] text-muted-foreground bg-background px-2 py-0.5 border border-border">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2.5 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {item.suggestedTools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 bg-background text-muted-foreground border border-border"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-border">
                  <button
                    onClick={() => setSelectedModalProblem(item)}
                    className="flex-1 py-2 bg-background border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onSelectProblem(item.title)}
                    className="py-2 px-3 bg-primary hover:bg-ring text-primary-foreground text-xs font-semibold transition-all flex items-center gap-1.5"
                  >
                    <span>Choose Track</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal View for Problem Details */}
        {selectedModalProblem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="relative w-full max-w-lg p-6 sm:p-8 bg-card border border-primary shadow-2xl space-y-6">
              <button
                onClick={() => setSelectedModalProblem(null)}
                className="absolute top-5 right-5 p-2 bg-background hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 text-primary">
                  {React.createElement(selectedModalProblem.icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <span className="text-xs font-bold text-primary">PS #{selectedModalProblem.id}</span>
                  <h3 className="text-xl font-extrabold text-foreground">{selectedModalProblem.title}</h3>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Description</h4>
                <p className="text-sm text-foreground leading-relaxed">{selectedModalProblem.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Recommended Tech & Tools</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedModalProblem.suggestedTools.map((t, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 bg-primary/10 text-primary border border-primary/30">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-background border border-border">
                <p className="text-xs text-muted-foreground">
                  <strong>Deliverable:</strong> Working prototype, hardware model, software app, or a maximum 5-slide presentation.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setSelectedModalProblem(null)}
                  className="flex-1 py-2.5 border border-border text-xs font-semibold text-foreground hover:bg-muted"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = selectedModalProblem.title;
                    setSelectedModalProblem(null);
                    onSelectProblem(title);
                  }}
                  className="flex-1 py-2.5 bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center gap-2"
                >
                  <span>Select & Register</span>
                  <CheckCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
