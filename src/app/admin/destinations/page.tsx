'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { FALLBACK_IMG } from '@/lib/utils'

const EMPTY = { name: '', country: '', description: '', fullDesc: '', basePrice: '', images: '', available: true }

export default function AdminDestinations() {
  const [dests,   setDests]   = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal,   setModal]   = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form,    setForm]    = useState<any>(EMPTY)
  const [saving,  setSaving]  = useState(false)
  const [msg,     setMsg]     = useState('')
  const [err,     setErr]     = useState('')
  const [search,  setSearch]  = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/destinations?limit=50')
    const data = await res.json()
    setDests(data.destinations || [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const openCreate = () => { setForm(EMPTY); setEditing(null); setMsg(''); setErr(''); setModal(true) }
  const openEdit   = (d: any) => {
    setForm({ name: d.name, country: d.country, description: d.description, fullDesc: d.fullDesc || '',
      basePrice: d.basePrice, images: d.images?.join('\n') || '', available: d.available })
    setEditing(d); setMsg(''); setErr(''); setModal(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setMsg(''); setErr(''); setSaving(true)
    const payload = { ...form, basePrice: parseFloat(form.basePrice), images: form.images.split('\n').map((s: string) => s.trim()).filter(Boolean) }
    try {
      const res = editing
        ? await fetch(`/api/destinations/${editing.id}`, { method: 'PUT',  headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        : await fetch('/api/destinations',               { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setMsg(editing ? '✅ Destination mise à jour !' : '✅ Destination créée !')
      load()
      setTimeout(() => setModal(false), 1100)
    } catch (er: any) { setErr(er.message || 'Erreur.') }
    finally { setSaving(false) }
  }

  const handleDelete = async (d: any) => {
    if (!confirm(`Supprimer "${d.name}" ? Action irréversible.`)) return
    await fetch(`/api/destinations/${d.id}`, { method: 'DELETE' })
    setDests(prev => prev.filter(x => x.id !== d.id))
  }

  const filtered = dests.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.country.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', margin: 0 }}>Destinations</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', margin: 0 }}>{dests.length} destination(s)</p>
        </div>
        <div className="d-flex gap-2">
          <input type="text" placeholder="Filtrer…" value={search} onChange={e => setSearch(e.target.value)}
            style={{ border: '1.5px solid var(--border)', borderRadius: 9, padding: '.45rem .9rem', fontSize: '.88rem', outline: 'none', width: 200 }} />
          <button onClick={openCreate} className="btn-primary-rv"><i className="bi bi-plus-lg" />Ajouter</button>
        </div>
      </div>

      {loading ? <div className="loader"><div className="spinner" /></div> : (
        <div style={{ background: '#fff', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
          <table className="table-rv">
            <thead><tr><th>Destination</th><th>Pays</th><th>Prix / nuit</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <div style={{ position: 'relative', width: 46, height: 46, flexShrink: 0 }}>
                        <Image src={d.images?.[0] || FALLBACK_IMG} alt={d.name} fill sizes="46px" style={{ objectFit: 'cover', borderRadius: 9 }} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '.9rem' }}>{d.name}</div>
                        <div style={{ fontSize: '.76rem', color: 'var(--text-muted)', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.description}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: '.86rem' }}>{d.country}</td>
                  <td><strong style={{ color: 'var(--primary)' }}>{d.basePrice}€</strong></td>
                  <td><span className={`status ${d.available ? 's-confirmed' : 's-cancelled'}`}>{d.available ? 'Disponible' : 'Masquée'}</span></td>
                  <td>
                    <div className="d-flex gap-2">
                      <button onClick={() => openEdit(d)} style={{ background: '#eff6ff', color: '#1d4ed8', border: 'none', borderRadius: 7, padding: '.3rem .75rem', fontSize: '.8rem', fontWeight: 700, cursor: 'pointer' }}>
                        <i className="bi bi-pencil me-1" />Modifier
                      </button>
                      <button onClick={() => handleDelete(d)} style={{ background: '#fef2f2', color: 'var(--danger)', border: 'none', borderRadius: 7, padding: '.3rem .75rem', fontSize: '.8rem', fontWeight: 700, cursor: 'pointer' }}>
                        <i className="bi bi-trash me-1" />Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setModal(false) }}>
          <div className="modal-box">
            <div className="modal-header">
              <h4>{editing ? `Modifier — ${editing.name}` : 'Nouvelle destination'}</h4>
              <button className="modal-close" onClick={() => setModal(false)}>&times;</button>
            </div>
            {msg && <div className="alert-rv alert-success mb-3">{msg}</div>}
            {err && <div className="alert-rv alert-danger mb-3">{err}</div>}
            <form onSubmit={handleSave}>
              <div className="row g-3">
                <div className="col-md-6"><div className="field"><label>Nom *</label><input required value={form.name} onChange={e => setForm((f: any) => ({ ...f, name: e.target.value }))} /></div></div>
                <div className="col-md-6"><div className="field"><label>Pays *</label><input required value={form.country} onChange={e => setForm((f: any) => ({ ...f, country: e.target.value }))} /></div></div>
                <div className="col-md-6"><div className="field"><label>Prix (€/pers/nuit) *</label><input type="number" required min="1" step="0.01" value={form.basePrice} onChange={e => setForm((f: any) => ({ ...f, basePrice: e.target.value }))} /></div></div>
                <div className="col-md-6 d-flex align-items-end pb-1">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '.5rem', cursor: 'pointer', userSelect: 'none', fontWeight: 700, fontSize: '.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    <input type="checkbox" checked={form.available} onChange={e => setForm((f: any) => ({ ...f, available: e.target.checked }))} style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
                    Disponible
                  </label>
                </div>
                <div className="col-12"><div className="field"><label>Description courte *</label><textarea rows={2} required value={form.description} onChange={e => setForm((f: any) => ({ ...f, description: e.target.value }))} /></div></div>
                <div className="col-12"><div className="field"><label>Description complète</label><textarea rows={4} value={form.fullDesc} onChange={e => setForm((f: any) => ({ ...f, fullDesc: e.target.value }))} /></div></div>
                <div className="col-12"><div className="field"><label>URLs images (une par ligne)</label><textarea rows={3} placeholder="https://images.unsplash.com/…" value={form.images} onChange={e => setForm((f: any) => ({ ...f, images: e.target.value }))} /></div></div>
                <div className="col-12 d-flex gap-2 pt-1">
                  <button type="submit" disabled={saving} className="btn-primary-rv">
                    {saving ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />Enregistrement…</> : <><i className="bi bi-check2" />{editing ? 'Mettre à jour' : 'Créer'}</>}
                  </button>
                  <button type="button" className="btn-outline-rv" onClick={() => setModal(false)}>Annuler</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
