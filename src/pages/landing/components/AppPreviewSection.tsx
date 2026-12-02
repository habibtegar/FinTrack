import React from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  CalendarDays,
  Wallet,
  Tags,
} from 'lucide-react';
import dashboardPreviewImg from '../../../assets/previews/dashboard-preview.jpg';
import transactionsPreviewImg from '../../../assets/previews/transactions-preview.jpg';
import analyticsPreviewImg from '../../../assets/previews/analytics-preview.png';
import calendarPreviewImg from '../../../assets/previews/calendar-preview.jpg';
import accountsPreviewImg from '../../../assets/previews/accounts-preview.jpg';
import categoriesPreviewImg from '../../../assets/previews/categories-preview.jpg';

interface PreviewCardItem {
  index: string;
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  imageSrc: string;
  imageAlt: string;
  routeLabel: string;
}

const PREVIEW_ITEMS: PreviewCardItem[] = [
  {
    index: '01',
    id: 'dashboard',
    eyebrow: 'Ringkasan Utama',
    title: 'Dashboard',
    description:
      'Pantau total saldo seluruh rekening, pemasukan, pengeluaran bulan ini, rasio tabungan, grafik arus kas, dan target tabungan secara ringkas.',
    icon: <LayoutDashboard size={15} />,
    imageSrc: dashboardPreviewImg,
    imageAlt: 'Tampilan halaman Dashboard FinTrack',
    routeLabel: 'Dashboard',
  },
  {
    index: '02',
    id: 'transactions',
    eyebrow: 'Mutasi & Arus Kas',
    title: 'Transaksi',
    description:
      'Catat, cari, dan saring seluruh pemasukan, pengeluaran, serta transfer antar rekening lengkap dengan fitur ekspor CSV.',
    icon: <ArrowLeftRight size={15} />,
    imageSrc: transactionsPreviewImg,
    imageAlt: 'Tampilan halaman Daftar Transaksi FinTrack',
    routeLabel: 'Transaksi',
  },
  {
    index: '03',
    id: 'analytics',
    eyebrow: 'Statistik & Evaluasi',
    title: 'Analisis Keuangan',
    description:
      'Amati tren pemasukan, pengeluaran, saldo bersih antarbulan, serta distribusi proporsi belanja berdasarkan kategori secara visual.',
    icon: <PieChart size={15} />,
    imageSrc: analyticsPreviewImg,
    imageAlt: 'Tampilan halaman Analisis Keuangan FinTrack',
    routeLabel: 'Analisis',
  },
  {
    index: '04',
    id: 'calendar',
    eyebrow: 'Linimasa Harian',
    title: 'Kalender Transaksi',
    description:
      'Tinjau indikator pemasukan dan pengeluaran di setiap tanggal beserta rincian mutasi harian dalam kalender bulanan.',
    icon: <CalendarDays size={15} />,
    imageSrc: calendarPreviewImg,
    imageAlt: 'Tampilan halaman Kalender Transaksi FinTrack',
    routeLabel: 'Kalender',
  },
  {
    index: '05',
    id: 'accounts',
    eyebrow: 'Multi Sumber Dana',
    title: 'Rekening',
    description:
      'Kelola dompet tunai, rekening bank, dan e-wallet secara mandiri dengan perhitungan saldo otomatis dan transfer antar rekening.',
    icon: <Wallet size={15} />,
    imageSrc: accountsPreviewImg,
    imageAlt: 'Tampilan halaman Rekening Saya FinTrack',
    routeLabel: 'Rekening',
  },
  {
    index: '06',
    id: 'categories',
    eyebrow: 'Klasifikasi Dana',
    title: 'Kategori',
    description:
      'Atur dan kustomisasi kategori pemasukan maupun pengeluaran dengan pilihan ikon serta warna agar laporan lebih rapi.',
    icon: <Tags size={15} />,
    imageSrc: categoriesPreviewImg,
    imageAlt: 'Tampilan halaman Manajemen Kategori FinTrack',
    routeLabel: 'Kategori',
  },
];

export const AppPreviewSection: React.FC = () => {
  return (
    <section id="preview-aplikasi" className="ft-app-preview-section">
      <div className="ft-landing-container">
        {/* Editorial Split Header */}
        <div className="ft-section-header ft-section-header-split ft-reveal">
          <div className="ft-section-header-left">
            <span className="ft-eyebrow">Preview Aplikasi</span>
            <h2 className="ft-section-title">
              Enam Halaman Utama dalam{' '}
              <span className="ft-serif-accent">Satu Pengalaman Jernih.</span>
            </h2>
          </div>
          <p className="ft-section-subtitle">
            Lihat tampilan nyata seluruh modul FinTrack yang dirancang seragam,
            minimalis, dan nyaman digunakan untuk mengatur keuangan pribadi.
          </p>
        </div>

        {/* Uniform 3x2 Editorial Grid */}
        <div className="ft-preview-grid-3x2">
          {PREVIEW_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="ft-preview-grid-card ft-reveal"
              style={{ '--ft-reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
            >
              {/* Screenshot Container */}
              <div className="ft-preview-grid-media">
                <div className="ft-app-preview-chrome">
                  <div className="ft-mockup-window-dots" aria-hidden="true">
                    <span className="ft-mockup-dot red" />
                    <span className="ft-mockup-dot yellow" />
                    <span className="ft-mockup-dot green" />
                  </div>
                  <span className="ft-app-preview-route">{item.routeLabel}</span>
                </div>
                <div className="ft-preview-grid-img-box">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="ft-preview-grid-img"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Card Text Below Screenshot */}
              <div className="ft-preview-grid-body">
                <div className="ft-app-preview-meta">
                  <span className="ft-app-preview-index">{item.index}</span>
                  <span className="ft-app-preview-tag">
                    {item.icon}
                    {item.eyebrow}
                  </span>
                </div>
                <h3 className="ft-preview-grid-title">{item.title}</h3>
                <p className="ft-preview-grid-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
