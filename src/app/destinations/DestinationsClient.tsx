'use client'
import { useState, useEffect, useCallback } from 'react'
import DestinationCard from '@/components/destinations/DestinationCard'
import { ALL_TAGS, CONTINENTS } from '@/lib/utils'

type Dest = { id: number; name: string; country: string; continent: string; description: string; basePrice: number; images: string[]; tags: string[]; rating: number; featured: boolean }

export default function DestinationsClient({ initialParams }: { initialParams: any }) {
  const [dests,   setDests]   = useState<Dest[]>([])
  const [total,   setTotal]   = useState(0)
  const [pages,   setPages]   = useState(1)
  const [page,    setPage]    = useState(1)
  const [loading, setLoading] = useState(true)

  const [search,    setSearch]    = useState(initialParams?.search    || '')
  const [country,   setCountry]   = useState(initialParams?.country   || '')
  const [continent, setContinent] = useState(initialParams?.continent || '')
  const [tag,       setTag]       = useState(initialParams?.tag       || '')
  const [minPrice,  setMinPrice]  = useState(initialParams?.minPrice  || '')
  const [maxPrice,  setMaxPrice]  = useState(initialParams?.maxPrice  || '')
  const [applied,   setApplied]   = useState(initialParams || {})

  const load = useCallback(async (filters: any, p = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ ...filters, page: String(p), limit: '9' })
      Object.keys(filters).forEach(k => { if (!filters[k]) params.delete(k) })
      const res  = await fetch(`/api/destinations?${params}`)
      const data = await res.json()
      setDests(data.destinations || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
      setPage(data.page  || 1)
    } catch {}
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load(applied, 1) }, [applied, load])

  const apply = (e: React.FormEvent) => {
    e.preventDefault()
    setApplied({ search, country, continent, tag, minPrice, maxPrice })
  }

  const reset = () => {
    setSearch(''); setCountry(''); setContinent(''); setTag(''); setMinPrice(''); setMaxPrice('')
    setApplied({})
  }

  const hasFilter = !!(applied.search || applied.country || applied.continent || applied.tag || applied.minPrice || applied.maxPrice)

  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* ── FILTRES ── */}
        <div className="col-lg-3">
          <div className="filter-panel">
            <h6><i className="bi bi-sliders me-2" style={{ color: 'var(--accent)' }} />Filtres</h6>
            <form onSubmit={apply}>
              <div className="field mb-3">
                <label>Recherche</label>
                <div className="ig"><span className="ig-icon"><i className="bi bi-search" /></span>
                  <input type="text" placeholder="Destination…" value={search} onChange={e => setSearch(e.target.value)} />
                </div>
              </div>
              <div className="field mb-3">
                <label>Continent</label>
                <select value={continent} onChange={e => setContinent(e.target.value)}>
                  {CONTINENTS.map(c => <option key={c} value={c}>{c || 'Tous'}</option>)}
                </select>
              </div>
              <div className="field mb-3">
                <label>Pays</label>
                <input type="text" placeholder="France, Japon…" value={country} onChange={e => setCountry(e.target.value)} />
              </div>
              <div className="field mb-3">
                <label>Thème</label>
                <select value={tag} onChange={e => setTag(e.target.value)}>
                  <option value="">Tous les thèmes</option>
                  {ALL_TAGS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="row g-2 mb-4">
                <div className="col-6">
                  <div className="field"><label>Prix min (€)</label>
                    <input type="number" placeholder="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                  </div>
                </div>
                <div className="col-6">
                  <div className="field"><label>Prix max (€)</label>
                    <input type="number" placeholder="500" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn-primary-rv w-100 mb-2" style={{ justifyContent: 'center' }}>
                <i className="bi bi-search" />Appliquer
              </button>
              {hasFilter && (
                <button type="button" className="btn-outline-rv w-100" style={{ justifyContent: 'center' }} onClick={reset}>
                  <i className="bi bi-x-circle" />Réinitialiser
                </button>
              )}
            </form>

            {/* Filtres actifs */}
            {hasFilter && (
              <div className="mt-3 d-flex flex-wrap gap-1">
                {applied.search    && <span style={chip}>{applied.search}</span>}
                {applied.continent && <span style={chip}>{applied.continent}</span>}
                {applied.country   && <span style={chip}>{applied.country}</span>}
                {applied.tag       && <span style={chip}>🏷 {applied.tag}</span>}
                {applied.minPrice  && <span style={chip}>≥ {applied.minPrice}€</span>}
                {applied.maxPrice  && <span style={chip}>≤ {applied.maxPrice}€</span>}
              </div>
            )}
          </div>
        </div>

        {/* ── GRILLE ── */}
        <div className="col-lg-9">
          {loading ? (
            <div className="loader"><div className="spinner" /></div>
          ) : dests.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-search" style={{ fontSize: '3rem', color: 'var(--text-muted)' }} />
              <h5 className="mt-3" style={{ color: 'var(--text-muted)' }}>Aucune destination trouvée</h5>
              {hasFilter && <button className="btn-outline-rv mt-3" onClick={reset}>Réinitialiser les filtres</button>}
            </div>
          ) : (
            <>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span style={{ fontSize: '.85rem', color: 'var(--text-muted)' }}>
                  {total} destination{total > 1 ? 's' : ''} {hasFilter ? 'trouvée' : 'disponible'}{total > 1 ? 's' : ''}
                </span>
              </div>
              <div className="row g-4">
                {dests.map(d => (
                  <div key={d.id} className="col-sm-6 col-xl-4">
                    <DestinationCard destination={d} />
                  </div>
                ))}
              </div>
              {pages > 1 && (
                <div className="d-flex justify-content-center mt-5 gap-1">
                  <button className="page-btn" disabled={page <= 1} onClick={() => load(applied, page - 1)}>
                    <i className="bi bi-chevron-left" />
                  </button>
                  {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                    <button key={p} className={`page-btn${p === page ? ' active' : ''}`} onClick={() => load(applied, p)}>{p}</button>
                  ))}
                  <button className="page-btn" disabled={page >= pages} onClick={() => load(applied, page + 1)}>
                    <i className="bi bi-chevron-right" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

const chip: React.CSSProperties = {
  background: 'rgba(26,60,94,.08)', color: 'var(--primary)',
  borderRadius: 20, padding: '.2rem .7rem', fontSize: '.76rem', fontWeight: 600,
}
