import React from 'react';
import { TrendingUp } from 'lucide-react';
import { scrollToSection } from '../../../utils/navigation';

interface LandingFooterProps {
  onLogin: () => void;
  onRegister: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onLogin,
  onRegister,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ft-landing-footer">
      <div className="ft-landing-container">
        <div className="ft-footer-top">
          {/* Brand Info */}
          <div className="ft-footer-brand-col">
            <div className="ft-nav-brand">
              <div className="ft-nav-brand-icon">
                <TrendingUp size={20} />
              </div>
              <div className="ft-nav-brand-text">
                <span className="ft-nav-brand-title">FinTrack</span>
                <span className="ft-nav-brand-badge">Personal Finance</span>
              </div>
            </div>
            <p className="ft-footer-desc">
              Aplikasi manajemen keuangan pribadi berbasis web yang dirancang
              minimalis, modern, dan profesional untuk membantu Anda mengontrol
              arus kas dan mewujudkan target tabungan.
            </p>
          </div>

          {/* Navigasi Halaman */}
          <div className="ft-footer-col">
            <h4 className="ft-footer-heading">Navigasi</h4>
            <ul className="ft-footer-links">
              <li>
                <button
                  type="button"
                  className="ft-footer-link"
                  onClick={() => scrollToSection('beranda')}
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-footer-link"
                  onClick={() => scrollToSection('fitur')}
                >
                  Fitur Unggulan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-footer-link"
                  onClick={() => scrollToSection('preview')}
                >
                  Preview Dashboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-footer-link"
                  onClick={() => scrollToSection('cara-kerja')}
                >
                  Cara Kerja
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-footer-link"
                  onClick={() => scrollToSection('tentang')}
                >
                  Tentang FinTrack
                </button>
              </li>
            </ul>
          </div>

          {/* Akun & Aplikasi */}
          <div className="ft-footer-col">
            <h4 className="ft-footer-heading">Akun & Akses</h4>
            <ul className="ft-footer-links">
              <li>
                <button
                  type="button"
                  className="ft-footer-link"
                  onClick={onLogin}
                >
                  Masuk ke Akun
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="ft-footer-link"
                  onClick={onRegister}
                >
                  Daftar Akun Baru
                </button>
              </li>
            </ul>
          </div>

          {/* Komitmen & Privasi */}
          <div className="ft-footer-col">
            <h4 className="ft-footer-heading">Privasi & Keamanan</h4>
            <p style={{ fontSize: '0.84rem', color: '#64748B', lineHeight: 1.55, margin: 0 }}>
              Privasi keuangan Anda adalah prioritas. Data tidak pernah dibagikan
              ke pihak ketiga dan tersimpan dengan enkripsi standar industri.
            </p>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="ft-footer-bottom">
          <span>&copy; {currentYear} FinTrack. Hak Cipta Dilindungi.</span>
          <span>Dibuat untuk pengelolaan keuangan pribadi yang lebih baik.</span>
        </div>
      </div>
    </footer>
  );
};
