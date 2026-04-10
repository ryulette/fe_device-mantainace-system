import { useEffect, useState } from "react";
import { dashboardApi } from "../api/modules";

export default function DashboardAdmin() {
  const [stats, setStats] = useState({
    totalDevices: 0,
    faultyDevices: 0,
    weeklySchedules: 0,
    monthlyCost: 0,
  });

  useEffect(() => {
    // Gọi API thật khi có backend:
    // dashboardApi.getAdminStats().then(res => setStats(res.data)).catch(console.error);

    // Mock data để xem UI:
    setStats({
      totalDevices: 124,
      faultyDevices: 8,
      weeklySchedules: 15,
      monthlyCost: 25000000,
    });
  }, []);

  return (
    <div className="page-grid">
      <div className="page-header glass-card">
        <div>
          <h2>Tổng quan Hệ thống</h2>
          <p className="muted">
            Số liệu thống kê dành cho Quản trị viên (Admin)
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass-card">
          <p className="stat-label">Tổng thiết bị</p>
          <h3>{stats.totalDevices}</h3>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Toàn bộ thiết bị trong hệ thống
          </p>
        </div>
        <div className="stat-card glass-card">
          <p className="stat-label" style={{ color: "#ff8d8d" }}>
            Thiết bị đang lỗi
          </p>
          <h3>{stats.faultyDevices}</h3>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Cần xử lý khắc phục
          </p>
        </div>
        <div className="stat-card glass-card">
          <p className="stat-label">Lịch bảo trì tuần</p>
          <h3>{stats.weeklySchedules}</h3>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Đã lên lịch trong tuần này
          </p>
        </div>
        <div className="stat-card glass-card" style={{ gridColumn: "span 3" }}>
          <p className="stat-label">Tổng chi phí bảo trì tháng (VNĐ)</p>
          <h3>{stats.monthlyCost.toLocaleString()} đ</h3>
        </div>
      </div>
    </div>
  );
}
