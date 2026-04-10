import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import EmptyState from '../components/EmptyState'
import { dashboardApi, devicesApi, schedulesApi, incidentsApi } from '../api/modules'
import { useAuth } from '../auth/AuthContext'
import { formatCurrency } from '../utils/formatters'

export default function DashboardPage() {
  const { user, getRoleLabel } = useAuth()
  const [stats, setStats] = useState(null)
  const [extra, setExtra] = useState({ devices: 0, schedules: 0, incidents: 0 })
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        if (user?.role === 'ROLE_TECHNICIAN') {
          const techStats = await dashboardApi.getTechStats()
          setStats(techStats)
        } else if (['ROLE_ADMIN', 'ROLE_MANAGER'].includes(user?.role)) {
          const adminStats = await dashboardApi.getAdminStats()
          setStats(adminStats)
        }

        const [devices, schedules, incidents] = await Promise.all([
          devicesApi.getAll({ size: 200 }),
          schedulesApi.getAll({ size: 200 }),
          incidentsApi.getAll({ size: 200 }),
        ])
        setExtra({
          devices: devices?.totalElements ?? devices?.content?.length ?? 0,
          schedules: schedules?.totalElements ?? schedules?.content?.length ?? 0,
          incidents: incidents?.totalElements ?? incidents?.content?.length ?? 0,
        })
      } catch (err) {
        setError(err?.response?.data?.message || err?.message || 'Không tải được dashboard.')
      }
    }
    load()
  }, [user?.role])

  const cards = user?.role === 'ROLE_TECHNICIAN'
    ? [
        { label: 'Lịch được giao', value: stats?.assignedSchedules ?? 0, helper: 'Khối lượng công việc bạn đang theo dõi trong ca làm việc.' },
        { label: 'Sự cố phụ trách', value: stats?.assignedIncidents ?? 0, helper: 'Các yêu cầu cần xử lý hoặc bám sát trong hôm nay.' },
        { label: 'Hoàn thành tháng này', value: stats?.completedThisMonth ?? 0, helper: 'Số đầu việc đã khép lại và bàn giao thành công.' },
      ]
    : [
        { label: 'Tổng thiết bị', value: stats?.totalDevices ?? extra.devices, helper: 'Toàn bộ tài sản thiết bị đang được quản lý trong hệ thống.' },
        { label: 'Sự cố đang mở', value: stats?.openIncidents ?? extra.incidents, helper: 'Các yêu cầu đang chờ phân công, xử lý hoặc xác nhận.' },
        { label: 'Lịch sắp tới', value: stats?.upcomingSchedules ?? extra.schedules, helper: 'Những hạng mục bảo trì đã được lên kế hoạch trong giai đoạn gần nhất.' },
        { label: 'Chi phí tháng', value: formatCurrency(stats?.monthlyCost ?? 0), helper: 'Tổng chi phí đã ghi nhận cho bảo trì và khắc phục sự cố.' },
      ]

  return (
    <div className="page-grid">
      <PageHeader
        title={user?.role === 'ROLE_USER' ? 'Không gian theo dõi cá nhân' : user?.role === 'ROLE_TECHNICIAN' ? 'Bảng điều phối công việc' : 'Tổng quan vận hành'}
        subtitle={user?.role === 'ROLE_ADMIN' ? 'Theo dõi toàn cảnh thiết bị, sự cố và kế hoạch bảo trì để điều hành hệ thống hiệu quả hơn.' : user?.role === 'ROLE_MANAGER' ? 'Nắm tiến độ xử lý, phân công nhân sự và kiểm soát kế hoạch bảo trì theo từng giai đoạn.' : user?.role === 'ROLE_TECHNICIAN' ? 'Tập trung vào các hạng mục đang được giao, ưu tiên xử lý sự cố và xác nhận hoàn thành đúng tiến độ.' : 'Xem nhanh tình trạng thiết bị và các yêu cầu hỗ trợ có liên quan đến bạn.'}
      />

      {error ? <div className="error-box">{error}</div> : null}

      <div className="stats-grid">
        {cards.map((item) => <StatCard key={item.label} {...item} />)}
      </div>

      <div className="stats-grid secondary-grid">
        <StatCard label="Thiết bị đang theo dõi" value={extra.devices} helper={user?.role === 'ROLE_USER' ? 'Danh mục thiết bị mà bạn có thể tra cứu và gửi yêu cầu hỗ trợ.' : 'Danh sách thiết bị đang được lưu hồ sơ và cập nhật trạng thái.'} />
        <StatCard label="Lịch bảo trì hiện có" value={extra.schedules} helper={user?.role === 'ROLE_TECHNICIAN' ? 'Các lịch cần bám sát để hoàn thành đúng hạn.' : 'Những đợt kiểm tra, bảo dưỡng đã được lên kế hoạch.'} />
        <StatCard label="Yêu cầu sự cố" value={extra.incidents} helper={user?.role === 'ROLE_USER' ? 'Những yêu cầu hỗ trợ đã được ghi nhận trong hệ thống.' : 'Các sự cố đang được tiếp nhận, phân công hoặc xử lý.'} />
      </div>

      {!stats && !error ? <EmptyState title="Đang tải số liệu vận hành" message="Hệ thống đang đồng bộ dữ liệu mới nhất để hiển thị lên bảng điều khiển." /> : null}
    </div>
  )
}
