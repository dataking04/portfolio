import { useState } from 'react';
import { ContactSection, type PrefilledInquiry } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ReviewsAndProcess } from './components/ReviewsAndProcess';
import { ServicesSection } from './components/ServicesSection';
import { TemplatesSection } from './components/TemplatesSection';
import type { ShowcaseItem, WorkCategory } from './data/agencyData';

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [activeWorkFilter, setActiveWorkFilter] = useState<WorkCategory>('all');
  const [prefilledInquiry, setPrefilledInquiry] = useState<PrefilledInquiry | null>(null);

  const handleStartProject = () => {
    scrollToSection('contact');
  };

  const handleBrowseTemplates = () => {
    scrollToSection('templates');
  };

  const handleJumpToWorkFilter = (filter: WorkCategory) => {
    setActiveWorkFilter(filter);
    scrollToSection('templates');
  };

  const handleSelectServiceInquiry = (serviceCategory: string, note?: string) => {
    setPrefilledInquiry({
      serviceCategory,
      note,
    });
    scrollToSection('contact');
  };

  const handleOrderTemplate = (item: ShowcaseItem) => {
    setPrefilledInquiry({
      serviceCategory: item.inquiryCategory,
      templateTitle: item.title,
      note: `I am interested in ordering a customized version of "${item.title}" (${item.categoryLabel}). Here are my requirements:\n`,
    });
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB] text-zinc-950">
      <Navbar onStartProject={handleStartProject} />

      <main className="flex-1">
        <Hero
          onStartProject={handleStartProject}
          onBrowseTemplates={handleBrowseTemplates}
        />

        <ServicesSection
          onSelectServiceInquiry={handleSelectServiceInquiry}
          onJumpToWorkFilter={handleJumpToWorkFilter}
        />

        <TemplatesSection
          activeFilter={activeWorkFilter}
          onFilterChange={setActiveWorkFilter}
          onOrderTemplate={handleOrderTemplate}
        />

        <ReviewsAndProcess />

        <ContactSection
          prefill={prefilledInquiry}
          onClearPrefill={() => setPrefilledInquiry(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
