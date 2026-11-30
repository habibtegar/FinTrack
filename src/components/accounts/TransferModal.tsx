import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { AccountIcon } from '../common/AccountIcon';
import { ArrowRight, ArrowLeftRight, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSourceAccountId?: string;
}

export const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  onClose,
  defaultSourceAccountId,
}) => {
  const { accounts, getAccountStats, transferBetweenAccounts, userProfile } = useFinance();

  const [fromAccountId, setFromAccountId] = useState<string>(() => {
    if (defaultSourceAccountId) return defaultSourceAccountId;
    return accounts[0]?.id || '';
  });

  const [toAccountId, setToAccountId] = useState<string>(() => {
    const candidate = accounts.find((a) => a.id !== defaultSourceAccountId);
    return candidate ? candidate.id : accounts[1]?.id || '';
  });

  const [amountStr, setAmountStr] = useState<string>('');
  const [date, setDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Stats for source and destination accounts
  const fromStats = useMemo(() => {
    if (!fromAccountId) return null;
    return getAccountStats(fromAccountId);
  }, [fromAccountId, getAccountStats]);

  const toStats = useMemo(() => {
    if (!toAccountId) return null;
    return getAccountStats(toAccountId);
  }, [toAccountId, getAccountStats]);

  const fromAccount = useMemo(() => {
    return accounts.find((a) => a.id === fromAccountId);
  }, [accounts, fromAccountId]);

  const toAccount = useMemo(() => {
    return accounts.find((a) => a.id === toAccountId);
  }, [accounts, toAccountId]);

  const transferAmount = useMemo(() => {
    const clean = amountStr.replace(/[^0-9.-]+/g, '');
    return parseFloat(clean) || 0;
  }, [amountStr]);

  const isInsufficient = useMemo(() => {
    if (!fromStats || transferAmount <= 0) return false;
    return fromStats.currentBalance < transferAmount;
  }, [fromStats, transferAmount]);

  const handleSwap = () => {
    const temp = fromAccountId;
    setFromAccountId(toAccountId);
    setToAccountId(temp);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromAccountId || !toAccountId) {
      setError('Pilih rekening asal dan tujuan transfer.');
      return;
    }
    if (fromAccountId === toAccountId) {
      setError('Rekening asal dan tujuan tidak boleh sama.');
      return;
    }
    if (transferAmount <= 0) {
      setError('Nominal transfer harus lebih dari Rp0.');
      return;
    }
    if (fromStats && fromStats.currentBalance < transferAmount) {
      setError(
        `Saldo rekening asal tidak mencukupi (${formatCurrency(
          fromStats.currentBalance,
          userProfile.currencySymbol
        )}).`
      );
      return;
    }

    const result = transferBetweenAccounts({
      fromAccountId,
      toAccountId,
      amount: transferAmount,
      date,
      notes: notes.trim(),
    });

    if (result.success) {
      setAmountStr('');
      setNotes('');
      setError(null);
      onClose();
    } else {
      setError(result.message);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Transfer Saldo Antar Rekening"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="ft-form">
        {/* Source and Destination Pickers */}
        <div className="ft-transfer-accounts-flow">
          {/* Source Account */}
          <div className="ft-transfer-account-col">
            <label htmlFor="from-account" className="ft-label">
              Rekening Asal <span className="ft-required">*</span>
            </label>
            <select
              id="from-account"
              className="ft-select"
              value={fromAccountId}
              onChange={(e) => {
                setFromAccountId(e.target.value);
                if (e.target.value === toAccountId) {
                  const other = accounts.find((a) => a.id !== e.target.value);
                  if (other) setToAccountId(other.id);
                }
                setError(null);
              }}
            >
              {accounts.map((acc) => {
                const stats = getAccountStats(acc.id);
                const bal = stats ? stats.currentBalance : acc.initialBalance;
                return (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} ({formatCurrency(bal, userProfile.currencySymbol)})
                  </option>
                );
              })}
            </select>
            {fromStats && (
              <span className="ft-transfer-balance-sub">
                Saldo aktif: <strong>{formatCurrency(fromStats.currentBalance, userProfile.currencySymbol)}</strong>
              </span>
            )}
          </div>

          {/* Swap Button */}
          <div className="ft-transfer-swap-col">
            <button
              type="button"
              className="ft-transfer-swap-btn"
              onClick={handleSwap}
              title="Tukar Posisi Rekening"
              aria-label="Tukar posisi rekening asal dan tujuan"
            >
              <ArrowLeftRight size={18} />
            </button>
          </div>

          {/* Destination Account */}
          <div className="ft-transfer-account-col">
            <label htmlFor="to-account" className="ft-label">
              Rekening Tujuan <span className="ft-required">*</span>
            </label>
            <select
              id="to-account"
              className="ft-select"
              value={toAccountId}
              onChange={(e) => {
                setToAccountId(e.target.value);
                setError(null);
              }}
            >
              {accounts.map((acc) => {
                const stats = getAccountStats(acc.id);
                const bal = stats ? stats.currentBalance : acc.initialBalance;
                return (
                  <option key={acc.id} value={acc.id} disabled={acc.id === fromAccountId}>
                    {acc.name} ({formatCurrency(bal, userProfile.currencySymbol)})
                  </option>
                );
              })}
            </select>
            {toStats && (
              <span className="ft-transfer-balance-sub">
                Saldo aktif: <strong>{formatCurrency(toStats.currentBalance, userProfile.currencySymbol)}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Transfer Amount */}
        <div className="ft-form-group">
          <label htmlFor="transfer-amount" className="ft-label">
            Nominal Transfer <span className="ft-required">*</span>
          </label>
          <div className="ft-input-prefix-wrapper">
            <span className="ft-input-prefix">{userProfile.currencySymbol || 'Rp'}</span>
            <input
              id="transfer-amount"
              type="number"
              min="1"
              step="1000"
              className={`ft-input ft-input-with-prefix ${
                isInsufficient ? 'ft-input-error' : ''
              }`}
              placeholder="0"
              value={amountStr}
              onChange={(e) => {
                setAmountStr(e.target.value);
                if (error) setError(null);
              }}
              autoFocus
            />
          </div>
          {isInsufficient && (
            <span className="ft-form-error">
              Saldo rekening asal tidak mencukupi untuk nominal transfer ini.
            </span>
          )}
        </div>

        {/* Transfer Date */}
        <div className="ft-form-group">
          <label htmlFor="transfer-date" className="ft-label">
            Tanggal Transfer <span className="ft-required">*</span>
          </label>
          <input
            id="transfer-date"
            type="date"
            className="ft-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* Notes */}
        <div className="ft-form-group">
          <label htmlFor="transfer-notes" className="ft-label">
            Catatan (Opsional)
          </label>
          <input
            id="transfer-notes"
            type="text"
            className="ft-input"
            placeholder="Contoh: Isi saldo GoPay untuk transportasi mingguan"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* Simulation Preview Card */}
        {transferAmount > 0 && fromAccount && toAccount && fromStats && toStats && (
          <div className="ft-transfer-simulation-card">
            <span className="ft-simulation-title">Simulasi Perubahan Saldo:</span>
            <div className="ft-simulation-grid">
              <div className="ft-simulation-item">
                <div className="ft-simulation-acc-head">
                  <div
                    className="ft-simulation-badge"
                    style={{ backgroundColor: `${fromAccount.color || '#3478F6'}18`, color: fromAccount.color || '#3478F6' }}
                  >
                    <AccountIcon name={fromAccount.icon} size={14} />
                  </div>
                  <span>{fromAccount.name}</span>
                </div>
                <div className="ft-simulation-change decrease">
                  {formatCurrency(fromStats.currentBalance, userProfile.currencySymbol)}
                  <ArrowRight size={12} />
                  <strong>
                    {formatCurrency(
                      fromStats.currentBalance - transferAmount,
                      userProfile.currencySymbol
                    )}
                  </strong>
                </div>
              </div>

              <div className="ft-simulation-item">
                <div className="ft-simulation-acc-head">
                  <div
                    className="ft-simulation-badge"
                    style={{ backgroundColor: `${toAccount.color || '#3478F6'}18`, color: toAccount.color || '#3478F6' }}
                  >
                    <AccountIcon name={toAccount.icon} size={14} />
                  </div>
                  <span>{toAccount.name}</span>
                </div>
                <div className="ft-simulation-change increase">
                  {formatCurrency(toStats.currentBalance, userProfile.currencySymbol)}
                  <ArrowRight size={12} />
                  <strong>
                    {formatCurrency(
                      toStats.currentBalance + transferAmount,
                      userProfile.currencySymbol
                    )}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="ft-form-error-banner">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Actions */}
        <div className="ft-modal-actions">
          <Button variant="ghost" type="button" onClick={onClose}>
            Batal
          </Button>
          <Button
            variant="primary"
            type="submit"
            disabled={isInsufficient || transferAmount <= 0}
          >
            Kirim Transfer
          </Button>
        </div>
      </form>
    </Modal>
  );
};
