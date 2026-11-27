import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accentBgClass?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = '',
  accentBgClass = 'bg-[#1D4ED8]/10 dark:bg-[#3B82F6]/15',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center bg-halftone-light ${accentBgClass} ${className}`}
      >
        <div className="w-12 h-12 rounded-xl border-2 border-[#111318] dark:border-[#F4F3EE] bg-[#FACC15] text-[#111318] flex items-center justify-center mb-3 pop-shadow-sm">
          <ImageIcon className="w-6 h-6" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display font-bold text-sm text-[#111318] dark:text-[#F4F3EE] max-w-[22ch]">
            {fallbackTitle}
          </p>
        )}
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
      loading="lazy"
    />
  );
}
