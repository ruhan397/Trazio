
import Sidebar from "./components/Sidebar/Sidebar";
import styles from "./App.module.css";
import Topbar from "./components/Topbar/Topbar";
import StatCard from "./components/StatCard/StatCard";
import DeliveryChart from "./components/DeliveryChart/DeliveryChart";
import RecentShipments from "./components/RecentShipments/RecentShipments";
import CustomerWebsite from "./pages/CustomerWebsite/CustomerWebsite";
import Auth from "./pages/Auth/Auth";
import ProtectedRoute from "./components/ProtectedRoute";

function AdminDashboard() {
  return (
    <div className={styles.app}>
      <Sidebar />

      <main className={styles.main}>
        <Topbar />

        <div className={styles.statsGrid}>
          <StatCard
            title="TOTAL SHIPMENTS"
            value="12,840"
            change="+12.8% this month"
            icon="📦"
            variant="blue"
          />

          <StatCard
            title="IN TRANSIT"
            value="2,480"
            change="Currently moving"
            icon="🚚"
            variant="purple"
          />

          <StatCard
            title="DELIVERED"
            value="9,640"
            change="+8.4% this month"
            icon="✓"
            variant="green"
          />

          <StatCard
            title="PENDING"
            value="720"
            change="Needs attention"
            icon="◷"
            variant="orange"
          />
        </div>

        <div className={styles.chartSection}>
          <DeliveryChart />
        </div>

        <RecentShipments />

        <h1>Welcome to TRAZIO</h1>
        <p>Your logistics operations, all in one place.</p>
      </main>
    </div>
  );
}

function App() {
  const currentPath = window.location.pathname;

  if (currentPath === "/admin") {
    return (
      <ProtectedRoute requiredRole="admin">
        <AdminDashboard />
      </ProtectedRoute>
    );
  }

  if (currentPath === "/auth") {
    return <Auth />;
  }

  return <CustomerWebsite />;
}

export default App;
