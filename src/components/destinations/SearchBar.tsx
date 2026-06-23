'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBar() {
  const [search, setSearch] = useState('')
  const [date,   setDate]   = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    router.push(`/destinations?${params.toString()}`)
  }

  return (
    <div className="search-card">
      <h5><i className="bi bi-search me-2" style={{ color: 'var(--accent)' }} />Trouver votre voyage</h5>
      <form onSubmit={handleSubmit}>
        <div className="field mb-3">
          <label>Destination</label>
          <div className="ig">
            <span className="ig-icon"><i className="bi bi-geo-alt" /></span>
            <input type="text" placeholder="Bali, Tokyo, Paris…"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="field mb-4">
          <label>Date de départ</label>
          <div className="ig">
            <span className="ig-icon"><i className="bi bi-calendar" /></span>
            <input type="date" value={date} min={new Date().toISOString().split('T')[0]}
              onChange={e => setDate(e.target.value)} />
          </div>
        </div>
        <button type="submit" className="btn-search">
          <i className="bi bi-search" />Rechercher des voyages
        </button>
      </form>
    </div>
  )
}
