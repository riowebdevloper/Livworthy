import React from 'react';

interface BrandProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  /** Tagline shown directly under the logo when showTagline is set
      (Nick, 22 Dec 2026: the line must be clearly visible under the
      logo in header and footer). Defaults to the brand line. */
  tagline?: string;
  secondaryTagline?: string;
  taglineClassName?: string;
  /** 'light' = transparent white/teal logo for the dark header band
      (no white plate, Nick 15 Dec 2026). Default dark logo on light. */
  variant?: 'dark' | 'light';
}

/**
 * Official LivWorthy Icon Mark
 * The dark navy rounded tile with the white/teal LW growth mark.
 */
export const LivWorthyIcon: React.FC<{ className?: string; size?: number; alt?: string }> = ({
  className = '',
  size = 36,
  alt = 'LivWorthy',
}) => {
  return (
    <picture>
      <source type="image/webp" srcSet="/icon.webp" />
      <img
        src="/icon.png"
        alt={alt}
        width={size}
        height={size}
        className={`rounded-lg object-contain shrink-0 ${className}`}
        style={{ width: `${size}px`, height: `${size}px`, aspectRatio: '1 / 1' }}
        loading="eager"
        decoding="async"
      />
    </picture>
  );
};

/**
 * Official LivWorthy App Icon Tile
 */
export const LivWorthyAppIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 48,
  className = '',
}) => {
  return (
    <LivWorthyIcon size={size} className={className} />
  );
};

/**
 * Official LivWorthy Full Brand Logo
 * Uses the supplied official brand asset with exact aspect ratio preservation.
 * Includes meaningful alt text 'LivWorthy'.
 */
export const LivWorthyLogo: React.FC<BrandProps> = ({
  className = '',
  size = 'md',
  variant = 'dark',
  showTagline = false,
  tagline,
  secondaryTagline,
  taglineClassName,
}) => {
  const base = variant === 'light' ? '/logo-light' : '/logo';
  // Height classes scaled for crisp desktop & mobile viewports
  const heights = {
    sm: 'h-7 sm:h-9',
    md: 'h-10 sm:h-11',
    lg: 'h-12 sm:h-14',
    xl: 'h-16 sm:h-20',
  };

  const dimensions = {
    sm: { width: 108, height: 36 },
    md: { width: 132, height: 44 },
    lg: { width: 168, height: 56 },
    xl: { width: 240, height: 80 },
  };

  const dim = dimensions[size];

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <picture>
        <source
          type="image/webp"
          srcSet={`${base}-300.webp 1x, ${base}-600.webp 2x`}
        />
        <img
          src={`${base}-300.png`}
          srcSet={`${base}-300.png 1x, ${base}-600.png 2x`}
          alt="LivWorthy"
          width={dim.width}
          height={dim.height}
          className={`w-auto ${heights[size]} object-contain`}
          style={{ aspectRatio: '3 / 1' }}
          loading="eager"
          decoding="async"
        />
      </picture>
      {showTagline && (
        <span
          className={
            taglineClassName ??
            'mt-1 text-[12.5px] font-semibold leading-snug text-[#167D75]'
          }
        >
          {tagline ?? 'Live Better. Learn Smarter.'}
        </span>
      )}
      {showTagline && secondaryTagline && (
        <span className="mt-0.5 text-[11.5px] font-medium leading-snug text-[#334D4A]">
          {secondaryTagline}
        </span>
      )}
    </div>
  );
};

// Aliases for seamless internal compatibility
export const LivWorthLogo = LivWorthyLogo;
export const LivWorthIcon = LivWorthyIcon;
export const LivWorthAppIcon = LivWorthyAppIcon;
