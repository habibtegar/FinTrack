import React from 'react';
import { ShieldCheck, HeartHandshake, Eye, Sparkles, Zap } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="tentang" className="ft-about-section">
      <div className="ft-landing-container">
        <div className="ft-about-grid">
          {/* Left: About Text */}
          <div className="ft-about-content ft-reveal">
            <span className="ft-eyebrow">Tentang FinTrack</span>
            <h2 className="ft-section-title">
              Membantu Setiap Orang Mencapai{' '}
              <span className="ft-serif-accent">Kebebasan Finansial.</span>
            </h2>
            <p className="ft-about-desc">
              FinTrack lahir dari kebutuhan akan aplikasi pencatatan keuangan yang
              bersih, tidak rumit, dan tidak dipenuhi iklan yang mengganggu. Kami
              percaya bahwa mengelola uang seharusnya memberikan ketenangan pikiran,
              bukan beban tambahan.
            </p>
            <p className="ft-about-desc">
              Dengan menggabungkan prinsip desain minimalis, pencatatan yang
              terstruktur, dan visualisasi data yang bermakna, FinTrack hadir menjadi
              teman setia dalam setiap keputusan finansial Anda.
            </p>

            <ul className="ft-about-highlights">
              <li className="ft-about-highlight-item">
                <ShieldCheck size={20} color="#3478F6" className="ft-about-highlight-icon" />
                <span>Privasi data pengguna adalah prioritas mutlak kami.</span>
              </li>
              <li className="ft-about-highlight-item">
                <Eye size={20} color="#10B981" className="ft-about-highlight-icon" />
                <span>Transparansi arus kas tanpa kalkulasi yang membingungkan.</span>
              </li>
              <li className="ft-about-highlight-item">
                <HeartHandshake size={20} color="#8B5CF6" className="ft-about-highlight-icon" />
                <span>Dirancang untuk kemudahan dan kenyamanan pengguna setiap hari.</span>
              </li>
            </ul>
          </div>

          {/* Right: Key Stats / Value Cards */}
          <div className="ft-about-stats">
            <div
              className="ft-about-stat-card ft-reveal"
              style={{ '--ft-reveal-delay': '60ms' } as React.CSSProperties}
            >
              <div className="ft-about-stat-number">100%</div>
              <h4 className="ft-about-stat-label">Bebas Iklan</h4>
              <p className="ft-about-stat-sub">Fokus penuh mengelola keuangan tanpa gangguan.</p>
            </div>

            <div
              className="ft-about-stat-card ft-reveal"
              style={{ '--ft-reveal-delay': '120ms' } as React.CSSProperties}
            >
              <div className="ft-about-stat-number">Rp 0</div>
              <h4 className="ft-about-stat-label">Gratis Digunakan</h4>
              <p className="ft-about-stat-sub">Akses fitur utama tanpa biaya langganan.</p>
            </div>

            <div
              className="ft-about-stat-card ft-reveal"
              style={{ '--ft-reveal-delay': '180ms' } as React.CSSProperties}
            >
              <div className="ft-about-stat-number" aria-hidden="true">
                <Zap size={26} />
              </div>
              <h4 className="ft-about-stat-label">Pencatatan Cepat</h4>
              <p className="ft-about-stat-sub">Catat mutasi kas harian dalam satu formulir.</p>
            </div>

            <div
              className="ft-about-stat-card ft-reveal"
              style={{ '--ft-reveal-delay': '240ms' } as React.CSSProperties}
            >
              <div className="ft-about-stat-number" aria-hidden="true">
                <Sparkles size={26} />
              </div>
              <h4 className="ft-about-stat-label">Desain Modern</h4>
              <p className="ft-about-stat-sub">Tampilan bersih dengan nuansa biru-putih.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
