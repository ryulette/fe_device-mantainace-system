import { useEffect, useState } from "react";
import { dashboardApi } from "../api/modules";

export default function DashboardUser() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // dashboardApi.getUserActivities().then(res => setActivities(res.data)).catch(console.error);
    setActivities([
      {
        id: 1,
        type: "Báo cáo sự cố",
        desc: "Màn hình Dell Ultrasharp không lên nguồn",
        time: "10 phút trước",
        status: "Pending",
      },
      {
        id: 2,
        type: "Bảo trì",
        desc: "Đã hoàn thành bảo trì Máy in Canon LBP2900",
        time: "2 giờ trước",
        status: "Done",
      },
    ]);
  }, []);

  return (
    <div className="page-grid">
      <div className="page-header glass-card">
        <div>
          <h2>Hoạt động của bạn</h2>
          <p className="muted">
            Danh sách sự cố đã báo cáo và thiết bị liên quan
          </p>
        </div>
        <div className="header-actions">
          <button className="primary-btn">+ Thêm báo cáo sự cố</button>
        </div>
      </div>

      <div className="table-shell glass-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Loại hoạt động</th>
                <th>Mô tả chi tiết</th>
                <th>Thời gian</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((act) => (
                <tr key={act.id}>
                  <td>
                    <strong>{act.type}</strong>
                  </td>
                  <td>{act.desc}</td>
                  <td className="muted">{act.time}</td>
                  <td>
                    <span
                      className="badge"
                      style={{
                        borderColor:
                          act.status === "Done" ? "#40e0b0" : "#ffd166",
                        color: act.status === "Done" ? "#40e0b0" : "#ffd166",
                      }}
                    >
                      {act.status}
                    </span>
                  </td>
                </tr>
              ))}
              {activities.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-cell">
                    Chưa có hoạt động nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
