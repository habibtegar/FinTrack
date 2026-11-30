import React from 'react';
import { UserPlus, PlusCircle, TrendingUp } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: <UserPlus size={26} />,
      title: 'Buat Akun FinTrack',
      description:
        'Daftar akun secara gratis dalam hitungan detik tanpa biaya berlangganan. Data Anda siap digunakan kapan saja.',
    },
    {
      step: '02',
      icon: <PlusCircle size={26} />,
      title: 'Catat Pemasukan & Pengeluaran',
      description:
        'Masukkan transaksi harian Anda secara rutin. Kelompokkan ke dalam kategori untuk mengetahui alokasi uang Anda.',
    },
    {
      step: '03',
      icon: <TrendingUp size={26} />,
      title: 'Pantau Perkembangan Keuangan',
      description:
        'Amati visualisasi grafik saldo, evaluasi kesehatan finansial, dan pantau pencapaian target tabungan secara terukur.',
    },
  ];

  return (
    <section id="cara-kerja" className="ft-how-section">
      <div className="ft-landing-container">
        {/* Section Header */}
        <div className="ft-section-header">
          <span className="ft-section-badge">Cara Kerja</span>
          <h2 className="ft-section-title">
            Tiga Langkah Praktis Memulai FinTrack
          </h2>
          <p className="ft-section-subtitle">
            Alur yang simpel dan intuitif untuk membantu Anda memulai kebiasaan
            keuangan yang lebih teratur tanpa proses rumit.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="ft-steps-grid">
          {steps.map((item) => (
            <div key={item.step} className="ft-step-card">
              <div className="ft-step-number-badge">{item.step}</div>
              <div className="ft-step-icon-wrap">{item.icon}</div>
              <h3 className="ft-step-title">{item.title}</h3>
              <p className="ft-step-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
