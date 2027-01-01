import React, { useState } from 'react';
import { Header } from './components/Header';
import { MobileStickyCta } from './components/MobileStickyCta';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { ServicesSection } from './sections/ServicesSection';
import { JourneySection } from './sections/JourneySection';
import { EquipmentSection } from './sections/EquipmentSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { QuoteSection } from './sections/QuoteSection';
import { FaqSection } from './sections/FaqSection';

export const App: React.FC = () => {
  const [preselectedService, setPreselectedService] = useState<string | undefined>();
  const [preselectedSiteType, setPreselectedSiteType] = useState<string | undefined>();
  const [selectionVersion, setSelectionVersion] = useState(0);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceValue: string) => {
    setPreselectedService(serviceValue);
    setSelectionVersion((v) => v + 1);
    scrollToQuote();
  };

  const handleSelectSiteType = (siteType: string) => {
    setPreselectedSiteType(siteType);
    setSelectionVersion((v) => v + 1);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-sand-100 text-earth-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-cobalt-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-sand-50"
      >
        Skip to main content
      </a>

      <Header onSelectQuote={scrollToQuote} />

      <main id="main-content">
        <HeroSection onRequestVisit={scrollToQuote} />
        <ServicesSection onSelectService={handleSelectService} />
        <JourneySection />
        <EquipmentSection />
        <PortfolioSection onSelectSiteType={handleSelectSiteType} />
        <QuoteSection
          preselectedService={preselectedService}
          preselectedSiteType={preselectedSiteType}
          selectionVersion={selectionVersion}
        />
        <FaqSection />
      </main>

      <Footer />
      <MobileStickyCta onSelectQuote={scrollToQuote} />
    </div>
  );
};

export default App;
