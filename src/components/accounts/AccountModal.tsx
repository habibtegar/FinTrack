import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import type { Account, AccountType } from '../../types/finance';
import {
  AVAILABLE_ACCOUNT_COLORS,
  AVAILABLE_ACCOUNT_ICONS,
} from '../../data/initialData';
import { AccountIcon } from '../common/AccountIcon';
import { Wallet, Landmark, Smartphone, MoreHorizontal } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  accountToEdit?: Account | null;
}

interface AccountFormProps {
  accountToEdit?: Account | null;
  onClose: () => void;
}

const ACCOUNT_TYPES: { type: AccountType; label: string; icon: React.ReactNode }[] = [
  { type: 'cash', label: 'Tunai', icon: <Wallet size={16} /> },
  { type: 'bank', label: 'Bank', icon: <Landmark size={16} /> },
  { type: 'ewallet', label: 'E-Wallet', icon: <Smartphone size={16} /> },
  { type: 'other', label: 'Lainnya', icon: <MoreHorizontal size={16} /> },
];

const AccountForm: React.FC<AccountFormProps> = ({ accountToEdit, onClose }) => {
  const { addAccount, updateAccount, userProfile } = useFinance();

  const [name, setName] = useState(accountToEdit ? accountToEdit.name : '');
  const [type, setType] = useState<AccountType>(accountToEdit ? accountToEdit.type : 'bank');
  const [initialBalance, setInitialBalance] = useState<string>(
    accountToEdit ? String(accountToEdit.initialBalance) : '0'
  );
  const [color, setColor] = useState(accountToEdit?.color || AVAILABLE_ACCOUNT_COLORS[0]);
  const [icon, setIcon] = useState(
    accountToEdit?.icon ||
      (accountToEdit?.type === 'cash'
        ? 'Wallet'
        : accountToEdit?.type === 'ewallet'
        ? 'Smartphone'
        : 'Landmark') ||
      AVAILABLE_ACCOUNT_ICONS[0]
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Nama rekening wajib diisi.');
      return;
    }
    if (name.trim().length < 2) {
      setError('Nama rekening minimal 2 karakter.');
      return;
    }

    const numBalance = parseFloat(initialBalance.replace(/[^0-9.-]+/g, '')) || 0;
    if (numBalance < 0) {
      setError('Saldo awal tidak boleh bernilai negatif.');
      return;
    }

    if (accountToEdit) {
      updateAccount(accountToEdit.id, {
        name: name.trim(),
        type,
        initialBalance: numBalance,
        color,
        icon,
      });
    } else {
      addAccount({
        name: name.trim(),
        type,
        initialBalance: numBalance,
        color,
        icon,
      });
    }

    onClose();
  };

  const handleTypeChange = (newType: AccountType) => {
    setType(newType);
    if (!accountToEdit) {
      // Suggest default icon and color for the chosen type
      if (newType === 'cash') {
        setIcon('Wallet');
        setColor('#10B981');
      } else if (newType === 'bank') {
        setIcon('Landmark');
        setColor('#3478F6');
      } else if (newType === 'ewallet') {
        setIcon('Smartphone');
        setColor('#06B6D4');
      } else {
        setIcon('CircleDollarSign');
        setColor('#8B5CF6');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="ft-form">
      {/* Account Type Toggle */}
      <div className="ft-form-group">
        <label className="ft-label">Jenis Rekening</label>
        <div className="ft-account-type-grid">
          {ACCOUNT_TYPES.map((t) => (
            <button
              key={t.type}
              type="button"
              className={`ft-account-type-pill ${type === t.type ? 'active' : ''}`}
              onClick={() => handleTypeChange(t.type)}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Account Name */}
      <div className="ft-form-group">
        <label htmlFor="acc-name" className="ft-label">
          Nama Rekening <span className="ft-required">*</span>
        </label>
        <input
          id="acc-name"
          type="text"
          className={`ft-input ${error && !name.trim() ? 'ft-input-error' : ''}`}
          placeholder="Contoh: Rekening BCA, Dompet Tunai, GoPay Utama"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          autoFocus
        />
      </div>

      {/* Initial Balance */}
      <div className="ft-form-group">
        <label htmlFor="acc-balance" className="ft-label">
          Saldo Awal <span className="ft-required">*</span>
        </label>
        <div className="ft-input-prefix-wrapper">
          <span className="ft-input-prefix">{userProfile.currencySymbol || 'Rp'}</span>
          <input
            id="acc-balance"
            type="number"
            min="0"
            step="1000"
            className="ft-input ft-input-with-prefix"
            placeholder="0"
            value={initialBalance}
            onChange={(e) => {
              setInitialBalance(e.target.value);
              if (error) setError(null);
            }}
          />
        </div>
        <span className="ft-form-hint">
          {accountToEdit
            ? 'Mengubah saldo awal akan otomatis memperbarui saldo akhir rekening.'
            : 'Masukkan nominal saldo yang sudah ada di rekening ini saat ini.'}
        </span>
      </div>

      {/* Color Accent Picker */}
      <div className="ft-form-group">
        <label className="ft-label">Warna Identitas Rekening</label>
        <div className="ft-color-palette">
          {AVAILABLE_ACCOUNT_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`ft-color-swatch ${color === c ? 'active' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
              aria-label={`Pilih warna ${c}`}
            />
          ))}
        </div>
      </div>

      {/* Icon Picker */}
      <div className="ft-form-group">
        <label className="ft-label">Pilih Ikon Rekening</label>
        <div className="ft-icon-picker-grid">
          {AVAILABLE_ACCOUNT_ICONS.map((ic) => (
            <button
              key={ic}
              type="button"
              className={`ft-icon-picker-item ${icon === ic ? 'active' : ''}`}
              style={
                icon === ic
                  ? { backgroundColor: `${color}20`, borderColor: color, color }
                  : {}
              }
              onClick={() => setIcon(ic)}
              aria-label={`Pilih ikon ${ic}`}
            >
              <AccountIcon name={ic} size={20} />
            </button>
          ))}
        </div>
      </div>

      {/* Preview Box */}
      <div className="ft-category-preview-box">
        <span className="ft-preview-label">Pratinjau Kartu:</span>
        <div className="ft-account-preview-card" style={{ borderColor: `${color}40` }}>
          <div
            className="ft-account-preview-icon"
            style={{ backgroundColor: `${color}18`, color }}
          >
            <AccountIcon name={icon} size={22} />
          </div>
          <div className="ft-account-preview-info">
            <span className="ft-account-preview-name">{name || 'Nama Rekening'}</span>
            <span className="ft-account-preview-type">
              {ACCOUNT_TYPES.find((t) => t.type === type)?.label} &bull; Saldo Awal:{' '}
              {formatCurrency(parseFloat(initialBalance) || 0, userProfile.currencySymbol)}
            </span>
          </div>
        </div>
      </div>

      {error && <div className="ft-form-error-banner">{error}</div>}

      {/* Actions */}
      <div className="ft-modal-actions">
        <Button variant="ghost" type="button" onClick={onClose}>
          Batal
        </Button>
        <Button variant="primary" type="submit">
          {accountToEdit ? 'Simpan Perubahan' : 'Tambah Rekening'}
        </Button>
      </div>
    </form>
  );
};

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  accountToEdit,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={accountToEdit ? 'Edit Rekening' : 'Tambah Rekening Baru'}
      maxWidth="md"
    >
      <AccountForm accountToEdit={accountToEdit} onClose={onClose} />
    </Modal>
  );
};
