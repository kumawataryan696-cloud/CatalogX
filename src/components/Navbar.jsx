import { useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

const categories = ['All', 'Cars', 'Bikes', 'Phones', 'Computers']

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const params = new URLSearchParams(location.search)
  const active = params.get('cat') || 'All'

  const handleFilter = (cat) => {
    if (cat === 'All') navigate('/')
    else navigate(`/?cat=${cat}`)
  }

  return (
    <header className="navbar">
      <div className="navbar-logo">
        GR<span>I</span>D
      </div>
      <div className="navbar-pills">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className={`pill pill-${cat} ${active === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  )
}

export default Navbar