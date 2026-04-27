import './SpecCard.css'

const catColor = {
  Cars: '#e84c3d',
  Bikes: '#f7931e',
  Phones: '#4fc3f7',
  Computers: '#a78bfa',
}

function SpecCard({ label, value, category }) {
  return (
    <div
      className="spec-card"
      style={{ '--accent': catColor[category] || '#fff' }}
    >
      <span className="spec-label">{label}</span>
      <span className="spec-value">{value}</span>
    </div>
  )
}

export default SpecCard