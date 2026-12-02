import React from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { DashboardMockup } from './DashboardMockup';

interface HeroSectionProps {
  onStartNow: () => void;
  onExploreFeatures: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartNow,
  onExploreFeatures,
}) => {
  return (
    <section id="beranda" className="ft-hero-section">
      <div className="ft-landing-container">
        <div className="ft-hero-grid">
          {/* Left Column: Headline & Actions */}
          <div className="ft-hero-content ft-reveal">
            {/* Subtle Eyebrow Badge with Dot Element */}
            <div className="ft-hero-badge">
              <span className="ft-hero-badge-dot" aria-hidden="true" />
              <span>Aplikasi Manajemen Keuangan Modern</span>
            </div>

            {/* Main Headline */}
            <h1 className="ft-hero-title">
              Kelola Keuangan Pribadi{' '}
              <span className="ft-hero-title-highlight">Jadi Lebih Mudah.</span>
            </h1>

            {/* Description */}
            <p className="ft-hero-description">
              FinTrack membantu Anda mencatat arus kas harian, memantau batas
              anggaran bulanan, dan mencapai target tabungan impian secara rapi,
              terencana, dan terstruktur dalam satu dashboard modern.
            </p>

            {/* Action Buttons */}
            <div className="ft-hero-actions">
              <button
                type="button"
                className="ft-btn-hero-primary"
                onClick={onStartNow}
              >
                Mulai Sekarang
              </button>
              <button
                type="button"
                className="ft-btn-hero-secondary"
                onClick={onExploreFeatures}
              >
                Jelajahi Fitur
                <ChevronDown size={18} />
              </button>
            </div>

            {/* Trust Checklist */}
            <div className="ft-hero-trust">
              <div className="ft-trust-item">
                <CheckCircle2 size={16} />
                <span>100% Gratis</span>
              </div>
              <div className="ft-trust-item">
                <CheckCircle2 size={16} />
                <span>Privasi Data Terjamin</span>
              </div>
              <div className="ft-trust-item">
                <CheckCircle2 size={16} />
                <span>Tanpa Iklan Mengganggu</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Dashboard Mockup */}
          <div
            className="ft-hero-mockup-col ft-reveal"
            style={{ '--ft-reveal-delay': '120ms' } as React.CSSProperties}
          >
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
};
