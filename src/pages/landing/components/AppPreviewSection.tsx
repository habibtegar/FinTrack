import React from 'react';
import { LayoutDashboard, PieChart, ArrowLeftRight } from 'lucide-react';
import dashboardPreviewImg from '../../../assets/previews/dashboard-preview.jpg';
import analyticsPreviewImg from '../../../assets/previews/analytics-preview.png';
import transactionsPreviewImg from '../../../assets/previews/transactions-preview.jpg';

interface PreviewShowcaseItem {
  index: string;
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  icon: React.ReactNode;
  imageSrc: string;
  imageAlt: string;
  routeLabel: string;
}

export const AppPreviewSection: React.FC = () => {
  const previews: PreviewShowcaseItem[] = [
    {
      index: '01',
      id: 'dashboard',
      eyebrow: 'Ringkasan Utama',
      title: 'Dashboard Keuangan Terpadu',
      description:
        'Pantau total saldo gabungan seluruh rekening, pemasukan, pengeluaran bulan berjalan, rasio tabungan, grafik arus kas, serta progres target tabungan Anda dalam satu tampilan ringkas.',
      highlights: ['Total saldo real-time seluruh rekening', 'Grafik perbandingan arus kas periodik'],
      icon: <LayoutDashboard size={18} />,
      imageSrc: dashboardPreviewImg,
      imageAlt: 'Tampilan halaman Dashboard FinTrack',
      routeLabel: 'Dashboard',
    },
    {
      index: '02',
      id: 'analytics',
      eyebrow: 'Statistik & Evaluasi',
      title: 'Analisis Keuangan Mendalam',
      description:
        'Pahami tren pemasukan, pengeluaran, dan saldo bersih dari waktu ke waktu melalui grafik interaktif serta rincian proporsi alokasi belanja berdasarkan kategori.',
      highlights: ['Tren gabungan pemasukan & pengeluaran', 'Distribusi pengeluaran per kategori'],
      icon: <PieChart size={18} />,
      imageSrc: analyticsPreviewImg,
      imageAlt: 'Tampilan halaman Analisis Keuangan FinTrack',
      routeLabel: 'Statistik & Analisis',
    },
    {
      index: '03',
      id: 'transactions',
      eyebrow: 'Pencatatan & Mutasi',
      title: 'Manajemen Riwayat Transaksi',
      description:
        'Telusuri seluruh catatan pemasukan, pengeluaran, maupun transfer antar rekening secara cepat dengan pencarian instan, filter rekening, kategori, periode bulan, dan ekspor CSV.',
      highlights: ['Filter rekening, kategori, dan jenis mutasi', 'Ekspor riwayat transaksi ke CSV'],
      icon: <ArrowLeftRight size={18} />,
      imageSrc: transactionsPreviewImg,
      imageAlt: 'Tampilan halaman Daftar Transaksi FinTrack',
      routeLabel: 'Daftar Transaksi',
    },
  ];

  return (
    <section id="preview-aplikasi" className="ft-app-preview-section">
      <div className="ft-landing-container">
        {/* Editorial Split Header */}
        <div className="ft-section-header ft-section-header-split">
          <div className="ft-section-header-left">
            <span className="ft-eyebrow">Preview Aplikasi</span>
            <h2 className="ft-section-title">
              Antarmuka Nyata yang{' '}
              <span className="ft-serif-accent">Jernih &amp; Terstruktur.</span>
            </h2>
          </div>
          <p className="ft-section-subtitle">
            Lihat langsung bagaimana FinTrack menyajikan ringkasan saldo, grafik
            analisis, hingga riwayat transaksi dalam tampilan yang rapi dan nyaman
            digunakan setiap hari.
          </p>
        </div>

        {/* Editorial Alternating Preview Rows */}
        <div className="ft-app-preview-list">
          {previews.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className={`ft-app-preview-row ${isReversed ? 'is-reversed' : ''}`}
              >
                {/* Copy Column */}
                <div className="ft-app-preview-copy">
                  <div className="ft-app-preview-meta">
                    <span className="ft-app-preview-index">{item.index}</span>
                    <span className="ft-app-preview-tag">
                      {item.icon}
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className="ft-app-preview-title">{item.title}</h3>
                  <p className="ft-app-preview-desc">{item.description}</p>

                  <ul className="ft-app-preview-highlights">
                    {item.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                </div>

                {/* Screenshot Frame Column */}
                <div className="ft-app-preview-visual">
                  <div className="ft-app-preview-frame">
                    <div className="ft-app-preview-chrome">
                      <div className="ft-mockup-window-dots" aria-hidden="true">
                        <span className="ft-mockup-dot red" />
                        <span className="ft-mockup-dot yellow" />
                        <span className="ft-mockup-dot green" />
                      </div>
                      <span className="ft-app-preview-route">{item.routeLabel}</span>
                    </div>
                    <div className="ft-app-preview-img-wrap">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="ft-app-preview-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
