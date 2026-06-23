'use client'
import { useState, useEffect } from 'react'
import { fmtDate, fmtPrice, STATUS_LABEL } from '@/lib/utils'

const SC: Record<string, string> = { CONFIRMED: 's-confirmed', CANCELLED: 's-cancelled', PENDING: 's-pending' }

export default function AdminReservations() {
  const [resas,   setResas]   = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter,  setFilter]  = useState('ALL')
  const [search,  setSearch]  = useState('')

  useEffect(() => {
    fetch('/api/reservations?all=1')
      .then(r => r.json())
      .then(d => setResas(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false))
  }, [])

  const cancel = async (id: number) => {
    if (!confirm('Annuler cette réservation ?')) return
    const res = await fetch(`/api/reservations/${id}`, { method: 'DELETE' })
    if (res.ok) setResas(prev => prev.map(r => r.id === id ? { ...r, status: 'CANCELLED' } : r))
  }

  const byStatus = filter === 'ALL' ? resas : resas.filter(r => r.status === filter)
  const filtered = byStatus.filter(r =>
    r.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    r.destination?.name?.toLowerCase().includes(search.toLowerCase()) ||
    String(r.id).includes(search)
  )
  const revenue = resas.filter(r => r.status === 'CONFIRMED').reduce((s, r) => s + r.totalPrice, 0)

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', margin: 0 }}>Réservations</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', margin: 0 }}>{resas.length} au total</p>
        </div>
        <div style={{ background: '#fff', borderRadius: 10, padding: '.55rem 1rem', boxShadow: 'var(--shadow)', fontSize: '.85rem' }}>
          Revenus confirmés : <strong style={{ color: 'var(--primary)' }}>{fmtPrice(revenue)}</strong>
        </div>
      </div>

      <div className="d-flex gap-2 mb-3 flex-wrap">
        {['ALL', 'CONFIRMED', 'PENDING', 'CANCELLED'].map(s => {
          const count = s === 'ALL' ? resas.length : resas.filter(r => r.status === s).length
          return (
            <button key={s} onClick={() => setFilter(s)}
              style={{ background: filter === s ? 'var(--primary)' : '#fff', color: filter === s ? '#fff' : 'var(--text-muted)', border: '1.5px solid', borderColor: filter === s ? 'var(--primary)' : 'var(--border)', borderRadius: 8, padding: '.38rem .9rem', fontSize: '.82rem', fontWeight: 700, cursor: 'pointer' }}>
              {s === 'ALL' ? 'Toutes' : STATUS_LABEL[s]}
              <span style={{ marginLeft: '.4rem', background: filter === s ? 'rgba(255,255,255,.2)' : 'var(--bg)', borderRadius: 20, padding: '0 .45rem', fontSize: '.76rem' }}>{count}</span>
            </button>
          )
        })}
        <input type="text" placeholder="Rechercher…" value={search} onChange={e => setSearch(e.target.value)}
          style={{ marginLeft: 'auto', border: '1.5px solid var(--border)', borderRadius: 9, padding: '.4rem .85rem', fontSize: '.85rem', outline: 'none', width: 220 }} />
      </div>

      {loading ? <div className="loader"><div className="spinner" /></div> : (
        <div style={{ background: '#fff', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="table-rv">
              <thead><tr><th>#</th><th>Voyageur</th><th>Destination</th><th>Dates</th><th>Pers.</th><th>Total</th><th>Statut</th><th>Action</th></tr></thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id}>
                    <td style={{ color: 'var(--text-muted)' }}>#{r.id}</td>
                    <td>
                      <div style={{ fontWeight: 700, fontSize: '.88rem' }}>{r.user?.name}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--text-muted)' }}>{r.user?.email}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 700, fontSize: '.88rem' }}>{r.destination?.name}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--text-muted)' }}>{r.destination?.country}</div>
                    </td>
                    <td style={{ fontSize: '.82rem', whiteSpace: 'nowrap' }}>
                      <div>{fmtDate(r.startDate)}</div>
                      <div style={{ color: 'var(--text-muted)' }}>→ {fmtDate(r.endDate)}</div>
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 700 }}>{r.persons}</td>
                    <td><strong style={{ color: 'var(--primary)' }}>{fmtPrice(r.totalPrice)}</strong></td>
                    <td><span className={`status ${SC[r.status]}`}>{STATUS_LABEL[r.status]}</span></td>
                    <td>
                      {r.status === 'CONFIRMED' && (
                        <button onClick={() => cancel(r.id)} style={{ background: '#fef2f2', color: 'var(--danger)', border: 'none', borderRadius: 7, padding: '.25rem .65rem', fontSize: '.78rem', fontWeight: 700, cursor: 'pointer' }}>
                          <i className="bi bi-x-circle me-1" />Annuler
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  )
}
