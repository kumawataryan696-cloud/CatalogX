import { useParams, useNavigate } from 'react-router-dom'
import data from '../assets/data.json'
import SpecCard from '../components/SpecCard'
import './DetailPage.css'

const catColor = {
  Cars: '#e84c3d',
  Bikes: '#f7931e',
  Phones: '#4fc3f7',
  Computers: '#a78bfa',
}

function DetailPage() {
  const { name } = useParams()
  const navigate = useNavigate()

  const item = data.find(
    (d) => d.itemname === decodeURIComponent(name)
  )

  if (!item) {
    return (
      <div className="not-found">
        <p>Item not found.</p>
        <button onClick={() => navigate('/')}>← Go Back</button>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <div className="detail-hero">
        <img src={item.image} alt={item.itemname} />
        <div className="hero-gradient" />
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← BACK
        </button>
        <div className="hero-labels">
          <span
            className="cat-badge"
            style={{ background: catColor[item.category] || '#fff',
                     color: ['Bikes','Phones'].includes(item.category) ? '#000' : '#fff' }}
          >
            {item.category}
          </span>
          <h1 className="item-title">{item.itemname}</h1>
        </div>
      </div>

      {/* Specs */}
      <div className="detail-body">
        <p className="specs-label">SPECIFICATIONS</p>
        <div className="specs-grid">
          {item.itemprops.map((prop) => (
            <SpecCard
              key={prop.label}
              label={prop.label}
              value={prop.value}
              category={item.category}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default DetailPage