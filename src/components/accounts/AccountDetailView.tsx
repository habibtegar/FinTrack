import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import type { Account, TransactionType } from '../../types/finance';
import { AccountIcon } from '../common/AccountIcon';
import { CategoryIcon } from '../common/CategoryIcon';
import { Button } from '../common/Button';
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  Calendar,
  Edit2,
  Send,
  Layers,
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';

interface AccountDetailViewProps {
  account: Account;
  onBack: () => void;
  onEdit: (account: Account) => void;
  onTransfer: (sourceAccountId?: string) => void;
}

export const AccountDetailView: React.FC<AccountDetailViewProps> = ({
  account,
  onBack,
  onEdit,
  onTransfer,
}) => {
  const { transactions, categories, accounts, getAccountStats, userProfile } = useFinance();

  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [monthFilter, setMonthFilter] = useState<string>('all');

  const stats = useMemo(() => {
    return getAccountStats(account.id);
  }, [account.id, getAccountStats]);

  // All transactions involving this account
  const accountTransactions = useMemo(() => {
    return transactions.filter(
      (t) => t.accountId === account.id || t.toAccountId === account.id
    );
  }, [transactions, account.id]);

  // Filtered transactions for the history view
  const filteredList = useMemo(() => {
    return accountTransactions.filter((tx) => {
      // Type filter
      if (typeFilter !== 'all' && tx.type !== typeFilter) {
        return false;
      }
      // Month filter
      if (monthFilter !== 'all' && !tx.date.startsWith(monthFilter)) {
        return false;
      }
      return true;
    });
  }, [accountTransactions, typeFilter, monthFilter]);

  // Available months for filtering
  const availableMonths = useMemo(() => {
    const set = new Set<string>();
    accountTransactions.forEach((tx) => {
      if (tx.date && tx.date.length >= 7) {
        set.add(tx.date.substring(0, 7));
      }
    });
    return Array.from(set).sort().reverse();
  }, [accountTransactions]);

  const typeLabel = useMemo(() => {
    switch (account.type) {
      case 'cash':
        return 'Tunai';
      case 'bank':
        return 'Bank';
      case 'ewallet':
        return 'E-Wallet';
      default:
        return 'Lainnya';
    }
  }, [account.type]);

  const currentBalance = stats ? stats.currentBalance : account.initialBalance;

  return (
    <div className="ft-account-detail-view">
      {/* Back Button and Header */}
      <div className="ft-account-detail-top-nav">
        <button
          type="button"
          className="ft-account-back-btn"
          onClick={onBack}
          aria-label="Kembali ke daftar rekening"
        >
          <ArrowLeft size={18} />
          <span>Kembali ke Rekening</span>
        </button>
      </div>

      {/* Main Account Hero Banner */}
      <div className="ft-account-detail-header-card">
        <div className="ft-account-detail-left">
          <div
            className="ft-account-detail-icon-box"
            style={{
              backgroundColor: `${account.color || '#3478F6'}18`,
              borderColor: `${account.color || '#3478F6'}40`,
              color: account.color || '#3478F6',
            }}
          >
            <AccountIcon name={account.icon} size={32} />
          </div>
          <div className="ft-account-detail-titles">
            <div className="ft-account-detail-badge-row">
              <span
                className="ft-account-badge"
                style={{
                  backgroundColor: `${account.color || '#3478F6'}15`,
                  color: account.color || '#3478F6',
                  borderColor: `${account.color || '#3478F6'}30`,
                }}
              >
                {typeLabel}
              </span>
              {account.isDefault && (
                <span className="ft-badge-default">Rekening Utama</span>
              )}
            </div>
            <h1 className="ft-account-detail-name">{account.name}</h1>
            <p className="ft-account-detail-meta">
              Saldo Awal: {formatCurrency(account.initialBalance, userProfile.currencySymbol)} &bull;{' '}
              {accountTransactions.length} Total Riwayat Transaksi
            </p>
          </div>
        </div>

        <div className="ft-account-detail-actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(account)}
            className="ft-account-action-btn"
          >
            <Edit2 size={16} />
            Edit Rekening
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onTransfer(account.id)}
            className="ft-account-action-btn"
          >
            <Send size={16} />
            Transfer Saldo
          </Button>
        </div>
      </div>

      {/* Stat Cards Grid */}
      <div className="ft-account-stats-grid">
        {/* Current Balance */}
        <div className="ft-account-stat-card primary">
          <span className="ft-account-stat-label">Saldo Saat Ini</span>
          <div className="ft-account-stat-value">
            {formatCurrency(currentBalance, userProfile.currencySymbol)}
          </div>
          <span className="ft-account-stat-sub">
            {currentBalance >= account.initialBalance ? (
              <span className="text-emerald-600">
                +
                {formatCurrency(
                  currentBalance - account.initialBalance,
                  userProfile.currencySymbol
                )}{' '}
                dari saldo awal
              </span>
            ) : (
              <span className="text-rose-600">
                -
                {formatCurrency(
                  account.initialBalance - currentBalance,
                  userProfile.currencySymbol
                )}{' '}
                dari saldo awal
              </span>
            )}
          </span>
        </div>

        {/* Total Income */}
        <div className="ft-account-stat-card">
          <div className="ft-account-stat-head">
            <span className="ft-account-stat-label">Total Pemasukan</span>
            <div className="ft-stat-mini-icon income">
              <ArrowUpRight size={16} />
            </div>
          </div>
          <div className="ft-account-stat-value text-emerald-600">
            {formatCurrency(stats ? stats.income : 0, userProfile.currencySymbol)}
          </div>
          <span className="ft-account-stat-sub">Pemasukan langsung ke rekening ini</span>
        </div>

        {/* Total Expense */}
        <div className="ft-account-stat-card">
          <div className="ft-account-stat-head">
            <span className="ft-account-stat-label">Total Pengeluaran</span>
            <div className="ft-stat-mini-icon expense">
              <ArrowDownLeft size={16} />
            </div>
          </div>
          <div className="ft-account-stat-value text-rose-600">
            {formatCurrency(stats ? stats.expense : 0, userProfile.currencySymbol)}
          </div>
          <span className="ft-account-stat-sub">Pengeluaran melalui rekening ini</span>
        </div>

        {/* Transfer Net */}
        <div className="ft-account-stat-card">
          <div className="ft-account-stat-head">
            <span className="ft-account-stat-label">Arus Transfer</span>
            <div className="ft-stat-mini-icon transfer">
              <ArrowLeftRight size={16} />
            </div>
          </div>
          <div className="ft-account-stat-value">
            {stats && stats.transferIn - stats.transferOut >= 0 ? (
              <span className="text-emerald-600">
                +{formatCurrency(stats.transferIn - stats.transferOut, userProfile.currencySymbol)}
              </span>
            ) : (
              <span className="text-rose-600">
                -{formatCurrency(stats ? stats.transferOut - stats.transferIn : 0, userProfile.currencySymbol)}
              </span>
            )}
          </div>
          <span className="ft-account-stat-sub">
            Masuk: {formatCurrency(stats ? stats.transferIn : 0, userProfile.currencySymbol)} | Keluar:{' '}
            {formatCurrency(stats ? stats.transferOut : 0, userProfile.currencySymbol)}
          </span>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="ft-account-history-section">
        <div className="ft-account-history-header">
          <div className="ft-account-history-title-box">
            <h2 className="ft-account-history-title">Riwayat Transaksi Rekening</h2>
            <span className="ft-account-history-count">
              Menampilkan {filteredList.length} dari {accountTransactions.length} transaksi
            </span>
          </div>

          {/* Filter Bar */}
          <div className="ft-account-filter-bar">
            {/* Filter by Type */}
            <div className="ft-filter-item">
              <select
                aria-label="Filter jenis transaksi"
                className="ft-filter-select"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'all' | TransactionType)}
              >
                <option value="all">Semua Jenis</option>
                <option value="income">Pemasukan</option>
                <option value="expense">Pengeluaran</option>
                <option value="transfer">Transfer</option>
              </select>
            </div>

            {/* Filter by Month */}
            {availableMonths.length > 0 && (
              <div className="ft-filter-item">
                <select
                  aria-label="Filter bulan transaksi"
                  className="ft-filter-select"
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                >
                  <option value="all">Semua Periode</option>
                  {availableMonths.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Transaction Items */}
        {filteredList.length === 0 ? (
          <div className="ft-empty-state-card">
            <Layers size={36} className="ft-empty-icon" />
            <p className="ft-empty-title">Belum ada transaksi pada rekening ini</p>
            <p className="ft-empty-desc">
              Gunakan tombol "Transfer Saldo" atau catat transaksi baru dengan memilih rekening ini.
            </p>
          </div>
        ) : (
          <div className="ft-account-tx-list">
            {filteredList.map((tx) => {
              const isTransfer = tx.type === 'transfer';
              const isTransferOut = isTransfer && tx.accountId === account.id;
              const isTransferIn = isTransfer && tx.toAccountId === account.id;

              const otherAccount = isTransfer
                ? accounts.find((a) => a.id === (isTransferOut ? tx.toAccountId : tx.accountId))
                : null;

              const cat = categories.find((c) => c.id === tx.categoryId);

              let displayTitle = tx.title;
              let badgeText = '';
              let badgeClass = '';
              let amountPrefix = '';
              let amountClass = '';

              if (tx.type === 'income') {
                badgeText = 'Pemasukan';
                badgeClass = 'income';
                amountPrefix = '+';
                amountClass = 'income';
              } else if (tx.type === 'expense') {
                badgeText = 'Pengeluaran';
                badgeClass = 'expense';
                amountPrefix = '-';
                amountClass = 'expense';
              } else if (isTransferOut) {
                badgeText = 'Transfer Keluar';
                badgeClass = 'transfer-out';
                amountPrefix = '-';
                amountClass = 'expense';
                displayTitle = `Transfer ke ${otherAccount ? otherAccount.name : 'Rekening Lain'}`;
              } else if (isTransferIn) {
                badgeText = 'Transfer Masuk';
                badgeClass = 'transfer-in';
                amountPrefix = '+';
                amountClass = 'income';
                displayTitle = `Transfer dari ${otherAccount ? otherAccount.name : 'Rekening Lain'}`;
              }

              return (
                <div key={tx.id} className="ft-account-tx-item">
                  <div className="ft-account-tx-left">
                    <div
                      className={`ft-account-tx-icon-badge ${badgeClass}`}
                      style={
                        !isTransfer && cat
                          ? { backgroundColor: `${cat.color}15`, color: cat.color }
                          : undefined
                      }
                    >
                      {isTransfer ? (
                        <ArrowLeftRight size={18} />
                      ) : (
                        <CategoryIcon name={cat ? cat.icon : 'Tag'} size={18} />
                      )}
                    </div>
                    <div className="ft-account-tx-info">
                      <div className="ft-account-tx-title-row">
                        <span className="ft-account-tx-title">{displayTitle}</span>
                        <span className={`ft-tx-type-pill ${badgeClass}`}>{badgeText}</span>
                      </div>
                      <div className="ft-account-tx-sub">
                        <span>
                          <Calendar size={13} />
                          {formatDate(tx.date, userProfile.dateFormat)}
                        </span>
                        {!isTransfer && cat && (
                          <span className="ft-tx-cat-name">&bull; {cat.name}</span>
                        )}
                        {tx.notes && <span className="ft-tx-notes-preview">&bull; {tx.notes}</span>}
                      </div>
                    </div>
                  </div>

                  <div className={`ft-account-tx-amount ${amountClass}`}>
                    {amountPrefix}
                    {formatCurrency(tx.amount, userProfile.currencySymbol)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
