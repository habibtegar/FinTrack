import React from 'react';
import {
  ArrowLeftRight,
  PieChart,
  SlidersHorizontal,
  PiggyBank,
  RefreshCw,
  FileSpreadsheet,
} from 'lucide-react';

interface FeatureItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const FeaturesSection: React.FC = () => {
  const features: FeatureItem[] = [
    {
      id: 'transactions',
      icon: <ArrowLeftRight size={24} />,
      title: 'Manajemen Transaksi',
      description:
        'Catat setiap pemasukan dan pengeluaran harian dengan cepat. Lengkap dengan pencarian instan, filter rentang tanggal, dan pengelompokan kategori yang fleksibel.',
    },
    {
      id: 'analytics',
      icon: <PieChart size={24} />,
      title: 'Analisis Keuangan',
      description:
        'Pahami ke mana aliran dana Anda melalui grafik arus kas interaktif, rasio tabungan otomatis, dan diagram distribusi pengeluaran yang mudah dipahami.',
    },
    {
      id: 'budgets',
      icon: <SlidersHorizontal size={24} />,
      title: 'Anggaran Bulanan',
      description:
        'Tetapkan batas pengeluaran per kategori setiap bulan. Hindari pemborosan dengan indikator visual saat pengeluaran mendekati batas yang ditentukan.',
    },
    {
      id: 'savings',
      icon: <PiggyBank size={24} />,
      title: 'Target Tabungan',
      description:
        'Rencanakan dana darurat, liburan, atau kebutuhan impian Anda. Pantau progres dan persentase tabungan secara berkala untuk membantu menjaga konsistensi rencana finansial.',
    },
    {
      id: 'recurring',
      icon: <RefreshCw size={24} />,
      title: 'Transaksi Berulang',
      description:
        'Kelola tagihan rutin berkala seperti sewa, internet, asuransi, dan langganan bulanan tanpa risiko lupa atau terlewat tanggal pembayaran.',
    },
    {
      id: 'reports',
      icon: <FileSpreadsheet size={24} />,
      title: 'Laporan Keuangan',
      description:
        'Dapatkan rekapitulasi arus kas yang rapi kapan saja dan ekspor seluruh riwayat transaksi ke dalam format file CSV dengan satu klik mudah.',
    },
  ];

  return (
    <section id="fitur" className="ft-features-section">
      <div className="ft-landing-container">
        {/* Section Header */}
        <div className="ft-section-header ft-section-header-split ft-reveal">
          <div className="ft-section-header-left">
            <span className="ft-eyebrow">Fitur Unggulan</span>
            <h2 className="ft-section-title">
              Semua Kebutuhan Finansialmu dalam{' '}
              <span className="ft-serif-accent">Satu Platform.</span>
            </h2>
          </div>
          <p className="ft-section-subtitle">
            Dirancang secara teliti untuk memberikan kemudahan, kecepatan, dan
            kenyamanan maksimal dalam mengontrol keuangan pribadi Anda setiap hari.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="ft-features-grid">
          {features.map((item, idx) => (
            <div
              key={item.id}
              className="ft-feature-card ft-reveal"
              style={{ '--ft-reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
            >
              <div className="ft-feature-card-top">
                <div className="ft-feature-icon-wrap">{item.icon}</div>
                <span className="ft-feature-index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="ft-feature-title">{item.title}</h3>
              <p className="ft-feature-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
