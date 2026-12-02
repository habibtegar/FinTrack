import React from 'react';
import { ShieldCheck, HeartHandshake, Eye, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="tentang" className="ft-about-section">
      <div className="ft-landing-container">
        <div className="ft-about-grid">
          {/* Left: About Text */}
          <div className="ft-about-content">
            <span className="ft-eyebrow">Tentang FinTrack</span>
            <h2 className="ft-section-title">
              Membantu Setiap Orang Mencapai{' '}
              <span className="ft-serif-accent">Kebebasan Finansial.</span>
            </h2>
            <p className="ft-hero-description" style={{ marginBottom: '18px' }}>
              FinTrack lahir dari kebutuhan akan aplikasi pencatatan keuangan yang
              bersih, tidak rumit, dan tidak dipenuhi iklan yang mengganggu. Kami
              percaya bahwa mengelola uang seharusnya memberikan ketenangan pikiran,
              bukan beban tambahan.
            </p>
            <p className="ft-hero-description" style={{ marginBottom: '28px' }}>
              Dengan menggabungkan prinsip desain minimalis, kecepatan pencatatan,
              dan visualisasi data yang bermakna, FinTrack hadir menjadi teman setia
              dalam setiap keputusan finansial Anda.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem', fontWeight: 600, color: '#0F172A' }}>
                <ShieldCheck size={20} color="#3478F6" />
                <span>Privasi data pengguna adalah prioritas mutlak kami.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem', fontWeight: 600, color: '#0F172A' }}>
                <Eye size={20} color="#10B981" />
                <span>Transparansi arus kas tanpa kalkulasi yang membingungkan.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem', fontWeight: 600, color: '#0F172A' }}>
                <HeartHandshake size={20} color="#8B5CF6" />
                <span>Dirancang untuk kemudahan dan kenyamanan pengguna setiap hari.</span>
              </div>
            </div>
          </div>

          {/* Right: Key Stats / Value Cards */}
          <div className="ft-about-stats">
            <div className="ft-about-stat-card">
              <div className="ft-about-stat-number">100%</div>
              <h4 className="ft-about-stat-label">Bebas Iklan</h4>
              <p className="ft-about-stat-sub">Fokus penuh pada pengelolaan keuangan Anda.</p>
            </div>

            <div className="ft-about-stat-card">
              <div className="ft-about-stat-number">0 Rp</div>
              <h4 className="ft-about-stat-label">Biaya Langganan</h4>
              <p className="ft-about-stat-sub">Gunakan seluruh fitur utama secara gratis.</p>
            </div>

            <div className="ft-about-stat-card">
              <div className="ft-about-stat-number">&lt; 5 dtk</div>
              <h4 className="ft-about-stat-label">Input Transaksi</h4>
              <p className="ft-about-stat-sub">Catat mutasi kas harian super cepat.</p>
            </div>

            <div className="ft-about-stat-card">
              <div className="ft-about-stat-number">
                <Sparkles size={28} />
              </div>
              <h4 className="ft-about-stat-label">Desain Modern</h4>
              <p className="ft-about-stat-sub">Tampilan bersih dengan tema biru-putih elegan.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
