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

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  isAuthenticated,
  onLogin,
  onRegister,
  onDashboard,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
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
            <button
              type="button"
              className="ft-nav-link"
              onClick={() => handleNavClick('beranda')}
            >
              Beranda
            </button>
            <button
              type="button"
              className="ft-nav-link"
              onClick={() => handleNavClick('fitur')}
            >
              Fitur
            </button>
            <button
              type="button"
              className="ft-nav-link"
              onClick={() => handleNavClick('preview-aplikasi')}
            >
              Preview Aplikasi
            </button>
            <button
              type="button"
              className="ft-nav-link"
              onClick={() => handleNavClick('cara-kerja')}
            >
              Cara Kerja
            </button>
            <button
              type="button"
              className="ft-nav-link"
              onClick={() => handleNavClick('tentang')}
            >
              Tentang
            </button>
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
              <li>
                <button
                  type="button"
                  className="ft-nav-link"
                  onClick={() => handleNavClick('beranda')}
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-nav-link"
                  onClick={() => handleNavClick('fitur')}
                >
                  Fitur Unggulan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-nav-link"
                  onClick={() => handleNavClick('preview-aplikasi')}
                >
                  Preview Aplikasi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-nav-link"
                  onClick={() => handleNavClick('cara-kerja')}
                >
                  Cara Kerja
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-nav-link"
                  onClick={() => handleNavClick('tentang')}
                >
                  Tentang FinTrack
                </button>
              </li>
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
                    Masuk ke Akun
                  </button>
                  <button
                    type="button"
                    className="ft-btn-nav-primary"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onRegister();
                    }}
                  >
                    Daftar Sekarang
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
