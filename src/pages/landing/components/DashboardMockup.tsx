import React from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

export const DashboardMockup: React.FC = () => {
  const chartMonths = [
    { name: 'Jan', incH: '48%', expH: '26%' },
    { name: 'Feb', incH: '60%', expH: '34%' },
    { name: 'Mar', incH: '55%', expH: '30%' },
    { name: 'Apr', incH: '70%', expH: '28%' },
    { name: 'Mei', incH: '85%', expH: '32%' },
    { name: 'Jun', incH: '95%', expH: '22%' },
  ];

  return (
    <div className="ft-mockup-wrapper">
      {/* Main SaaS Window Frame */}
      <div className="ft-dashboard-mockup">
        {/* Window Chrome Header */}
        <div className="ft-mockup-window-header">
          <div className="ft-mockup-window-dots">
            <span className="ft-mockup-dot red" />
            <span className="ft-mockup-dot yellow" />
            <span className="ft-mockup-dot green" />
          </div>
          <div className="ft-mockup-window-title">
            <span className="ft-mockup-window-dot" aria-hidden="true" />
            <span>Tampilan Dashboard</span>
          </div>
          <div className="ft-mockup-window-badge">Preview Dashboard</div>
        </div>

        {/* Mockup Body */}
        <div className="ft-mockup-body">
          {/* Greeting Bar */}
          <div className="ft-mockup-greeting">
            <div>
              <h4 className="ft-mockup-greeting-title">
                Ringkasan Finansialmu, Budi!
              </h4>
              <p className="ft-mockup-greeting-sub">
                Berikut ringkasan kondisi keuanganmu hari ini.
              </p>
            </div>
            <div className="ft-mockup-action-btn">
              <Plus size={12} />
              <span>Tambah Transaksi</span>
            </div>
          </div>

          {/* 4 Stat Cards */}
          <div className="ft-mockup-stats">
            {/* Stat 1 */}
            <div className="ft-mockup-stat">
              <div className="ft-mockup-stat-header">
                <span className="ft-mockup-stat-label">Total Saldo</span>
                <div
                  className="ft-mockup-stat-icon"
                  style={{ backgroundColor: 'rgba(52, 120, 246, 0.1)', color: '#3478F6' }}
                >
                  <Wallet size={13} />
                </div>
              </div>
              <span className="ft-mockup-stat-val">Rp 36.000.000</span>
              <span
                className="ft-mockup-stat-badge"
                style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}
              >
                Surplus
              </span>
            </div>

            {/* Stat 2 */}
            <div className="ft-mockup-stat">
              <div className="ft-mockup-stat-header">
                <span className="ft-mockup-stat-label">Pemasukan</span>
                <div
                  className="ft-mockup-stat-icon"
                  style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}
                >
                  <TrendingUp size={13} />
                </div>
              </div>
              <span className="ft-mockup-stat-val">Rp 40.000.000</span>
              <span
                className="ft-mockup-stat-badge"
                style={{ backgroundColor: 'rgba(52, 120, 246, 0.1)', color: '#3478F6' }}
              >
                Bulan Berjalan
              </span>
            </div>

            {/* Stat 3 */}
            <div className="ft-mockup-stat">
              <div className="ft-mockup-stat-header">
                <span className="ft-mockup-stat-label">Pengeluaran</span>
                <div
                  className="ft-mockup-stat-icon"
                  style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#EF4444' }}
                >
                  <TrendingDown size={13} />
                </div>
              </div>
              <span className="ft-mockup-stat-val">Rp 4.000.000</span>
              <span
                className="ft-mockup-stat-badge"
                style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}
              >
                Terkontrol
              </span>
            </div>

            {/* Stat 4 */}
            <div className="ft-mockup-stat">
              <div className="ft-mockup-stat-header">
                <span className="ft-mockup-stat-label">Rasio Tabungan</span>
                <div
                  className="ft-mockup-stat-icon"
                  style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)', color: '#8B5CF6' }}
                >
                  <PiggyBank size={13} />
                </div>
              </div>
              <span className="ft-mockup-stat-val">90%</span>
              <span
                className="ft-mockup-stat-badge"
                style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}
              >
                Optimal
              </span>
            </div>
          </div>

          {/* Split Row: Mini Chart & Recent Transactions */}
          <div className="ft-mockup-split">
            {/* Chart Box */}
            <div className="ft-mockup-box">
              <div className="ft-mockup-box-title">
                <span>Arus Kas Bulanan</span>
                <span style={{ fontSize: '0.62rem', color: '#64748B' }}>Semester 1</span>
              </div>
              <div className="ft-mockup-chart-bars">
                {chartMonths.map((m) => (
                  <div key={m.name} className="ft-mockup-bar-group">
                    <div className="ft-mockup-bars">
                      <div
                        className="ft-mockup-bar income"
                        style={{ height: m.incH }}
                        title="Pemasukan"
                      />
                      <div
                        className="ft-mockup-bar expense"
                        style={{ height: m.expH }}
                        title="Pengeluaran"
                      />
                    </div>
                    <span className="ft-mockup-bar-label">{m.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Transactions Box */}
            <div className="ft-mockup-box">
              <div className="ft-mockup-box-title">
                <span>Transaksi Terbaru</span>
                <span style={{ fontSize: '0.62rem', color: '#3478F6', fontWeight: 600 }}>
                  Lihat Semua
                </span>
              </div>
              <div className="ft-mockup-tx-list">
                <div className="ft-mockup-tx-item">
                  <div className="ft-mockup-tx-left">
                    <div
                      className="ft-mockup-tx-icon"
                      style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10B981' }}
                    >
                      <ArrowUpRight size={12} />
                    </div>
                    <div className="ft-mockup-tx-info">
                      <span className="ft-mockup-tx-name">Gaji Pokok</span>
                      <span className="ft-mockup-tx-date">Pekerjaan</span>
                    </div>
                  </div>
                  <span className="ft-mockup-tx-amt income">+Rp 30.000.000</span>
                </div>

                <div className="ft-mockup-tx-item">
                  <div className="ft-mockup-tx-left">
                    <div
                      className="ft-mockup-tx-icon"
                      style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10B981' }}
                    >
                      <ArrowUpRight size={12} />
                    </div>
                    <div className="ft-mockup-tx-info">
                      <span className="ft-mockup-tx-name">Dividen Investasi</span>
                      <span className="ft-mockup-tx-date">Investasi</span>
                    </div>
                  </div>
                  <span className="ft-mockup-tx-amt income">+Rp 10.000.000</span>
                </div>

                <div className="ft-mockup-tx-item">
                  <div className="ft-mockup-tx-left">
                    <div
                      className="ft-mockup-tx-icon"
                      style={{ backgroundColor: 'rgba(239, 68, 68, 0.12)', color: '#EF4444' }}
                    >
                      <ArrowDownRight size={12} />
                    </div>
                    <div className="ft-mockup-tx-info">
                      <span className="ft-mockup-tx-name">Belanja Bulanan</span>
                      <span className="ft-mockup-tx-date">Kebutuhan</span>
                    </div>
                  </div>
                  <span className="ft-mockup-tx-amt expense">-Rp 3.500.000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
