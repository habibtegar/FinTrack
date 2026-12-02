import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import type { Account } from '../types/finance';
import { AccountIcon } from '../components/common/AccountIcon';
import { AccountModal } from '../components/accounts/AccountModal';
import { TransferModal } from '../components/accounts/TransferModal';
import { AccountDetailView } from '../components/accounts/AccountDetailView';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Button } from '../components/common/Button';
import {
  Wallet,
  Plus,
  ArrowLeftRight,
  Eye,
  Edit2,
  Trash2,
  Layers,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const AccountsPage: React.FC = () => {
  const {
    accounts,
    totalAccountsBalance,
    getAccountStats,
    deleteAccount,
    userProfile,
  } = useFinance();

  // Modals & views state
  const [selectedAccountForDetail, setSelectedAccountForDetail] = useState<Account | null>(null);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState<boolean>(false);
  const [accountToEdit, setAccountToEdit] = useState<Account | null>(null);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState<boolean>(false);
  const [transferSourceId, setTransferSourceId] = useState<string | undefined>(undefined);
  const [accountToDelete, setAccountToDelete] = useState<Account | null>(null);

  // If a detail view is active, render AccountDetailView
  if (selectedAccountForDetail) {
    const liveAccount = accounts.find((a) => a.id === selectedAccountForDetail.id);
    if (!liveAccount) {
      setSelectedAccountForDetail(null);
    } else {
      return (
        <div className="ft-page-container">
          <AccountDetailView
            account={liveAccount}
            onBack={() => setSelectedAccountForDetail(null)}
            onEdit={(acc) => {
              setAccountToEdit(acc);
              setIsAccountModalOpen(true);
            }}
            onTransfer={(srcId) => {
              setTransferSourceId(srcId);
              setIsTransferModalOpen(true);
            }}
          />

          {/* Account Edit Modal */}
          {isAccountModalOpen && (
            <AccountModal
              isOpen={isAccountModalOpen}
              onClose={() => {
                setIsAccountModalOpen(false);
                setAccountToEdit(null);
              }}
              accountToEdit={accountToEdit}
            />
          )}

          {/* Transfer Modal */}
          {isTransferModalOpen && (
            <TransferModal
              isOpen={isTransferModalOpen}
              onClose={() => {
                setIsTransferModalOpen(false);
                setTransferSourceId(undefined);
              }}
              defaultSourceAccountId={transferSourceId}
            />
          )}
        </div>
      );
    }
  }

  const handleOpenAddModal = () => {
    setAccountToEdit(null);
    setIsAccountModalOpen(true);
  };

  const handleOpenEditModal = (acc: Account, e: React.MouseEvent) => {
    e.stopPropagation();
    setAccountToEdit(acc);
    setIsAccountModalOpen(true);
  };

  const handleOpenTransferModal = (sourceId?: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setTransferSourceId(sourceId);
    setIsTransferModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (accountToDelete) {
      deleteAccount(accountToDelete.id);
      setAccountToDelete(null);
    }
  };

  const getAccountTypeLabel = (type: string) => {
    switch (type) {
      case 'cash':
        return 'Tunai';
      case 'bank':
        return 'Bank';
      case 'ewallet':
        return 'E-Wallet';
      default:
        return 'Lainnya';
    }
  };

  return (
    <div className="ft-page-container ft-accounts-page">
      {/* Page Header */}
      <div className="ft-page-header">
        <div className="ft-page-header-content">
          <span className="ft-eyebrow">Sumber Dana</span>
          <h1 className="ft-page-title">
            Rekening <span className="ft-serif-accent">Saya</span>
          </h1>
          <p className="ft-page-subtitle">
            Kelola dompet tunai, rekening bank, dan saldo e-wallet secara mandiri dan terintegrasi.
          </p>
        </div>
        <div className="ft-page-header-actions">
          <Button
            variant="ghost"
            size="md"
            onClick={() => handleOpenTransferModal()}
            className="ft-btn-transfer-header"
            disabled={accounts.length < 2}
          >
            <ArrowLeftRight size={17} />
            Transfer Saldo
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleOpenAddModal}
            className="ft-btn-add-account"
          >
            <Plus size={17} />
            Tambah Rekening
          </Button>
        </div>
      </div>

      {/* Hero Card: Total Saldo Seluruh Rekening */}
      <div className="ft-accounts-hero-card">
        <div className="ft-accounts-hero-left">
          <div className="ft-accounts-hero-icon-bubble">
            <Wallet size={28} />
          </div>
          <div className="ft-accounts-hero-details">
            <div className="ft-accounts-hero-tag-row">
              <span className="ft-hero-stat-badge">Total Saldo Seluruh Rekening</span>
              <span className="ft-hero-count-pill">{accounts.length} Rekening Aktif</span>
            </div>
            <div className="ft-accounts-hero-amount">
              {formatCurrency(totalAccountsBalance, userProfile.currencySymbol)}
            </div>
            <p className="ft-accounts-hero-note">
              Akumulasi saldo terkini dihitung secara otomatis dari seluruh rekening terdaftar.
            </p>
          </div>
        </div>

        <div className="ft-accounts-hero-right">
          <button
            type="button"
            className="ft-hero-quick-action"
            onClick={() => handleOpenTransferModal()}
            disabled={accounts.length < 2}
          >
            <div className="ft-quick-icon transfer">
              <ArrowLeftRight size={20} />
            </div>
            <div className="ft-quick-text">
              <span className="ft-quick-title">Transfer Dana</span>
              <span className="ft-quick-desc">Pindah saldo antar rekening</span>
            </div>
          </button>
          <button
            type="button"
            className="ft-hero-quick-action"
            onClick={handleOpenAddModal}
          >
            <div className="ft-quick-icon add">
              <Plus size={20} />
            </div>
            <div className="ft-quick-text">
              <span className="ft-quick-title">Buka Rekening Baru</span>
              <span className="ft-quick-desc">Bank, tunai, atau e-wallet</span>
            </div>
          </button>
        </div>
      </div>

      {/* Account Cards Section */}
      <div className="ft-accounts-section">
        <div className="ft-accounts-section-header">
          <div>
            <h2 className="ft-accounts-section-title">Daftar Rekening</h2>
            <span className="ft-accounts-section-desc">
              Pilih rekening untuk melihat rincian saldo dan riwayat transaksi lengkap.
            </span>
          </div>
        </div>

        {accounts.length === 0 ? (
          <div className="ft-empty-state-card">
            <Layers size={40} className="ft-empty-icon" />
            <h3 className="ft-empty-title">Belum Ada Rekening</h3>
            <p className="ft-empty-desc">
              Tambahkan rekening pertama Anda untuk mulai mengelola pos-pos keuangan Anda.
            </p>
            <Button variant="primary" onClick={handleOpenAddModal}>
              <Plus size={16} />
              Tambah Rekening Pertama
            </Button>
          </div>
        ) : (
          <div className="ft-accounts-grid">
            {accounts.map((acc) => {
              const stats = getAccountStats(acc.id);
              const currentBalance = stats ? stats.currentBalance : acc.initialBalance;
              const txCount = stats ? stats.transactionCount : 0;
              const income = stats ? stats.income : 0;
              const expense = stats ? stats.expense : 0;
              const typeColor = acc.color || '#3478F6';

              return (
                <div
                  key={acc.id}
                  className="ft-account-card"
                  onClick={() => setSelectedAccountForDetail(acc)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedAccountForDetail(acc);
                    }
                  }}
                >
                  {/* Card Header */}
                  <div className="ft-account-card-header">
                    <div className="ft-account-card-brand">
                      <div
                        className="ft-account-card-icon"
                        style={{
                          backgroundColor: `${typeColor}18`,
                          color: typeColor,
                          borderColor: `${typeColor}35`,
                        }}
                      >
                        <AccountIcon name={acc.icon} size={22} />
                      </div>
                      <div className="ft-account-card-name-box">
                        <div className="ft-account-card-badges">
                          <span
                            className="ft-account-type-badge"
                            style={{
                              backgroundColor: `${typeColor}15`,
                              color: typeColor,
                              borderColor: `${typeColor}30`,
                            }}
                          >
                            {getAccountTypeLabel(acc.type)}
                          </span>
                          {acc.isDefault && (
                            <span className="ft-badge-default">Utama</span>
                          )}
                        </div>
                        <h3 className="ft-account-card-name" title={acc.name}>
                          {acc.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Balance Display */}
                  <div className="ft-account-card-balance-box">
                    <span className="ft-account-card-balance-label">Saldo Saat Ini</span>
                    <div className="ft-account-card-balance-value">
                      {formatCurrency(currentBalance, userProfile.currencySymbol)}
                    </div>
                  </div>

                  {/* Summary Mini Row */}
                  <div className="ft-account-card-mini-stats">
                    <div className="ft-card-mini-stat">
                      <span className="ft-mini-stat-label">
                        <ArrowUpRight size={12} className="text-emerald-500" /> Masuk
                      </span>
                      <span className="ft-mini-stat-val text-emerald-600">
                        {formatCurrency(income, userProfile.currencySymbol)}
                      </span>
                    </div>
                    <div className="ft-card-mini-stat">
                      <span className="ft-mini-stat-label">
                        <ArrowDownLeft size={12} className="text-rose-500" /> Keluar
                      </span>
                      <span className="ft-mini-stat-val text-rose-600">
                        {formatCurrency(expense, userProfile.currencySymbol)}
                      </span>
                    </div>
                    <div className="ft-card-mini-stat">
                      <span className="ft-mini-stat-label">Transaksi</span>
                      <span className="ft-mini-stat-val">{txCount}</span>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div
                    className="ft-account-card-footer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="ft-account-card-btn detail"
                      onClick={() => setSelectedAccountForDetail(acc)}
                      title="Lihat Detail & Riwayat Transaksi"
                    >
                      <Eye size={15} />
                      <span>Detail</span>
                    </button>
                    <button
                      type="button"
                      className="ft-account-card-btn transfer"
                      onClick={(e) => handleOpenTransferModal(acc.id, e)}
                      title="Transfer dari rekening ini"
                      disabled={accounts.length < 2}
                    >
                      <ArrowLeftRight size={15} />
                      <span>Transfer</span>
                    </button>
                    <button
                      type="button"
                      className="ft-account-card-btn edit"
                      onClick={(e) => handleOpenEditModal(acc, e)}
                      title="Edit Rekening"
                    >
                      <Edit2 size={15} />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      className="ft-account-card-btn delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAccountToDelete(acc);
                      }}
                      title="Hapus Rekening"
                      disabled={accounts.length <= 1}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add / Edit Account Modal */}
      {isAccountModalOpen && (
        <AccountModal
          isOpen={isAccountModalOpen}
          onClose={() => {
            setIsAccountModalOpen(false);
            setAccountToEdit(null);
          }}
          accountToEdit={accountToEdit}
        />
      )}

      {/* Transfer Modal */}
      {isTransferModalOpen && (
        <TransferModal
          isOpen={isTransferModalOpen}
          onClose={() => {
            setIsTransferModalOpen(false);
            setTransferSourceId(undefined);
          }}
          defaultSourceAccountId={transferSourceId}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {accountToDelete && (
        <ConfirmDialog
          isOpen={Boolean(accountToDelete)}
          title="Hapus Rekening"
          message={`Apakah Anda yakin ingin menghapus rekening "${accountToDelete.name}"? Pastikan tidak ada transaksi yang masih terhubung dengan rekening ini.`}
          confirmLabel="Hapus Rekening"
          cancelLabel="Batal"
          variant="danger"
          onConfirm={handleConfirmDelete}
          onCancel={() => setAccountToDelete(null)}
        />
      )}
    </div>
  );
};
