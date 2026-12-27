import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Renders an image and gracefully unmounts it if the asset isn't present yet,
 * preventing broken image icons while letting dark obsidian plates shine through.
 */
export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [missing, setMissing] = useState(false);

  if (missing) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setMissing(true)}
      className={className}
    />
  );
}
