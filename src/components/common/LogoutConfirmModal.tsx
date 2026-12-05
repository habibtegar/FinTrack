import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from './Button';

interface LogoutConfirmModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Confirmation modal shown before signing the user out of FinTrack.
 */
export const LogoutConfirmModal: React.FC<LogoutConfirmModalProps> = ({
  isOpen,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="ft-logout-modal-overlay"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ft-logout-modal-title"
      aria-describedby="ft-logout-modal-desc"
    >
      <div
        className="ft-logout-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="ft-logout-modal-header">
          <h3 id="ft-logout-modal-title" className="ft-logout-modal-title">
            Keluar dari Akun
          </h3>
          <button
            type="button"
            className="ft-modal-close-btn"
            onClick={onCancel}
            aria-label="Tutup dialog"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="ft-logout-modal-body">
          <div className="ft-logout-modal-icon" aria-hidden="true">
            <AlertTriangle size={22} />
          </div>
          <div className="ft-logout-modal-copy">
            <p className="ft-logout-modal-question">
              Apakah Anda yakin ingin keluar?
            </p>
            <p id="ft-logout-modal-desc" className="ft-logout-modal-desc">
              Anda akan keluar dari akun FinTrack. Silakan masuk kembali untuk
              mengakses dashboard.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="ft-logout-modal-footer">
          <Button type="button" variant="secondary" onClick={onCancel}>
            Batal
          </Button>
          <Button type="button" variant="danger" onClick={onConfirm}>
            Ya, Keluar
          </Button>
        </div>
      </div>
    </div>
  );
};
