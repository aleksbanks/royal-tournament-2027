import styles from './ImagePlaceholder.module.css';

type ImagePlaceholderProps = {
  src: string;
  alt: string;
  aspectRatio?: string;
  label: string;
  variant?: 'framed' | 'plain';
  fill?: boolean;
};

/**
 * Neutral image slot with a fixed aspect ratio.
 * Replace the file at `src` later without changing layout.
 */
export function ImagePlaceholder({
  src,
  alt,
  aspectRatio,
  label,
  variant = 'framed',
  fill = false,
}: ImagePlaceholderProps) {
  return (
    <figure
      className={`${styles.frame} ${variant === 'plain' ? styles.plain : ''} ${fill ? styles.fill : ''}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {/* Native img keeps SVG placeholders simple and replaceable. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.image} src={src} alt={alt} />
      <figcaption className={styles.srOnly}>{label}</figcaption>
    </figure>
  );
}
