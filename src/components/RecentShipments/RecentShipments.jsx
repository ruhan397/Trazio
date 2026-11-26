
import styles from "./RecentShipments.module.css";

function RecentShipments() {
  const shipments = [
    {
      id: "TRZ-10245",
      customer: "Rahim Ahmed",
      destination: "Dhaka",
      status: "Delivered",
      date: "24 Nov 2026",
    },
    {
      id: "TRZ-10246",
      customer: "Karim Hasan",
      destination: "Chittagong",
      status: "In Transit",
      date: "25 Nov 2026",
    },
    {
      id: "TRZ-10247",
      customer: "Nusrat Jahan",
      destination: "Rajshahi",
      status: "Pending",
      date: "26 Nov 2026",
    },
    {
      id: "TRZ-10248",
      customer: "Sabbir Hossain",
      destination: "Sylhet",
      status: "Delivered",
      date: "24 Nov 2026",
    },
  ];

  return (
    <section className={styles.shipmentsCard}>
      <div className={styles.header}>
        <div>
          <h2>Recent Shipments</h2>
          <p>Track your latest delivery activities</p>
        </div>

        <button className={styles.viewAll}>
          View All →
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>TRACKING ID</th>
              <th>CUSTOMER</th>
              <th>DESTINATION</th>
              <th>STATUS</th>
              <th>DELIVERY DATE</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map((item) => (
              <tr key={item.id}>
                <td className={styles.trackingId}>{item.id}</td>
                <td>{item.customer}</td>
                <td>{item.destination}</td>
                <td>
                  <span className={`${styles.status} ${styles[item.status.replace(" ", "")]}`}>
                    {item.status}
                  </span>
                </td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentShipments;
