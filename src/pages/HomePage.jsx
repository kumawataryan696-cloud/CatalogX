import { useLocation } from 'react-router-dom'
import { useMemo } from 'react'
import data from '../assets/data.json'
import { groupByCategory } from '../utils/groupByCategory'
import CategorySection from '../components/CategorySection'
import './HomePage.css'

function HomePage() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const activeCat = params.get('cat') || 'All'

  const grouped = useMemo(() => groupByCategory(data), [])

  const filtered = useMemo(() => {
    if (activeCat === 'All') return grouped
    return { [activeCat]: grouped[activeCat] || [] }
  }, [activeCat, grouped])

  return (
    <main className="home-page">
      {Object.entries(filtered).map(([category, items]) => (
        <CategorySection key={category} category={category} items={items} />
      ))}
    </main>
  )
}

export default HomePage