import { useMemo, useState, type CSSProperties } from 'react';
import styles from './photoStack.module.css';

// Auto-load every image in the folder (eagerly, as URLs). Drop files into
// "photo assets/23rd" and they're picked up automatically — no fixed limit.
const imageModules = import.meta.glob(
  './photo assets/23rd/*.{jpg,jpeg,JPG,JPEG,png,PNG,gif,GIF,webp,WEBP}',
  { eager: true, import: 'default' },
) as Record<string, string>;

const images: string[] = Object.keys(imageModules)
  .sort()
  .map((path) => imageModules[path]);

type PhotoStackProps = {
  /** Album name shown over the stacked pile. */
  name: string;
  /** Notified when the stack expands (true) or collapses (false). */
  onExpandedChange?: (expanded: boolean) => void;
};

function PhotoStack({ name, onExpandedChange }: PhotoStackProps) {
  const [expanded, setExpanded] = useState(false);

  const setExpandedState = (value: boolean) => {
    setExpanded(value);
    onExpandedChange?.(value);
  };

  // One stable random scatter per image — gives the default "messy pile" look.
  // (useMemo so the scatter doesn't reshuffle on every render.)
  const scatter = useMemo<CSSProperties[]>(() => {
    const rand = (min: number, max: number) => Math.random() * (max - min) + min;
    return images.map(() => ({
      transform: `translate(-50%, -50%) translate(${rand(-90, 90)}px, ${rand(
        -70,
        70,
      )}px) rotate(${rand(-18, 18)}deg)`,
    }));
  }, []);

  return (
    <div
      className={`${styles.gallery} ${expanded ? styles.galleryExpanded : ''}`}
      // Collapse only when the cursor leaves the whole gallery, so moving
      // between photos while expanded doesn't snap it shut.
      onMouseLeave={() => setExpandedState(false)}
    >
      {images.map((src, i) => (
        <figure
          key={i}
          className={styles.photo}
          // Expand only once the cursor is actually over a photo.
          onMouseEnter={() => setExpandedState(true)}
          // Scatter transform only while stacked; cleared when expanded so the
          // photos fall into their natural masonry-column positions.
          style={expanded ? undefined : scatter[i]}
        >
          <img className={styles.image} src={src} alt={`photo ${i + 1}`} />
        </figure>
      ))}

      {/* Album name over a radial gradient, centered on the pile. Fades out
          when expanded; pointer-events: none so it never blocks the hover. */}
      <div
        className={`${styles.albumLabel} ${
          expanded ? styles.albumLabelHidden : ''
        }`}
      >
        <span className={styles.albumName}>{name}</span>
      </div>
    </div>
  );
}

export default PhotoStack;
