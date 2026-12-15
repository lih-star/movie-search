import styles from './movieCardSkeleton.module.css';

export default function MovieCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.poster} />
      <div className={styles.line} />
      <div className={styles.lineShort} />
    </div>
  );
}