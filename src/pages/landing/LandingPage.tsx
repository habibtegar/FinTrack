import React from 'react';
import { LandingNavbar } from './components/LandingNavbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { AppPreviewSection } from './components/AppPreviewSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { CtaSection } from './components/CtaSection';
import { LandingFooter } from './components/LandingFooter';
import { scrollToSection } from '../../utils/navigation';

interface LandingPageProps {
  isAuthenticated: boolean;
  onLogin: () => void;
  onRegister: () => void;
  onDashboard: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  isAuthenticated,
  onLogin,
  onRegister,
  onDashboard,
}) => {
  const handleExploreFeatures = () => {
    scrollToSection('fitur');
  };

  return (
    <div className="ft-landing">
      {/* 1. Sticky Clean Navbar */}
      <LandingNavbar
        isAuthenticated={isAuthenticated}
        onLogin={onLogin}
        onRegister={onRegister}
        onDashboard={onDashboard}
      />

      <main>
        {/* 2. Hero Section with Mockup Dashboard */}
        <HeroSection
          onStartNow={onRegister}
          onExploreFeatures={handleExploreFeatures}
        />

        {/* 3. Fitur Unggulan Section */}
        <FeaturesSection />

        {/* 4. Preview Aplikasi Section */}
        <AppPreviewSection />

        {/* 5. Cara Kerja Section */}
        <HowItWorksSection />

        {/* 6. Tentang Section */}
        <AboutSection />

        {/* 7. FAQ Section */}
        <FaqSection />

        {/* 8. Call To Action Section */}
        <CtaSection
          onRegister={onRegister}
          onLogin={onLogin}
        />
      </main>

      {/* 8. Footer */}
      <LandingFooter
        onLogin={onLogin}
        onRegister={onRegister}
      />
    </div>
  );
};

export default LandingPage;
