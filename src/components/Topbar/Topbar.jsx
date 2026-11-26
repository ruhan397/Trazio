
import styles from "./Topbar.module.css";

function Topbar() {
  return (
    <header className={styles.topbar}>
      <div>
        <h2 className={styles.title}>Dashboard</h2>
        <p className={styles.subtitle}>
          Welcome back! Here's your overview.
        </p>
      </div>

      <div className={styles.admin}>
        Admin
      </div>
    </header>
  );
}

export default Topbar;
