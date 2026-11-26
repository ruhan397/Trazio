
import styles from "./StatCard.module.css";

function StatCard({ title, value, change, icon, variant }) {
  return (
    <div className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.top}>
        <span className={styles.label}>{title}</span>
        <span className={styles.icon}>{icon}</span>
      </div>

      <div className={styles.value}>{value}</div>

      <div className={styles.bottom}>
        <span className={styles.change}>{change}</span>
      </div>
    </div>
  );
}

export default StatCard;
