import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  CalendarDays,
  Wallet,
  Tags,
  PieChart,
  Settings,
  User,
  X,
  LogOut,
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import type { NavigationTab } from '../../types/finance';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { FinTrackIcon } from '../common/FinTrackLogo';
import { navigateTo } from '../../utils/navigation';

interface NavItem {
  id: NavigationTab;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  isActive?: (tab: NavigationTab) => boolean;
}

export const Sidebar: React.FC = () => {
  const {
    currentTab,
    setCurrentTab,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
    transactions,
  } = useFinance();

  const { user, logout } = useAuth();
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  // Prevent background scrolling when mobile sidebar drawer is open
  useEffect(() => {
    if (isMobileSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileSidebarOpen]);

  // Desktop navigation items (preserved original desktop items)
  const desktopNavItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={19} />,
    },
    {
      id: 'transactions',
      label: 'Transaksi',
      icon: <ArrowLeftRight size={19} />,
      badge: transactions.length,
    },
    {
      id: 'calendar',
      label: 'Kalender Transaksi',
      icon: <CalendarDays size={19} />,
    },
    {
      id: 'accounts',
      label: 'Rekening',
      icon: <Wallet size={19} />,
    },
    {
      id: 'categories',
      label: 'Kategori',
      icon: <Tags size={19} />,
    },
    {
      id: 'analytics',
      label: 'Analisis',
      icon: <PieChart size={19} />,
    },
    {
      id: 'settings',
      label: 'Pengaturan',
      icon: <Settings size={19} />,
    },
  ];

  // Mobile drawer navigation items
  const mobileNavItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={20} />,
      isActive: (tab) => tab === 'dashboard',
    },
    {
      id: 'transactions',
      label: 'Transaksi',
      icon: <ArrowLeftRight size={20} />,
      badge: transactions.length,
      isActive: (tab) => tab === 'transactions' || tab === 'categories',
    },
    {
      id: 'calendar',
      label: 'Kalender Transaksi',
      icon: <CalendarDays size={20} />,
      isActive: (tab) => tab === 'calendar',
    },
    {
      id: 'accounts',
      label: 'Rekening',
      icon: <Wallet size={20} />,
      isActive: (tab) => tab === 'accounts',
    },
    {
      id: 'analytics',
      label: 'Analisis',
      icon: <PieChart size={20} />,
      isActive: (tab) => tab === 'analytics',
    },
    {
      id: 'settings',
      label: 'Profil',
      icon: <User size={20} />,
      isActive: (tab) => tab === 'settings',
    },
  ];

  const handleNavClick = (tab: NavigationTab) => {
    setCurrentTab(tab);
    setIsMobileSidebarOpen(false);
  };

  const handleLogoClick = () => {
    setIsMobileSidebarOpen(false);
    navigateTo('/');
  };

  const handleConfirmLogout = () => {
    setIsLogoutConfirmOpen(false);
    logout();
  };

  const userName = user?.name || 'Pengguna FinTrack';
  const userEmail = user?.email || 'user@fintrack.id';
  const userAvatar = user?.avatar || userName.slice(0, 2).toUpperCase();

  return (
    <>
      {/* Mobile backdrop overlay with smooth fade */}
      <div
        className={`ft-sidebar-backdrop ${isMobileSidebarOpen ? 'ft-sidebar-backdrop-open' : ''}`}
        onClick={() => setIsMobileSidebarOpen(false)}
        aria-hidden={!isMobileSidebarOpen}
      />

      <aside className={`ft-sidebar ${isMobileSidebarOpen ? 'ft-sidebar-open' : ''}`}>
        {/* Brand Header */}
        <div className="ft-sidebar-header">
          <button
            type="button"
            className="ft-brand"
            onClick={handleLogoClick}
            title="Kembali ke Halaman Utama FinTrack"
            aria-label="Kembali ke Halaman Utama FinTrack"
          >
            <div className="ft-brand-icon" style={{ overflow: 'hidden' }}>
              <FinTrackIcon size="100%" className="ft-brand-svg" />
            </div>
            <div className="ft-brand-text">
              <span className="ft-brand-title">FinTrack</span>
              <span className="ft-brand-sub">Personal Finance</span>
            </div>
          </button>
          <button
            type="button"
            className="ft-sidebar-close-btn"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Tutup menu sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="ft-sidebar-nav ft-sidebar-nav-desktop" aria-label="Navigasi Utama Desktop">
          <p className="ft-nav-group-label">MENU UTAMA</p>
          <ul className="ft-nav-list">
            {desktopNavItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <li key={item.id} className="ft-nav-item">
                  <button
                    type="button"
                    className={`ft-nav-link ${isActive ? 'ft-nav-link-active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    <span className="ft-nav-icon">{item.icon}</span>
                    <span className="ft-nav-text">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className={`ft-nav-badge ${isActive ? 'ft-nav-badge-active' : ''}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Navigation Links */}
        <nav className="ft-sidebar-nav ft-sidebar-nav-mobile" aria-label="Navigasi Utama Mobile">
          <p className="ft-nav-group-label">MENU UTAMA</p>
          <ul className="ft-nav-list">
            {mobileNavItems.map((item) => {
              const isActive = item.isActive ? item.isActive(currentTab) : currentTab === item.id;
              return (
                <li key={item.id} className="ft-nav-item">
                  <button
                    type="button"
                    className={`ft-nav-link ft-mobile-nav-link ${isActive ? 'ft-nav-link-active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    <span className="ft-nav-icon">{item.icon}</span>
                    <span className="ft-nav-text">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className={`ft-nav-badge ${isActive ? 'ft-nav-badge-active' : ''}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Refined Sidebar Footer: User Profile & Logout */}
        <div className="ft-sidebar-footer">
          <div className="ft-sidebar-user-card">
            <div
              className="ft-sidebar-user-info"
              onClick={() => handleNavClick('settings')}
              role="button"
              tabIndex={0}
              title="Buka Pengaturan Akun"
            >
              <div className="ft-sidebar-avatar">
                <span>{userAvatar}</span>
              </div>
              <div className="ft-sidebar-user-details">
                <span className="ft-sidebar-user-name">{userName}</span>
                <span className="ft-sidebar-user-email">{userEmail}</span>
              </div>
            </div>

            <button
              type="button"
              className="ft-sidebar-logout-btn"
              onClick={() => setIsLogoutConfirmOpen(true)}
              title="Keluar dari Akun"
              aria-label="Keluar dari akun"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Logout Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isLogoutConfirmOpen}
        title="Keluar dari Akun"
        message={`Apakah Anda yakin ingin keluar dari akun FinTrack (${userEmail})? Sesi Anda akan diakhiri.`}
        confirmLabel="Ya, Keluar"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setIsLogoutConfirmOpen(false)}
      />
    </>
  );
};
