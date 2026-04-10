export default function StatCard({ label, value, helper }) {
  return (
    <div className="stat-card glass-card">
      <p className="stat-label">{label}</p>
      <h3>{value}</h3>
      {helper ? <p className="muted">{helper}</p> : null}
    </div>
  )
}
