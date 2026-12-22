import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { PlatformsSection } from './components/PlatformsSection';
import { ServicesSection } from './components/ServicesSection';
import { VentureStudioSection } from './components/VentureStudioSection';
import { VentureProcessSection } from './components/VentureProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <StatsSection />
        <PlatformsSection />
        <VentureStudioSection />
        <ServicesSection />
        <VentureProcessSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
