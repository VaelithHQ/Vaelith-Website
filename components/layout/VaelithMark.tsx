interface VaelithMarkProps {
  size?: number;
  variant?: 'metallic' | 'flat';
  className?: string;
  priority?: boolean;
}

/**
 * The Vaelith "V" mark. Two variants:
 * - metallic: full gradient render — reserved for large, deliberate placements
 *   (hero, about) where the light-catching detail reads as intentional.
 * - flat: single-tone silhouette — used anywhere the mark renders small
 *   (nav, footer, favicons) where gradient detail would just turn to noise.
 */
export function VaelithMark({
  size = 32,
  variant = 'flat',
  className,
  priority,
}: VaelithMarkProps) {
  const src = variant === 'metallic' ? '/brand/vaelith-mark.svg' : '/brand/vaelith-mark-flat.svg';
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="Vaelith"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={className}
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
    />
  );
}
