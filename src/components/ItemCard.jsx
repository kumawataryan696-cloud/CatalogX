import { useNavigate } from 'react-router-dom'
import './ItemCard.css'

const catColor = {
  Cars: '#e84c3d',
  Bikes: '#f7931e',
  Phones: '#4fc3f7',
  Computers: '#a78bfa',
}

function ItemCard({ item }) {
  const navigate = useNavigate()

  return (
    <div
      className="item-card"
      style={{ '--accent': catColor[item.category] || '#fff' }}
      onClick={() => navigate(`/item/${encodeURIComponent(item.itemname)}`)}
    >
      <div className="card-img-wrap">
        <img src={item.image} alt={item.itemname} loading="lazy" />
        <span className="card-arrow">→</span>
      </div>
      <div className="card-body">
        <div className="card-name">{item.itemname}</div>
        <div className="card-props">
          {item.itemprops.slice(0, 2).map((p) => (
            <span key={p.label} className="prop-chip">
              {p.label}: {p.value}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ItemCard