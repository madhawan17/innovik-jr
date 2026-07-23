import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsCounter } from './components/StatsCounter';
import { AboutSection } from './components/AboutSection';
import { ProblemStatements } from './components/ProblemStatements';
import { PrizesSection } from './components/PrizesSection';
import { TechStackFacilities } from './components/TechStackFacilities';
import { DeliverablesSchedule } from './components/DeliverablesSchedule';
import { Footer } from './components/Footer';

export const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdYvU0ifMN4_5yrrJboxYKVekvch4GOicqWup3yEvl2kRQxtg/viewform";

export default function App() {
  const handleOpenRegister = () => {
    window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-mono antialiased">
      {/* Header Navigation */}
      <Navbar onOpenRegister={handleOpenRegister} />

      {/* Main Page Content */}
      <main>
        {/* Hero Section */}
        <Hero onOpenRegister={handleOpenRegister} />

        {/* Metrics Stats */}
        <StatsCounter />

        {/* About & Objectives Grid */}
        <AboutSection />

        {/* 15 Problem Statements & Interactive Cards */}
        <ProblemStatements onSelectProblem={() => handleOpenRegister()} />

        {/* Cash Prizes & Special Recognition Awards */}
        <PrizesSection />

        {/* Tech Stack & Participant Facilities */}
        <TechStackFacilities />

        {/* Event Schedule Timeline & Submission Deliverables */}
        <DeliverablesSchedule />
      </main>

      {/* Organizer & Contact Footer */}
      <Footer onOpenRegister={handleOpenRegister} />
    </div>
  );
}
