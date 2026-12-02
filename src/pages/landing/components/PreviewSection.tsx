import React from 'react';
import {
  TrendingUp,
  LayoutDashboard,
  ArrowLeftRight,
  Tags,
  PieChart,
  Settings,
  Wallet,
  TrendingDown,
  PiggyBank,
  Zap,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { FinTrackIcon } from '../../../components/common/FinTrackLogo';

export const PreviewSection: React.FC = () => {
  return (
    <section id="preview" className="ft-preview-section">
      <div className="ft-landing-container">
        {/* Section Header */}
        <div className="ft-section-header">
          <span className="ft-section-badge">Preview Dashboard</span>
          <h2 className="ft-section-title">
            Visualisasi Lengkap dalam Satu Tampilan
          </h2>
          <p className="ft-section-subtitle">
            Tidak perlu lagi mencatat di buku catatan manual atau spreadsheet yang rumit.
            FinTrack menyajikan seluruh data keuangan Anda secara rapi, real-time,
            dan mudah dimengerti.
          </p>
        </div>

        {/* Dashboard Showcase Window */}
        <div className="ft-preview-container">
          <div className="ft-preview-inner">
            {/* Mini Sidebar Preview */}
            <aside className="ft-preview-sidebar">
              <div className="ft-preview-sidebar-brand">
                <div
                  className="ft-nav-brand-icon"
                  style={{ width: '32px', height: '32px', overflow: 'hidden' }}
                >
                  <FinTrackIcon size="100%" />
                </div>
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A' }}>
                    FinTrack
                  </div>
                  <div style={{ fontSize: '0.62rem', color: '#3478F6', fontWeight: 600 }}>
                    Personal Finance
                  </div>
                </div>
              </div>

              <div className="ft-preview-menu">
                <div className="ft-preview-menu-item active">
                  <LayoutDashboard size={15} />
                  <span>Dashboard</span>
                </div>
                <div className="ft-preview-menu-item">
                  <ArrowLeftRight size={15} />
                  <span>Transaksi</span>
                </div>
                <div className="ft-preview-menu-item">
                  <Tags size={15} />
                  <span>Kategori</span>
                </div>
                <div className="ft-preview-menu-item">
                  <PieChart size={15} />
                  <span>Analisis</span>
                </div>
                <div className="ft-preview-menu-item">
                  <Settings size={15} />
                  <span>Pengaturan</span>
                </div>
              </div>
            </aside>

            {/* Main Content Preview */}
            <div className="ft-preview-content">
              {/* Header */}
              <div className="ft-preview-top-bar">
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A' }}>
                    Ringkasan Finansialmu, Budi Santoso!
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748B' }}>
                    Berikut ringkasan kondisi keuanganmu hari ini.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: '#3478F6',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '6px 14px',
                    borderRadius: '8px',
                  }}
                >
                  + Tambah Transaksi
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="ft-preview-stats-row">
                <div className="ft-preview-stat-card">
                  <div className="ft-preview-stat-top">
                    <span className="ft-preview-stat-lbl">TOTAL SALDO</span>
                    <Wallet size={14} color="#3478F6" />
                  </div>
                  <div className="ft-preview-stat-num">Rp 36.000.000</div>
                  <div className="ft-preview-stat-sub" style={{ color: '#10B981', fontWeight: 600 }}>
                    Surplus • Seluruh arus kas
                  </div>
                </div>

                <div className="ft-preview-stat-card">
                  <div className="ft-preview-stat-top">
                    <span className="ft-preview-stat-lbl">PEMASUKAN</span>
                    <TrendingUp size={14} color="#10B981" />
                  </div>
                  <div className="ft-preview-stat-num">Rp 40.000.000</div>
                  <div className="ft-preview-stat-sub" style={{ color: '#3478F6', fontWeight: 600 }}>
                    Bulan Berjalan
                  </div>
                </div>

                <div className="ft-preview-stat-card">
                  <div className="ft-preview-stat-top">
                    <span className="ft-preview-stat-lbl">PENGELUARAN</span>
                    <TrendingDown size={14} color="#EF4444" />
                  </div>
                  <div className="ft-preview-stat-num">Rp 4.000.000</div>
                  <div className="ft-preview-stat-sub" style={{ color: '#10B981', fontWeight: 600 }}>
                    Terkontrol
                  </div>
                </div>

                <div className="ft-preview-stat-card">
                  <div className="ft-preview-stat-top">
                    <span className="ft-preview-stat-lbl">RASIO TABUNGAN</span>
                    <PiggyBank size={14} color="#8B5CF6" />
                  </div>
                  <div className="ft-preview-stat-num">90%</div>
                  <div className="ft-preview-stat-sub" style={{ color: '#10B981', fontWeight: 600 }}>
                    Optimal (Target &gt; 20%)
                  </div>
                </div>
              </div>

              {/* Dual Panels: Chart & Target Widget */}
              <div className="ft-preview-dual-grid">
                {/* Left Panel: Simulated Cash Flow Chart */}
                <div className="ft-preview-panel">
                  <div className="ft-preview-panel-head">
                    <span>Grafik Arus Kas Bulanan</span>
                    <span style={{ fontSize: '0.7rem', color: '#10B981', fontWeight: 600 }}>
                      Surplus Kas Stabil
                    </span>
                  </div>
                  {/* Visual Chart representation */}
                  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '110px', paddingTop: '10px', gap: '4px', width: '100%' }}>
                    {[
                      { m: 'Jan', inc: 60, exp: 30 },
                      { m: 'Feb', inc: 70, exp: 40 },
                      { m: 'Mar', inc: 65, exp: 35 },
                      { m: 'Apr', inc: 80, exp: 38 },
                      { m: 'Mei', inc: 90, exp: 32 },
                      { m: 'Jun', inc: 100, exp: 25 },
                    ].map((item) => (
                      <div key={item.m} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '80px', width: '100%', justifyContent: 'center' }}>
                          <div
                            style={{
                              width: '40%',
                              maxWidth: '9px',
                              height: `${item.inc}%`,
                              backgroundColor: '#10B981',
                              borderRadius: '3px 3px 0 0',
                            }}
                            title="Pemasukan"
                          />
                          <div
                            style={{
                              width: '40%',
                              maxWidth: '9px',
                              height: `${item.exp}%`,
                              backgroundColor: '#3478F6',
                              borderRadius: '3px 3px 0 0',
                            }}
                            title="Pengeluaran"
                          />
                        </div>
                        <span style={{ fontSize: '0.65rem', color: '#64748B', fontWeight: 600 }}>{item.m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Panel: Savings Goal & Insight */}
                <div className="ft-preview-panel">
                  <div className="ft-preview-panel-head">
                    <span>Target Tabungan</span>
                    <span style={{ fontSize: '0.7rem', color: '#8B5CF6', fontWeight: 600 }}>
                      Aktif
                    </span>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: '#0F172A', marginBottom: '4px' }}>
                      <span>Dana Darurat 6 Bulan</span>
                      <span>85%</span>
                    </div>
                    {/* Progress Bar */}
                    <div style={{ width: '100%', height: '8px', backgroundColor: '#E2E8F0', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div style={{ width: '85%', height: '100%', background: 'linear-gradient(90deg, #3478F6 0%, #10B981 100%)', borderRadius: '9999px' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#64748B', marginTop: '4px' }}>
                      <span>Terkumpul: Rp 42.500.000</span>
                      <span>Target: Rp 50.000.000</span>
                    </div>
                  </div>

                  <div style={{ padding: '8px 10px', backgroundColor: 'rgba(52, 120, 246, 0.08)', borderRadius: '8px', border: '1px solid #BFDBFE' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1D4ED8', marginBottom: '2px' }}>
                      💡 Analisis Finansial
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#334155', lineHeight: 1.35 }}>
                      Pengeluaran bulan ini hanya 10% dari total pemasukan. Kesehatan kas sangat optimal.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Highlights under preview */}
          <div className="ft-preview-highlights">
            <div className="ft-highlight-box">
              <div className="ft-highlight-icon">
                <Zap size={20} />
              </div>
              <div>
                <h4 className="ft-highlight-title">Pencatatan Instan</h4>
                <p className="ft-highlight-desc">
                  Input pengeluaran dan pemasukan dengan cepat, lengkap dengan kalkulasi otomatis saldo riil.
                </p>
              </div>
            </div>

            <div className="ft-highlight-box">
              <div className="ft-highlight-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="ft-highlight-title">Keamanan Terjamin</h4>
                <p className="ft-highlight-desc">
                  Setiap data pengguna terisolasi rapi dan dilindungi sistem autentikasi aman tanpa bocor ke pihak luar.
                </p>
              </div>
            </div>

            <div className="ft-highlight-box">
              <div className="ft-highlight-icon">
                <Smartphone size={20} />
              </div>
              <div>
                <h4 className="ft-highlight-title">Desain Responsif</h4>
                <p className="ft-highlight-desc">
                  Pengalaman penggunaan yang mulus baik melalui layar laptop, tablet, hingga smartphone Anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
