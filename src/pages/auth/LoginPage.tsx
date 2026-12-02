import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { FinTrackLogo } from '../../components/common/FinTrackLogo';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/common/Button';
import { navigateTo } from '../../utils/navigation';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

interface AuthErrorState {
  title: string;
  description: string;
}

export const LoginPage: React.FC = () => {
  useDocumentSeo({
    title: 'Masuk – FinTrack',
    robots: 'noindex, nofollow, noarchive',
    canonicalPath: null,
  });

  const { login, setAuthView, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [authError, setAuthError] = useState<AuthErrorState | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const validate = (): boolean => {
    let isValid = true;
    setEmailError(null);
    setPasswordError(null);
    setAuthError(null);

    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail) {
      setEmailError('Email wajib diisi.');
      isValid = false;
    } else if (!emailPattern.test(trimmedEmail)) {
      setEmailError('Format email tidak valid (contoh: nama@email.com).');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Password wajib diisi.');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password minimal 6 karakter.');
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return; // Prevent duplicate requests while loading

    if (!validate()) return; // Stop if input is not valid

    setAuthError(null);

    const res = await login({
      email: email.trim(),
      password,
      rememberMe,
    });

    if (!res.success) {
      // Clear password so user can try again, retain email
      setPassword('');
      setPasswordError(null);

      // Display clean, user-friendly error without leaking sensitive backend details
      setAuthError({
        title: 'Email atau password tidak valid.',
        description: 'Periksa kembali email dan kata sandi Anda, lalu coba masuk kembali.',
      });
    }
  };

  const handleBackToHome = () => {
    setAuthView('landing');
    navigateTo('/');
  };

  return (
    <div className="ft-auth-container">
      {/* Top Left Navigation Back to Home */}
      <div className="ft-auth-back-wrapper">
        <button
          type="button"
          className="ft-auth-back-btn"
          onClick={handleBackToHome}
          aria-label="Kembali ke Beranda FinTrack"
        >
          <ArrowLeft size={17} className="ft-auth-back-icon" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      <div className="ft-auth-card">
        {/* Brand Header */}
        <div className="ft-auth-header">
          <FinTrackLogo
            variant="full"
            showSubtitle={false}
            className="ft-auth-brand"
            iconClassName="ft-auth-brand-icon"
            titleClassName="ft-auth-brand-title"
          />
          <h2 className="ft-auth-title">Masuk ke Akun</h2>
          <p className="ft-auth-subtitle">
            Kelola dan pantau keuangan pribadi Anda secara rapi dan terencana.
          </p>
        </div>

        {/* Error Alert Box */}
        {authError && (
          <div className="ft-auth-error-alert" role="alert" aria-live="assertive">
            <div className="ft-auth-error-icon-wrap">
              <AlertCircle size={18} className="ft-auth-error-icon" />
            </div>
            <div className="ft-auth-error-content">
              <strong className="ft-auth-error-title">{authError.title}</strong>
              <p className="ft-auth-error-desc">{authError.description}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="ft-auth-form" noValidate>
          {/* Email Field */}
          <div className="ft-form-group">
            <label htmlFor="login-email" className="ft-label">
              Alamat Email <span className="ft-required">*</span>
            </label>
            <div className="ft-input-with-icon-wrap">
              <Mail size={16} className="ft-input-icon" />
              <input
                id="login-email"
                type="email"
                className={`ft-input ft-input-icon-pad ${emailError ? 'ft-input-error' : ''}`}
                placeholder="nama@email.com"
                value={email}
                disabled={isLoading}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                  if (authError) setAuthError(null);
                }}
                autoComplete="email"
              />
            </div>
            {emailError && <span className="ft-form-error">{emailError}</span>}
          </div>

          {/* Password Field */}
          <div className="ft-form-group">
            <label htmlFor="login-password" className="ft-label">
              Kata Sandi <span className="ft-required">*</span>
            </label>
            <div className="ft-input-with-icon-wrap">
              <Lock size={16} className="ft-input-icon" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className={`ft-input ft-input-icon-pad ft-input-password-pad ${
                  passwordError ? 'ft-input-error' : ''
                }`}
                placeholder="Masukkan kata sandi"
                value={password}
                disabled={isLoading}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                  if (authError) setAuthError(null);
                }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="ft-password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
                aria-label={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {passwordError && <span className="ft-form-error">{passwordError}</span>}
          </div>

          {/* Remember Me Checkbox */}
          <div className="ft-auth-options-row">
            <label className="ft-checkbox-label">
              <input
                type="checkbox"
                className="ft-checkbox"
                checked={rememberMe}
                disabled={isLoading}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Ingat Saya</span>
            </label>
          </div>

          {/* Submit Button */}
          <Button
            variant="primary"
            size="lg"
            type="submit"
            isLoading={isLoading}
            disabled={isLoading}
            className="ft-auth-submit-btn"
          >
            {isLoading ? 'Memproses...' : 'Masuk'}
          </Button>
        </form>

        {/* Footer switch to Register */}
        <div className="ft-auth-footer">
          <p className="ft-auth-footer-text">
            Belum memiliki akun?{' '}
            <button
              type="button"
              className="ft-auth-link"
              disabled={isLoading}
              onClick={() => setAuthView('register')}
            >
              Daftar sekarang
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
