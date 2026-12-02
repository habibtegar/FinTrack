import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-features',
    question: 'Apa saja fitur utama yang tersedia di FinTrack?',
    answer:
      'FinTrack menyediakan pencatatan pemasukan dan pengeluaran, pengelolaan Multi Rekening (dompet tunai, bank, dan e-wallet) lengkap dengan transfer antar rekening, Kalender Transaksi harian, kustomisasi kategori, Target Tabungan, batas anggaran bulanan, grafik Analisis Keuangan, serta ekspor/cadangan data CSV dan JSON.',
  },
  {
    id: 'faq-account',
    question: 'Apakah FinTrack gratis dan bagaimana cara membuat akun?',
    answer:
      'Ya, FinTrack dapat digunakan secara gratis tanpa biaya langganan maupun iklan. Anda cukup menekan tombol Daftar, lalu mengisi nama lengkap, alamat email, dan kata sandi untuk langsung mulai mencatat keuangan Anda.',
  },
  {
    id: 'faq-security',
    question: 'Di mana data keuangan saya disimpan dan bagaimana privasinya?',
    answer:
      'Data akun, rekening, kategori, dan seluruh catatan transaksi Anda disimpan secara lokal di penyimpanan browser pada perangkat yang Anda gunakan dan dipisahkan berdasarkan akun pengguna. Data Anda tidak dibagikan ke pihak ketiga dan Anda memiliki kendali penuh untuk mencadangkan, mengatur ulang, maupun menghapus data akun melalui halaman Pengaturan.',
  },
  {
    id: 'faq-accounts',
    question: 'Bagaimana cara kerja fitur Multi Rekening dan Transfer Saldo?',
    answer:
      'Anda dapat membuat beberapa sumber dana seperti Dompet Tunai, Rekening Bank, atau E-Wallet di menu Rekening. Setiap transaksi dapat dihubungkan ke rekening terkait sehingga saldo masing-masing rekening terhitung otomatis. Jika Anda memindahkan dana antar rekening menggunakan fitur Transfer Saldo, mutasi tersebut tidak dihitung ganda sebagai pemasukan atau pengeluaran umum.',
  },
  {
    id: 'faq-backup',
    question: 'Apakah riwayat transaksi bisa diekspor atau dicadangkan?',
    answer:
      'Tentu. Di halaman Transaksi maupun Analisis tersedia tombol Ekspor CSV untuk mengunduh laporan dalam format spreadsheet. Selain itu, melalui menu Pengaturan Anda dapat melakukan Ekspor JSON sebagai cadangan penuh dan mengimpornya kembali kapan saja.',
  },
  {
    id: 'faq-devices',
    question: 'Apakah FinTrack nyaman digunakan di ponsel dan mendukung mode gelap?',
    answer:
      'Ya. Antarmuka FinTrack dirancang responsif untuk desktop, tablet, dan smartphone lengkap dengan menu drawer yang nyaman di layar kecil. Anda juga dapat memilih mode tampilan Terang, Gelap, atau mengikuti pengaturan sistem melalui menu Pengaturan.',
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="ft-faq-section">
      <div className="ft-landing-container">
        <div className="ft-faq-grid">
          {/* Left Editorial Intro */}
          <div className="ft-faq-intro ft-reveal">
            <span className="ft-eyebrow">FAQ</span>
            <h2 className="ft-section-title">
              Pertanyaan yang{' '}
              <span className="ft-serif-accent">Sering Diajukan.</span>
            </h2>
            <p className="ft-faq-intro-desc">
              Temukan jawaban ringkas mengenai fitur, pengelolaan akun,
              penyimpanan data, dan cara penggunaan FinTrack sehari-hari.
            </p>
          </div>

          {/* Right Accordion List */}
          <div
            className="ft-faq-list ft-reveal"
            style={{ '--ft-reveal-delay': '80ms' } as React.CSSProperties}
            role="region"
            aria-label="Daftar Pertanyaan Umum"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`ft-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="ft-faq-trigger"
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    id={`${item.id}-button`}
                  >
                    <span className="ft-faq-trigger-left">
                      <span className="ft-faq-index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="ft-faq-question">{item.question}</span>
                    </span>
                    <span className="ft-faq-icon" aria-hidden="true">
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    aria-labelledby={`${item.id}-button`}
                    className="ft-faq-panel"
                  >
                    <div className="ft-faq-panel-inner">
                      <p className="ft-faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
