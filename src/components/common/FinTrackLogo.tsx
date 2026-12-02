import React, { useId } from 'react';

interface FinTrackLogoProps {
  variant?: 'icon' | 'full';
  size?: number | string;
  showSubtitle?: boolean;
  subtitleText?: string;
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export const FinTrackIcon: React.FC<{
  size?: number | string;
  className?: string;
}> = ({ size = '100%', className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const bgGradId = `ft-logo-bg-${uid}`;
  const walletGradId = `ft-logo-wallet-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'block', flexShrink: 0 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgGradId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3478F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={walletGradId} x1="0" y1="0" x2="40" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      {/* Base Rounded Wallet Squircle */}
      <rect width="40" height="40" rx="10" fill={`url(#${bgGradId})`} />

      {/* Subtle Wallet Top Pocket Fold */}
      <path
        d="M6 10C6 6.68629 8.68629 4 12 4H29C32.3137 4 35 6.68629 35 10V11.5H6V10Z"
        fill={`url(#${walletGradId})`}
      />

      {/* Geometric Lettermark "F" */}
      <path
        d="M11.5 11.2C11.5 10.5373 12.0373 10 12.7 10H28.2C28.75 10 29.08 10.61 28.78 11.07L26.55 14.55C26.42 14.75 26.2 14.87 25.96 14.87H16.8V18.3H23.7C24.24 18.3 24.57 18.9 24.28 19.36L22.45 22.34C22.32 22.55 22.09 22.68 21.84 22.68H16.8V28.8C16.8 29.4627 16.2627 30 15.6 30H12.7C12.0373 30 11.5 29.4627 11.5 28.8V11.2Z"
        fill="#FFFFFF"
      />

      {/* Subtle Growth Arrow Accent */}
      <path
        d="M21.8 28.2L28.4 21.6M28.4 21.6H24.2M28.4 21.6V25.8"
        stroke="#BFDBFE"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const FinTrackLogo: React.FC<FinTrackLogoProps> = ({
  variant = 'full',
  size = 38,
  showSubtitle = true,
  subtitleText = 'Personal Finance',
  className = '',
  iconClassName = '',
  titleClassName = '',
  subtitleClassName = '',
}) => {
  if (variant === 'icon') {
    return <FinTrackIcon size={size} className={iconClassName || className} />;
  }

  return (
    <div
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}
    >
      <div
        className={iconClassName}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          borderRadius: '10px',
          boxShadow: '0 4px 10px rgba(52, 120, 246, 0.24)',
          lineHeight: 0,
        }}
      >
        <FinTrackIcon size={size} />
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          textAlign: 'left',
          flexShrink: 0,
        }}
      >
        <span
          className={titleClassName}
          style={
            titleClassName
              ? undefined
              : {
                  fontSize: '1.22rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'var(--ft-text-title)',
                  lineHeight: 1.15,
                  whiteSpace: 'nowrap',
                }
          }
        >
          FinTrack
        </span>
        {showSubtitle && (
          <span
            className={subtitleClassName}
            style={
              subtitleClassName
                ? undefined
                : {
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    color: 'var(--ft-primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    whiteSpace: 'nowrap',
                  }
            }
          >
            {subtitleText}
          </span>
        )}
      </div>
    </div>
  );
};
