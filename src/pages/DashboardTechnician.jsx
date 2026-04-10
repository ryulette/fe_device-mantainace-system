import { useEffect, useState } from "react";
import { dashboardApi } from "../api/modules";

export default function DashboardTechnician() {
  const [stats, setStats] = useState({
    completedTasks: 0,
    pendingTasks: 0,
  });

  useEffect(() => {
    // dashboardApi.getTechStats().then(res => setStats(res.data)).catch(console.error);
    setStats({ completedTasks: 42, pendingTasks: 5 });
  }, []);

  return (
    <div className="page-grid">
      <div className="page-header glass-card">
        <div>
          <h2>Tiến độ Công việc</h2>
          <p className="muted">Thống kê công việc của Kỹ thuật viên</p>
        </div>
      </div>

      <div className="dual-grid">
        <div className="stat-card glass-card">
          <p className="stat-label">Đã hoàn thành</p>
          <h3>{stats.completedTasks}</h3>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Công việc đã xử lý xong
          </p>
        </div>
        <div className="stat-card glass-card">
          <p className="stat-label" style={{ color: "#ffd166" }}>
            Đang chờ xử lý
          </p>
          <h3>{stats.pendingTasks}</h3>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Cần thực hiện ngay
          </p>
        </div>
      </div>
    </div>
  );
}
