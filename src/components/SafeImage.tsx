import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackVariant?: 'portrait' | 'woman' | 'offering';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackVariant = 'offering',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container to-secondary-container text-primary-deep ${className}`}
      >
        {fallbackVariant === 'portrait' && (
          <svg viewBox="0 0 64 64" className="w-10 h-10 text-primary" fill="none" aria-hidden="true">
            <circle cx="32" cy="24" r="11" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="2" />
            <circle cx="32" cy="21" r="2.2" className="fill-error" />
            <path d="M14 52c2-9 10-14 18-14s16 5 18 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        )}
        {fallbackVariant === 'woman' && (
          <svg viewBox="0 0 120 180" className="w-36 h-52 text-primary" fill="none" aria-hidden="true">
            <circle cx="60" cy="40" r="18" fill="#FFEEDA" stroke="currentColor" strokeWidth="2.5" />
            <path d="M36 74c0-10 10-16 24-16s24 6 24 16l8 84H28l8-84z" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="2.5" />
            <path d="M40 62l40 48" stroke="#E7A52A" strokeWidth="4" strokeLinecap="round" />
          </svg>
        )}
        {fallbackVariant === 'offering' && (
          <svg viewBox="0 0 48 48" className="w-7 h-7 text-tertiary" fill="none" aria-hidden="true">
            <circle cx="24" cy="26" r="13" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="2" />
            <path d="M24 10c2.5 3.5 2.5 6.5 0 9-2.5-2.5-2.5-5.5 0-9z" fill="#F39A24" />
          </svg>
        )}
        {fallbackLabel && (
          <span className="mt-1 px-2 text-center text-[11px] font-bold text-primary-deep truncate max-w-full">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
