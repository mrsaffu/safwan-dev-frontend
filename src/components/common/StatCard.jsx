import styles from './StatCard.module.css';

/**
 * StatCard — reusable portfolio statistic item.
 * Designed to sit inside a shared statistics container.
 */
function StatCard({ icon, value, label, className = '' }) {
  return (
    <article className={`${styles.statCard} ${className}`}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}

      <div className={styles.content}>
        <p className={styles.value}>{value}</p>
        <p className={styles.label}>{label}</p>
      </div>
    </article>
  );
}

export default StatCard;
