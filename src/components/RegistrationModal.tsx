import React, { useState, useEffect } from 'react';
import { X, CheckCircle, ArrowRight, ArrowLeft, Send, MessageCircle, Upload, ShieldCheck, Users, School, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';
import { problemsData } from './ProblemStatements';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProblem?: string;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  preselectedProblem = '',
}) => {
  const [step, setStep] = useState<number>(1);
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Form State
  const [formData, setFormData] = useState({
    teamName: '',
    schoolName: '',
    schoolAddress: '',
    board: 'CBSE',
    city: 'Indore',
    district: 'Indore',

    leaderName: '',
    leaderClass: 'XI',
    leaderMobile: '',
    leaderEmail: '',

    member2Name: '',
    member2Class: 'XI',
    member2Mobile: '',
    member3Name: '',
    member3Class: 'X',
    member3Mobile: '',
    member4Name: '',
    member4Class: 'XII',
    member4Mobile: '',

    mentorName: '',
    mentorDesignation: '',
    mentorMobile: '',
    mentorEmail: '',

    problemStatement: preselectedProblem || 'Smart Classroom of the Future',
    projectTitle: '',
    problemDescription: '',
    proposedSolution: '',
    technologies: [] as string[],
    prototypeStatus: 'In Progress',

    pptFile: null as File | null,
    imagesFile: null as File | null,
    videoFile: null as File | null,

    certifyInfo: false,
    agreeRules: false,
    agreeMedia: false,
  });

  useEffect(() => {
    if (preselectedProblem) {
      setFormData((prev) => ({ ...prev, problemStatement: preselectedProblem }));
    }
  }, [preselectedProblem]);

  if (!isOpen) return null;

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleTechCheckbox = (tech: string) => {
    setFormData((prev) => {
      const exists = prev.technologies.includes(tech);
      if (exists) {
        return { ...prev, technologies: prev.technologies.filter((t) => t !== tech) };
      } else {
        return { ...prev, technologies: [...prev.technologies, tech] };
      }
    });
  };

  const techOptions = [
    'Artificial Intelligence',
    'Machine Learning',
    'Python',
    'Scratch',
    'Arduino',
    'Robotics',
    'IoT',
    'Mobile App',
    'Website',
    'Hardware Prototype',
    'Working Model',
    'Other',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 font-mono overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-card border border-primary shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-card border-b border-border flex items-center justify-between sticky top-0 z-20">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 border border-primary/30">
                Official Registration
              </span>
              <span className="text-xs text-muted-foreground hidden sm:inline">FREE • Class X-XII</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-foreground tracking-tight mt-0.5">
              INNOVIK Junior Hackathon 2026
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-background hover:bg-muted text-muted-foreground hover:text-foreground transition-colors border border-border"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {submitted ? (
            /* Success View */
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-20 h-20 bg-primary text-primary-foreground mx-auto flex items-center justify-center border border-primary">
                <CheckCircle className="w-10 h-10 animate-bounce" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  Registration Successful! 🎉
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto">
                  Thank you, <strong className="text-foreground">{formData.leaderName}</strong>! Team{' '}
                  <strong className="text-primary">{formData.teamName}</strong> has been registered for INNOVIK Junior Hackathon 2026.
                </p>
              </div>

              <div className="p-6 bg-primary/10 border border-primary/30 text-left max-w-lg mx-auto space-y-4">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-foreground">Join Participant WhatsApp Group</h4>
                    <p className="text-xs text-muted-foreground">Get instant updates, mentor schedules, and venue directions.</p>
                  </div>
                </div>
                <a
                  href="https://chat.whatsapp.com/demo-innovik-junior-2026"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-primary text-primary-foreground font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border border-primary transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Join Official WhatsApp Group</span>
                </a>
              </div>

              <div className="p-4 bg-background border border-border max-w-lg mx-auto text-xs text-muted-foreground">
                <p className="font-semibold text-foreground mb-1">Event Helpline & Coordinator:</p>
                <p>Dr. Sanmati Kumar Jain (Head, CSE Dept, VGI Indore)</p>
                <p className="font-mono text-primary mt-0.5">Mobile: +91 9926465107</p>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 bg-primary text-primary-foreground font-bold text-xs sm:text-sm"
              >
                Done
              </button>
            </div>
          ) : (
            /* Multi-step Form Wizard */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step Progress Indicators */}
              <div className="flex items-center justify-between gap-1 mb-8 overflow-x-auto pb-2 scrollbar-none">
                {[
                  { num: 1, label: 'Team Info' },
                  { num: 2, label: 'Leader' },
                  { num: 3, label: 'Members' },
                  { num: 4, label: 'Mentor' },
                  { num: 5, label: 'Project' },
                  { num: 6, label: 'Uploads' },
                  { num: 7, label: 'Submit' },
                ].map((s) => (
                  <button
                    type="button"
                    key={s.num}
                    onClick={() => setStep(s.num)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all border ${
                      step === s.num
                        ? 'bg-primary text-primary-foreground border-primary'
                        : step > s.num
                        ? 'bg-primary/20 text-primary border-primary/40'
                        : 'bg-background text-muted-foreground border-border'
                    }`}
                  >
                    <span>{s.num}.</span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              {/* Step 1: Team Info */}
              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <School className="w-4 h-4 text-primary" />
                    <span>Section 1 — Team & School Information</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Team Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. CyberKnights"
                        value={formData.teamName}
                        onChange={(e) => handleInputChange('teamName', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">School Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. DPS Indore / St. Pauls"
                        value={formData.schoolName}
                        onChange={(e) => handleInputChange('schoolName', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-foreground mb-1">School Address *</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Full school campus address..."
                        value={formData.schoolAddress}
                        onChange={(e) => handleInputChange('schoolAddress', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">School Board *</label>
                      <select
                        value={formData.board}
                        onChange={(e) => handleInputChange('board', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      >
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="MP Board">MP Board</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">City & District *</label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          placeholder="City"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className="w-full px-3 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                        />
                        <input
                          type="text"
                          required
                          placeholder="District"
                          value={formData.district}
                          onChange={(e) => handleInputChange('district', e.target.value)}
                          className="w-full px-3 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Team Leader */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>Section 2 — Team Leader Details</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Team Leader Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Full Student Name"
                        value={formData.leaderName}
                        onChange={(e) => handleInputChange('leaderName', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Class *</label>
                      <select
                        value={formData.leaderClass}
                        onChange={(e) => handleInputChange('leaderClass', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      >
                        <option value="X">Class X</option>
                        <option value="XI">Class XI</option>
                        <option value="XII">Class XII</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Mobile Number (WhatsApp) *</label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit Mobile Number"
                        value={formData.leaderMobile}
                        onChange={(e) => handleInputChange('leaderMobile', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="student@gmail.com"
                        value={formData.leaderEmail}
                        onChange={(e) => handleInputChange('leaderEmail', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Team Members */}
              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>Section 3 — Additional Team Members (2 to 4 Students)</span>
                  </h3>
                  
                  {/* Member 2 */}
                  <div className="p-4 bg-background border border-border space-y-3">
                    <h4 className="text-xs font-bold text-primary uppercase font-mono">Member 2 Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Member 2 Name"
                        value={formData.member2Name}
                        onChange={(e) => handleInputChange('member2Name', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      />
                      <select
                        value={formData.member2Class}
                        onChange={(e) => handleInputChange('member2Class', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      >
                        <option value="X">Class X</option>
                        <option value="XI">Class XI</option>
                        <option value="XII">Class XII</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={formData.member2Mobile}
                        onChange={(e) => handleInputChange('member2Mobile', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      />
                    </div>
                  </div>

                  {/* Member 3 */}
                  <div className="p-4 bg-background border border-border space-y-3">
                    <h4 className="text-xs font-bold text-primary uppercase font-mono">Member 3 Details (Optional)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Member 3 Name"
                        value={formData.member3Name}
                        onChange={(e) => handleInputChange('member3Name', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      />
                      <select
                        value={formData.member3Class}
                        onChange={(e) => handleInputChange('member3Class', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      >
                        <option value="X">Class X</option>
                        <option value="XI">Class XI</option>
                        <option value="XII">Class XII</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={formData.member3Mobile}
                        onChange={(e) => handleInputChange('member3Mobile', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      />
                    </div>
                  </div>

                  {/* Member 4 */}
                  <div className="p-4 bg-background border border-border space-y-3">
                    <h4 className="text-xs font-bold text-primary uppercase font-mono">Member 4 Details (Optional)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Member 4 Name"
                        value={formData.member4Name}
                        onChange={(e) => handleInputChange('member4Name', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      />
                      <select
                        value={formData.member4Class}
                        onChange={(e) => handleInputChange('member4Class', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      >
                        <option value="X">Class X</option>
                        <option value="XI">Class XI</option>
                        <option value="XII">Class XII</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={formData.member4Mobile}
                        onChange={(e) => handleInputChange('member4Mobile', e.target.value)}
                        className="px-3 py-2 bg-background border border-border text-xs text-foreground"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Teacher / Mentor */}
              {step === 4 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <School className="w-4 h-4 text-primary" />
                    <span>Section 4 — School Teacher / Mentor Details (Optional)</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Teacher / Mentor Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Mr. Rajesh Sharma"
                        value={formData.mentorName}
                        onChange={(e) => handleInputChange('mentorName', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Designation</label>
                      <input
                        type="text"
                        placeholder="e.g. PGT Computer Science / Physics Teacher"
                        value={formData.mentorDesignation}
                        onChange={(e) => handleInputChange('mentorDesignation', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Mobile Number</label>
                      <input
                        type="tel"
                        placeholder="Teacher Mobile Number"
                        value={formData.mentorMobile}
                        onChange={(e) => handleInputChange('mentorMobile', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="teacher@school.com"
                        value={formData.mentorEmail}
                        onChange={(e) => handleInputChange('mentorEmail', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Project Details */}
              {step === 5 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span>Section 5 — Innovation & Project Details</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">Selected Problem Statement *</label>
                    <select
                      value={formData.problemStatement}
                      onChange={(e) => handleInputChange('problemStatement', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                    >
                      {problemsData.map((p) => (
                        <option key={p.id} value={p.title}>
                          PS #{p.id}: {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">Project Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. EduAI - Smart Attendance & Learning Bot"
                      value={formData.projectTitle}
                      onChange={(e) => handleInputChange('projectTitle', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">Problem Description *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Briefly describe the real-world problem you are addressing..."
                      value={formData.problemDescription}
                      onChange={(e) => handleInputChange('problemDescription', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">Proposed Solution *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Describe your proposed prototype, software app, or model solution..."
                      value={formData.proposedSolution}
                      onChange={(e) => handleInputChange('proposedSolution', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-2">Technologies Used (Select all that apply) *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {techOptions.map((tech) => (
                        <label
                          key={tech}
                          className={`flex items-center gap-2 p-2 border text-xs cursor-pointer transition-colors ${
                            formData.technologies.includes(tech)
                              ? 'bg-primary/10 border-primary text-primary font-semibold'
                              : 'bg-background border-border text-muted-foreground'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={formData.technologies.includes(tech)}
                            onChange={() => handleTechCheckbox(tech)}
                            className="hidden"
                          />
                          <span className="w-3.5 h-3.5 border border-current flex items-center justify-center text-[10px]">
                            {formData.technologies.includes(tech) && '✓'}
                          </span>
                          <span>{tech}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">Prototype Status *</label>
                    <div className="flex gap-4">
                      {['Yes', 'No', 'In Progress'].map((status) => (
                        <label key={status} className="flex items-center gap-2 text-xs text-foreground cursor-pointer">
                          <input
                            type="radio"
                            name="prototypeStatus"
                            value={status}
                            checked={formData.prototypeStatus === status}
                            onChange={(e) => handleInputChange('prototypeStatus', e.target.value)}
                            className="text-primary"
                          />
                          <span>{status}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Uploads */}
              {step === 6 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <Upload className="w-4 h-4 text-primary" />
                    <span>Section 6 — Optional Uploads</span>
                  </h3>

                  <div className="space-y-4">
                    <div className="p-4 bg-background border border-border">
                      <label className="block text-xs font-semibold text-foreground mb-1">Upload Project PPT (Optional - Max 20MB)</label>
                      <input
                        type="file"
                        accept=".ppt,.pptx,.pdf"
                        onChange={(e) => handleInputChange('pptFile', e.target.files?.[0] || null)}
                        className="text-xs text-muted-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                      />
                    </div>

                    <div className="p-4 bg-background border border-border">
                      <label className="block text-xs font-semibold text-foreground mb-1">Upload Prototype Images (Optional)</label>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleInputChange('imagesFile', e.target.files?.[0] || null)}
                        className="text-xs text-muted-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                      />
                    </div>

                    <div className="p-4 bg-background border border-border">
                      <label className="block text-xs font-semibold text-foreground mb-1">Upload Demo Video (Optional - Max 100MB)</label>
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => handleInputChange('videoFile', e.target.files?.[0] || null)}
                        className="text-xs text-muted-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 7: Declarations & Final Submission */}
              {step === 7 && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    <span>Section 7 — Declarations & Confirmation</span>
                  </h3>

                  <div className="p-4 bg-primary/10 border border-primary/30 space-y-3">
                    <label className="flex items-start gap-3 text-xs text-foreground cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.certifyInfo}
                        onChange={(e) => handleInputChange('certifyInfo', e.target.checked)}
                        className="mt-0.5 text-primary"
                      />
                      <span>We certify that all information provided in this registration form is accurate and complete.</span>
                    </label>

                    <label className="flex items-start gap-3 text-xs text-foreground cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.agreeRules}
                        onChange={(e) => handleInputChange('agreeRules', e.target.checked)}
                        className="mt-0.5 text-primary"
                      />
                      <span>We agree to follow all rules, timelines, and guidelines of INNOVIK Junior Hackathon 2026.</span>
                    </label>

                    <label className="flex items-start gap-3 text-xs text-foreground cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.agreeMedia}
                        onChange={(e) => handleInputChange('agreeMedia', e.target.checked)}
                        className="mt-0.5 text-primary"
                      />
                      <span>We agree that the event organizers may use project photos, videos, and names for academic promotion.</span>
                    </label>
                  </div>

                  <div className="p-4 bg-background border border-border text-xs text-muted-foreground space-y-1">
                    <p><strong>Registration Summary:</strong></p>
                    <p>Team: <span className="text-foreground font-semibold">{formData.teamName || 'N/A'}</span> ({formData.schoolName})</p>
                    <p>Leader: <span className="text-foreground font-semibold">{formData.leaderName || 'N/A'}</span> (Class {formData.leaderClass})</p>
                    <p>Track: <span className="text-primary font-semibold">{formData.problemStatement}</span></p>
                  </div>
                </div>
              )}

              {/* Navigation Button Bar */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-5 py-2.5 border border-border text-xs font-semibold text-foreground hover:bg-muted flex items-center gap-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 7 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="px-6 py-2.5 bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3 bg-primary text-primary-foreground hover:bg-ring text-xs font-bold flex items-center gap-2 shadow"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Free Registration</span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
