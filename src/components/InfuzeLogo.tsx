import React from 'react';

interface InfuzeLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-7 h-7 rounded-[7px]',
  md: 'w-10 h-10 rounded-[10px]',
  lg: 'w-14 h-14 rounded-[14px]',
  hero: 'w-20 h-20 sm:w-24 sm:h-24 rounded-[22px]',
} as const;

/**
 * Official INFUZE App Icon.
 */
export const InfuzeLogo: React.FC<InfuzeLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  return (
    <img
      src="/infuze-icon.png"
      alt="INFUZE app icon"
      width={512}
      height={512}
      decoding="async"
      referrerPolicy="no-referrer"
      className={`${SIZE_MAP[size]} shrink-0 select-none object-cover block ${className}`}
    />
  );
};
