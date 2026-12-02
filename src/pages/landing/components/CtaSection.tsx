import React from 'react';
import { LogIn } from 'lucide-react';

interface CtaSectionProps {
  onRegister: () => void;
  onLogin: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  onRegister,
  onLogin,
}) => {
  return (
    <section className="ft-cta-section">
      <div className="ft-landing-container">
        <div className="ft-cta-card ft-reveal">
          <span className="ft-cta-eyebrow">Mulai Sekarang</span>
          <h2 className="ft-cta-title">
            Mulai Kelola Keuanganmu{' '}
            <span className="ft-cta-title-italic">Hari Ini.</span>
          </h2>
          <p className="ft-cta-subtitle">
            Kendalikan arus kas Anda, kurangi kekhawatiran finansial, dan wujudkan
            target tabungan masa depan bersama FinTrack. Gratis, cepat, dan mudah
            digunakan.
          </p>

          <div className="ft-cta-actions">
            <button
              type="button"
              className="ft-btn-cta-white"
              onClick={onRegister}
            >
              Daftar Sekarang
            </button>
            <button
              type="button"
              className="ft-btn-cta-outline"
              onClick={onLogin}
            >
              <LogIn size={18} />
              Sudah Punya Akun? Masuk
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
