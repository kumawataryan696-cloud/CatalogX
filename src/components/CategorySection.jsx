import ItemCard from './ItemCard'
import './CategorySection.css'

const catColor = {
  Cars: '#e84c3d',
  Bikes: '#f7931e',
  Phones: '#4fc3f7',
  Computers: '#a78bfa',
}

function CategorySection({ category, items }) {
  return (
    <section className="cat-section">
      <div className="cat-header">
        <h2
          className="cat-title"
          style={{ color: catColor[category] || '#fff' }}
        >
          {category}
        </h2>
        <span className="cat-count">{items.length} items</span>
        <div className="cat-divider" />
      </div>
      <div className="item-grid">
        {items.map((item) => (
          <ItemCard key={item.itemname} item={item} />
        ))}
      </div>
    </section>
  )
}

export default CategorySection