import React, { useState, useEffect } from 'react';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import { scrollToSection } from '../../../utils/navigation';
import { FinTrackLogo } from '../../../components/common/FinTrackLogo';

interface LandingNavbarProps {
  isAuthenticated: boolean;
  onLogin: () => void;
  onRegister: () => void;
  onDashboard: () => void;
}

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'fitur', label: 'Fitur' },
  { id: 'preview-aplikasi', label: 'Preview' },
  { id: 'cara-kerja', label: 'Cara Kerja' },
  { id: 'tentang', label: 'Tentang' },
] as const;

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  isAuthenticated,
  onLogin,
  onRegister,
  onDashboard,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('beranda');

  useEffect(() => {
    const updateNavbarState = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      if (scrollY < 100) {
        setActiveSection('beranda');
        return;
      }

      const viewportProbe = scrollY + 140;
      let currentActive = 'beranda';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const sectionTop = el.getBoundingClientRect().top + window.scrollY;
        if (viewportProbe >= sectionTop) {
          currentActive = item.id;
        }
      }

      setActiveSection(currentActive);
    };

    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });
    window.addEventListener('resize', updateNavbarState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavbarState);
      window.removeEventListener('resize', updateNavbarState);
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header className={`ft-landing-navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="ft-landing-container">
        <div className="ft-nav-inner">
          {/* Brand Logo */}
          <button
            type="button"
            className="ft-nav-brand"
            onClick={() => handleNavClick('beranda')}
            aria-label="FinTrack Beranda"
          >
            <FinTrackLogo
              variant="full"
              iconClassName="ft-nav-brand-icon"
              titleClassName="ft-nav-brand-title"
              subtitleClassName="ft-nav-brand-badge"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="ft-nav-menu" aria-label="Navigasi Utama">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ft-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="ft-nav-actions">
            {isAuthenticated ? (
              <button
                type="button"
                className="ft-btn-nav-primary"
                onClick={onDashboard}
              >
                <LayoutDashboard size={16} />
                Buka Dashboard
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="ft-btn-nav-ghost"
                  onClick={onLogin}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  className="ft-btn-nav-primary"
                  onClick={onRegister}
                >
                  Daftar
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="ft-nav-mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu with Backdrop */}
        {isMobileMenuOpen && (
          <>
            <div
              className="ft-nav-mobile-backdrop"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="ft-nav-mobile-menu">
              <ul className="ft-mobile-nav-list">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`ft-nav-link ${isActive ? 'active' : ''}`}
                        onClick={() => handleNavClick(item.id)}
                        aria-current={isActive ? 'location' : undefined}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="ft-mobile-actions">
                {isAuthenticated ? (
                  <button
                    type="button"
                    className="ft-btn-nav-primary"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onDashboard();
                    }}
                  >
                    <LayoutDashboard size={16} />
                    Buka Dashboard
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="ft-btn-nav-ghost"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onLogin();
                      }}
                    >
                      Masuk
                    </button>
                    <button
                      type="button"
                      className="ft-btn-nav-primary"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onRegister();
                      }}
                    >
                      Daftar
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};
