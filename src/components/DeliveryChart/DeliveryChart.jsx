
import styles from "./DeliveryChart.module.css";

function DeliveryChart() {
  const data = [
    { day: "Mon", value: 45 },
    { day: "Tue", value: 70 },
    { day: "Wed", value: 55 },
    { day: "Thu", value: 85 },
    { day: "Fri", value: 65 },
    { day: "Sat", value: 95 },
    { day: "Sun", value: 75 },
  ];

  return (
    <section className={styles.chartCard}>
      <div className={styles.header}>
        <div>
          <h2>Shipment Overview</h2>
          <p>Weekly delivery performance</p>
        </div>

        <span className={styles.period}>Last 7 days</span>
      </div>

      <div className={styles.chart}>
        {data.map((item) => (
          <div className={styles.barGroup} key={item.day}>
            <div className={styles.barArea}>
              <div
                className={styles.bar}
                style={{ height: `${item.value}%` }}
              />
            </div>

            <span className={styles.day}>{item.day}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DeliveryChart;
