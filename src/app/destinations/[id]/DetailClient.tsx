'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { FALLBACK_IMG, fmtPrice } from '@/lib/utils'

type Dest = {
  id: number; name: string; country: string; continent: string
  description: string; fullDesc: string | null
  basePrice: number; images: string[] | string; tags: string[] | string
  rating: number; _count: { reservations: number }
}

// Garantit un tableau même si SQLite retourne une string JSON
function safeArray(val: string[] | string | null | undefined): string[] {
  if (!val) return []
  if (Array.isArray(val)) return val
  try { const p = JSON.parse(val); return Array.isArray(p) ? p : [] }
  catch { return [] }
}

export default function DetailClient({ destination: d }: { destination: Dest }) {
  const { data: session } = useSession()
  const router = useRouter()
  const [imgIdx,    setImgIdx]    = useState(0)
  const [startDate, setStartDate] = useState('')
  const [endDate,   setEndDate]   = useState('')
  const [persons,   setPersons]   = useState(1)
  const [notes,     setNotes]     = useState('')
  const [booking,   setBooking]   = useState(false)
  const [success,   setSuccess]   = useState('')
  const [error,     setError]     = useState('')

  const images   = safeArray(d.images)
  const tags     = safeArray(d.tags)
  const imgSrc   = images.length > 0 ? images : [FALLBACK_IMG]

  const todayStr = new Date().toISOString().split('T')[0]
  const days     = startDate && endDate
    ? Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000)
    : 0
  const total    = days > 0 ? d.basePrice * persons * days : 0

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(''); setSuccess('')
    if (!session) { router.push('/login'); return }
    if (days <= 0) { setError("La date de retour doit être après la date d'arrivée."); return }
    setBooking(true)
    try {
      const res  = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destinationId: d.id, startDate, endDate, persons, notes }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setSuccess(`🎉 Réservation confirmée ! Total : ${fmtPrice(total)}`)
      setStartDate(''); setEndDate(''); setPersons(1); setNotes('')
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la réservation.')
    } finally {
      setBooking(false)
    }
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '80vh' }}>
      <div className="container py-5">

        {/* Breadcrumb */}
        <nav style={{ fontSize: '.82rem', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: 'var(--primary)' }}>Accueil</Link>
          <span style={{ color: 'var(--text-muted)', margin: '0 .5rem' }}>/</span>
          <Link href="/destinations" style={{ color: 'var(--primary)' }}>Destinations</Link>
          <span style={{ color: 'var(--text-muted)', margin: '0 .5rem' }}>/</span>
          <span style={{ color: 'var(--text-muted)' }}>{d.name}</span>
        </nav>

        <div className="row g-5">
          {/* ── Galerie ── */}
          <div className="col-lg-7">

            {/* Image principale */}
            <div className="detail-hero-wrap mb-3" style={{ position: 'relative' }}>
              <Image
                src={imgSrc[imgIdx]}
                alt={`${d.name} vue ${imgIdx + 1}`}
                fill priority
                sizes="(max-width:992px) 100vw, 58vw"
                style={{ objectFit: 'cover' }}
              />
              <span style={{ position:'absolute',bottom:'1rem',right:'1rem',
                background:'rgba(0,0,0,.5)',color:'#fff',borderRadius:20,
                padding:'.25rem .75rem',fontSize:'.78rem' }}>
                {imgIdx + 1} / {imgSrc.length}
              </span>
              {imgSrc.length > 1 && <>
                <button
                  onClick={() => setImgIdx(i => (i - 1 + imgSrc.length) % imgSrc.length)}
                  style={arrowBtn('left')}>
                  <i className="bi bi-chevron-left"/>
                </button>
                <button
                  onClick={() => setImgIdx(i => (i + 1) % imgSrc.length)}
                  style={arrowBtn('right')}>
                  <i className="bi bi-chevron-right"/>
                </button>
              </>}
            </div>

            {/* Miniatures */}
            {imgSrc.length > 1 && (
              <div style={{ display:'grid',
                gridTemplateColumns:`repeat(${Math.min(imgSrc.length,4)},1fr)`,
                gap:'.6rem', marginBottom:'1.75rem' }}>
                {imgSrc.slice(0,4).map((img,i) => (
                  <div key={i} style={{ position:'relative', height:130 }}>
                    <Image src={img} alt={`Aperçu ${i+1}`} fill sizes="25vw"
                      style={{ objectFit:'cover', borderRadius:10, cursor:'pointer',
                        opacity: i===imgIdx ? 1 : .6,
                        outline: i===imgIdx ? '3px solid var(--accent)' : 'none' }}
                      onClick={() => setImgIdx(i)}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Badges */}
            <div className="d-flex align-items-center gap-3 flex-wrap mb-3">
              <span className="badge-country">
                <i className="bi bi-globe me-1"/>{d.country}
              </span>
              <span style={{ background:'rgba(26,60,94,.07)',color:'var(--primary)',
                borderRadius:20,padding:'.25rem .75rem',fontSize:'.78rem',fontWeight:600 }}>
                {d.continent}
              </span>
              <span style={{ fontSize:'.82rem',color:'var(--text-muted)' }}>
                <i className="bi bi-people me-1"/>{d._count.reservations} voyageurs
              </span>
              <div>
                {[1,2,3,4,5].map(s =>
                  <i key={s} className="bi bi-star-fill"
                    style={{ color:'var(--accent)',fontSize:'.78rem' }}/>
                )}
                <span style={{ fontSize:'.78rem',color:'var(--text-muted)',marginLeft:'.3rem' }}>
                  {Number(d.rating).toFixed(1)}
                </span>
              </div>
            </div>

            <h1 style={{ fontFamily:'var(--font-display)',fontSize:'2.2rem',
              color:'var(--primary)',marginBottom:'1rem' }}>{d.name}</h1>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="d-flex flex-wrap gap-2 mb-3">
                {tags.map(t => (
                  <span key={t} style={{ background:'rgba(232,160,69,.12)',
                    color:'var(--accent-dark)',borderRadius:20,
                    padding:'.3rem .85rem',fontSize:'.8rem',fontWeight:700 }}>
                    <i className="bi bi-tag me-1"/>{t}
                  </span>
                ))}
              </div>
            )}

            <p style={{ color:'var(--text-muted)',lineHeight:1.85,
              fontSize:'.95rem',marginBottom:'1.5rem' }}>
              {d.fullDesc || d.description}
            </p>

            {/* Infos pratiques */}
            <div className="row g-3 mt-2">
              {[
                { icon:'calendar-check', label:'Disponibilité', val:"Toute l'année" },
                { icon:'people',         label:'Groupe',        val:'1 à 20 pers.' },
                { icon:'translate',      label:'Langue',        val:'Guide français' },
                { icon:'shield-check',   label:'Assurance',     val:'Incluse' },
              ].map(f => (
                <div key={f.label} className="col-6">
                  <div style={{ background:'#fff',border:'1px solid var(--border)',
                    borderRadius:10,padding:'.9rem 1rem',
                    display:'flex',alignItems:'center',gap:'.75rem' }}>
                    <i className={`bi bi-${f.icon}`}
                      style={{ color:'var(--primary)',fontSize:'1.1rem' }}/>
                    <div>
                      <div style={{ fontSize:'.73rem',color:'var(--text-muted)',
                        fontWeight:700,textTransform:'uppercase' }}>{f.label}</div>
                      <div style={{ fontSize:'.88rem',fontWeight:700 }}>{f.val}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Formulaire de réservation ── */}
          <div className="col-lg-5">
            <div className="booking-card">
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <span style={{ fontSize:'.78rem',color:'var(--text-muted)' }}>À partir de</span>
                  <div className="price-tag">{d.basePrice}€<sub> /pers/nuit</sub></div>
                </div>
                <span style={{ background:'rgba(232,160,69,.15)',color:'var(--accent-dark)',
                  borderRadius:20,padding:'.28rem .85rem',fontSize:'.76rem',fontWeight:700 }}>
                  <i className="bi bi-fire me-1"/>Populaire
                </span>
              </div>

              {success && (
                <div className="alert-rv alert-success mb-3">
                  {success}
                  <div className="mt-2">
                    <Link href="/account" className="btn-primary-rv"
                      style={{ fontSize:'.8rem',padding:'.35rem .85rem' }}>
                      Voir mes réservations
                    </Link>
                  </div>
                </div>
              )}
              {error && <div className="alert-rv alert-danger mb-3">{error}</div>}

              <form onSubmit={handleBook}>
                <div className="field mb-3">
                  <label>Date d&apos;arrivée</label>
                  <div className="ig">
                    <span className="ig-icon"><i className="bi bi-calendar"/></span>
                    <input type="date" required min={todayStr} value={startDate}
                      onChange={e => {
                        setStartDate(e.target.value)
                        if (endDate && e.target.value >= endDate) setEndDate('')
                      }}/>
                  </div>
                </div>

                <div className="field mb-3">
                  <label>Date de départ</label>
                  <div className="ig">
                    <span className="ig-icon"><i className="bi bi-calendar-check"/></span>
                    <input type="date" required min={startDate || todayStr}
                      value={endDate} onChange={e => setEndDate(e.target.value)}/>
                  </div>
                </div>

                <div className="field mb-3">
                  <label>Nombre de personnes</label>
                  <div className="ig">
                    <span className="ig-icon"><i className="bi bi-people"/></span>
                    <select value={persons}
                      onChange={e => setPersons(parseInt(e.target.value))}>
                      {[1,2,3,4,5,6,7,8,9,10].map(n =>
                        <option key={n} value={n}>{n} personne{n>1?'s':''}</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="field mb-4">
                  <label>Notes / demandes spéciales</label>
                  <textarea
                    placeholder="Régime alimentaire, chambre accessible…"
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    rows={2}
                    style={{ fontSize:'.85rem' }}
                  />
                </div>

                {/* Récap prix */}
                {days > 0 && (
                  <div className="price-breakdown mb-4">
                    <div className="d-flex justify-content-between mb-1"
                      style={{ fontSize:'.82rem',color:'var(--text-muted)' }}>
                      <span>{d.basePrice}€ × {persons} pers. × {days} nuit{days>1?'s':''}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-1"
                      style={{ fontSize:'.82rem',color:'var(--text-muted)' }}>
                      <span>Frais de service</span><span>Inclus</span>
                    </div>
                    <hr style={{ borderColor:'var(--border)',margin:'.6rem 0' }}/>
                    <div className="d-flex justify-content-between total">
                      <span>Total</span><span>{fmtPrice(total)}</span>
                    </div>
                  </div>
                )}

                {/* Stripe notice */}
                <div style={{ background:'#eff6ff',border:'1px solid #bfdbfe',borderRadius:10,
                  padding:'.7rem 1rem',marginBottom:'1rem',fontSize:'.78rem',color:'#1e40af' }}>
                  <i className="bi bi-credit-card me-2"/>
                  Paiement sécurisé via <strong>Stripe</strong> (intégration disponible)
                </div>

                <button type="submit" disabled={booking} className="btn-accent-rv w-100"
                  style={{ justifyContent:'center',padding:'.85rem',fontSize:'1rem' }}>
                  {booking
                    ? <><span className="spinner" style={{ width:18,height:18,borderWidth:2 }}/>Réservation…</>
                    : <><i className="bi bi-calendar-check"/>Réserver maintenant</>
                  }
                </button>

                {!session && (
                  <p style={{ textAlign:'center',fontSize:'.8rem',
                    color:'var(--text-muted)',marginTop:'.75rem' }}>
                    <Link href="/login" style={{ color:'var(--primary)',fontWeight:700 }}>
                      Connectez-vous
                    </Link> pour réserver
                  </p>
                )}
              </form>

              {/* Trust badges */}
              <div className="d-flex justify-content-around mt-4 pt-3"
                style={{ borderTop:'1px solid var(--border)' }}>
                {[
                  { icon:'shield-check', txt:'Sécurisé' },
                  { icon:'arrow-repeat', txt:'Annulation gratuite' },
                  { icon:'headset',      txt:'24/7' },
                ].map(b => (
                  <div key={b.txt} className="text-center"
                    style={{ fontSize:'.72rem',color:'var(--text-muted)' }}>
                    <i className={`bi bi-${b.icon} d-block mb-1`}
                      style={{ fontSize:'1.1rem',color:'var(--primary)' }}/>
                    {b.txt}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const arrowBtn = (side: 'left' | 'right'): React.CSSProperties => ({
  position:'absolute', top:'50%', [side]:'1rem',
  transform:'translateY(-50%)',
  background:'rgba(255,255,255,.85)', border:'none', borderRadius:'50%',
  width:38, height:38, display:'flex', alignItems:'center', justifyContent:'center',
  cursor:'pointer', fontSize:'1rem', color:'var(--primary)',
})
