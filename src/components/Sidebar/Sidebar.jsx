
import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.logo}>TRAZIO</h2>
      <p className={styles.tagline}>Move Beyond Delivery.</p>

      <nav className={styles.nav}>
        <p className={`${styles.navItem} ${styles.active}`}>Dashboard</p>
        <p className={styles.navItem}>Shipments</p>
        <p className={styles.navItem}>Riders</p>
        <p className={styles.navItem}>Customers</p>
        <p className={styles.navItem}>Reports</p>
        <p className={styles.navItem}>Settings</p>
      </nav>
    </aside>
  );
}

export default Sidebar;
