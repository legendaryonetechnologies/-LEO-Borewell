import React from 'react';
import { siteConfig } from '../config/siteConfig';

interface LegendaryLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  decorative?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<LegendaryLogoProps['size']>, string> = {
  xs: 'h-7 w-7 rounded-md p-0.5',
  sm: 'h-9 w-9 rounded-lg p-0.5',
  md: 'h-11 w-11 rounded-xl p-1',
  lg: 'h-14 w-14 rounded-xl p-1',
};

export const LegendaryLogo: React.FC<LegendaryLogoProps> = ({
  size = 'sm',
  className = '',
  decorative = false,
}) => {
  const [src, setSrc] = React.useState<string>(
    siteConfig.brand.developerLogoPath
  );

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-black ring-1 ring-white/15 shadow-sm ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={src}
        alt={decorative ? '' : `${siteConfig.brand.developerName} logo`}
        aria-hidden={decorative ? true : undefined}
        onError={() => {
          if (src !== siteConfig.brand.developerLogoFallbackUrl) {
            setSrc(siteConfig.brand.developerLogoFallbackUrl);
          }
        }}
        className="h-full w-full object-contain"
        loading="eager"
        decoding="async"
      />
    </span>
  );
};
