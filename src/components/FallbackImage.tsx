import React, { useState, useEffect } from 'react';

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const FallbackImage: React.FC<FallbackImageProps> = ({
  src,
  alt,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-xs bg-gradient-to-br from-light-surface-container-low to-light-surface-variant/60 text-light-on-surface-variant px-gutter-md text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-headline-lg text-light-primary"
          aria-hidden="true"
        >
          restaurant
        </span>
        <span className="font-label text-label-md text-light-on-surface-variant truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
