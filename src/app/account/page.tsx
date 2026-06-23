'use client'
import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { fmtDate, fmtPrice, STATUS_LABEL, PAYMENT_LABEL, FALLBACK_IMG } from '@/lib/utils'

const SC: Record<string, string> = { CONFIRMED:'s-confirmed', CANCELLED:'s-cancelled', PENDING:'s-pending' }
const PC: Record<string, string> = { PAID:'s-confirmed', PENDING:'s-pending', REFUNDED:'s-cancelled', FAILED:'s-cancelled' }

export default function AccountPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [tab,    setTab]    = useState('reservations')
  const [resas,  setResas]  = useState<any[]>([])
  const [rLoading, setRL]   = useState(true)
  const [pMsg,   setPMsg]   = useState('')
  const [pErr,   setPErr]   = useState('')
  const [pSave,  setPSave]  = useState(false)
  const [name,   setName]   = useState('')
  const [email,  setEmail]  = useState('')
  const [phone,  setPhone]  = useState('')

  const user = session?.user as any

  useEffect(() => { if (status === 'unauthenticated') router.push('/login') }, [status, router])
  useEffect(() => {
    if (user) { setName(user.name || ''); setEmail(user.email || '') }
  }, [user])
  useEffect(() => {
    if (status !== 'authenticated') return
    fetch('/api/reservations').then(r => r.json()).then(d => setResas(Array.isArray(d) ? d : [])).finally(() => setRL(false))
  }, [status])

  const handleCancel = async (id: number) => {
    if (!confirm('Annuler cette réservation ?')) return
    const res = await fetch(`/api/reservations/${id}`, { method:'DELETE' })
    if (res.ok) setResas(prev => prev.map(r => r.id === id ? {...r, status:'CANCELLED'} : r))
    else { const d = await res.json(); alert(d.error || 'Erreur') }
  }

  const handleProfile = async (e: React.FormEvent) => {
    e.preventDefault(); setPMsg(''); setPErr(''); setPSave(true)
    try {
      const res  = await fetch('/api/users/profile', { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name, email, phone }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setPMsg('✅ Profil mis à jour avec succès !')
    } catch (err: any) { setPErr(err.message) }
    finally { setPSave(false) }
  }

  if (status === 'loading') return <div className="loader" style={{ minHeight:'60vh' }}><div className="spinner"/></div>

  const active    = resas.filter(r => r.status === 'CONFIRMED')
  const cancelled = resas.filter(r => r.status === 'CANCELLED')
  const spent     = resas.filter(r => r.status === 'CONFIRMED').reduce((s, r) => s + r.totalPrice, 0)

  return (
    <div style={{ background:'var(--bg)', minHeight:'calc(100vh - 70px)', padding:'2.5rem 0' }}>
      <div className="container">
        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-lg-3">
            <div className="account-sidebar text-center">
              <div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div>
              <h5 style={{ color:'#fff', fontWeight:700, margin:0 }}>{user?.name}</h5>
              <p style={{ color:'rgba(255,255,255,.55)', fontSize:'.8rem', margin:'.2rem 0 1rem' }}>{user?.email}</p>
              {user?.role === 'ADMIN' && (
                <span style={{ background:'var(--accent)', color:'#fff', borderRadius:20, padding:'.2rem .75rem', fontSize:'.72rem', fontWeight:700, display:'inline-block', marginBottom:'1rem' }}>
                  <i className="bi bi-shield-check me-1"/>ADMINISTRATEUR
                </span>
              )}
              <div style={{ background:'rgba(255,255,255,.1)', borderRadius:10, padding:'.75rem', margin:'.5rem 0 1rem', display:'flex', justifyContent:'space-around', fontSize:'.8rem', color:'rgba(255,255,255,.8)' }}>
                <div className="text-center"><div style={{ fontWeight:900, fontSize:'1.2rem', color:'var(--accent)' }}>{resas.length}</div>Total</div>
                <div className="text-center"><div style={{ fontWeight:900, fontSize:'1.2rem', color:'var(--accent)' }}>{active.length}</div>Actives</div>
                <div className="text-center"><div style={{ fontWeight:900, fontSize:'1.1rem', color:'var(--accent)' }}>{fmtPrice(spent)}</div>Dépensé</div>
              </div>
              <hr style={{ borderColor:'rgba(255,255,255,.15)', margin:'0 0 1rem' }}/>
              <nav className="d-flex flex-column gap-1 text-start">
                <button className={`sidebar-link${tab==='reservations'?' active':''}`} onClick={() => setTab('reservations')}>
                  <i className="bi bi-calendar-check"/>Mes réservations
                  {active.length > 0 && <span style={{ marginLeft:'auto', background:'var(--accent)', borderRadius:20, padding:'0 .55rem', fontSize:'.72rem', fontWeight:700 }}>{active.length}</span>}
                </button>
                <button className={`sidebar-link${tab==='profile'?' active':''}`} onClick={() => setTab('profile')}>
                  <i className="bi bi-person"/>Mon profil
                </button>
                {user?.role === 'ADMIN' && <Link href="/admin" className="sidebar-link"><i className="bi bi-shield"/>Administration</Link>}
                <hr style={{ borderColor:'rgba(255,255,255,.12)', margin:'.5rem 0' }}/>
                <button className="sidebar-link danger" onClick={() => signOut({ callbackUrl:'/' })}>
                  <i className="bi bi-box-arrow-right"/>Déconnexion
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="col-lg-9">
            {tab === 'reservations' && (
              <div>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h3 style={{ fontFamily:'var(--font-display)', color:'var(--primary)', margin:0 }}>Mes réservations</h3>
                    <p style={{ color:'var(--text-muted)', fontSize:'.85rem', margin:0 }}>{active.length} active{active.length>1?'s':''} · {cancelled.length} annulée{cancelled.length>1?'s':''}</p>
                  </div>
                  <Link href="/destinations" className="btn-primary-rv"><i className="bi bi-plus-lg"/>Nouvelle</Link>
                </div>
                {rLoading ? <div className="loader"><div className="spinner"/></div> :
                  resas.length === 0 ? (
                    <div className="text-center py-5" style={{ background:'#fff', borderRadius:'var(--radius-lg)' }}>
                      <i className="bi bi-calendar-x" style={{ fontSize:'3rem', color:'var(--text-muted)' }}/>
                      <h5 className="mt-3" style={{ color:'var(--text-muted)' }}>Aucune réservation</h5>
                      <Link href="/destinations" className="btn-accent-rv mt-2 d-inline-flex"><i className="bi bi-compass"/>Explorer</Link>
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-3">
                      {resas.map(r => (
                        <div key={r.id} className="resa-card">
                          <div className="row g-3 align-items-center">
                            <div className="col-md-2 col-3">
                              <div style={{ position:'relative', width:'100%', height:70 }}>
                                <Image src={r.destination?.images?.[0] || FALLBACK_IMG} alt={r.destination?.name} fill sizes="80px" style={{ objectFit:'cover', borderRadius:10 }}/>
                              </div>
                            </div>
                            <div className="col-md-4 col-9">
                              <div style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.05rem', color:'var(--primary)' }}>{r.destination?.name}</div>
                              <div style={{ fontSize:'.8rem', color:'var(--text-muted)' }}><i className="bi bi-geo-alt me-1"/>{r.destination?.country}</div>
                            </div>
                            <div className="col-md-3">
                              <div style={{ fontSize:'.8rem', color:'var(--text-muted)' }}>
                                <i className="bi bi-calendar me-1"/>{fmtDate(r.startDate)}<br/>
                                <span style={{ paddingLeft:'1.2rem' }}>→ {fmtDate(r.endDate)}</span>
                              </div>
                              <div style={{ fontSize:'.8rem', color:'var(--text-muted)' }}><i className="bi bi-people me-1"/>{r.persons} pers.</div>
                              <div style={{ fontWeight:900, color:'var(--primary)', fontSize:'1rem', marginTop:'.2rem' }}>{fmtPrice(r.totalPrice)}</div>
                            </div>
                            <div className="col-md-3 d-flex flex-column align-items-md-end gap-2">
                              <span className={`status ${SC[r.status]}`}>{STATUS_LABEL[r.status]}</span>
                              <span className={`status ${PC[r.paymentStatus]}`} style={{ fontSize:'.68rem' }}>
                                <i className="bi bi-credit-card me-1"/>{PAYMENT_LABEL[r.paymentStatus]}
                              </span>
                              {r.status === 'CONFIRMED' && (
                                <button onClick={() => handleCancel(r.id)}
                                  style={{ background:'transparent', border:'1px solid #fee2e2', color:'var(--danger)', borderRadius:7, fontSize:'.76rem', padding:'.22rem .65rem', cursor:'pointer', fontWeight:700 }}>
                                  <i className="bi bi-x-circle me-1"/>Annuler
                                </button>
                              )}
                            </div>
                          </div>
                          {r.notes && <div style={{ marginTop:'.75rem', paddingTop:'.75rem', borderTop:'1px solid var(--border)', fontSize:'.82rem', color:'var(--text-muted)' }}>
                            <i className="bi bi-chat-left-text me-2"/>Note : {r.notes}
                          </div>}
                        </div>
                      ))}
                    </div>
                  )}
              </div>
            )}

            {tab === 'profile' && (
              <div style={{ background:'#fff', borderRadius:'var(--radius-lg)', padding:'2rem', boxShadow:'var(--shadow)' }}>
                <h3 style={{ fontFamily:'var(--font-display)', color:'var(--primary)', marginBottom:'1.5rem' }}>Mon profil</h3>
                {pMsg && <div className="alert-rv alert-success mb-3">{pMsg}</div>}
                {pErr && <div className="alert-rv alert-danger mb-3">{pErr}</div>}
                <form onSubmit={handleProfile}>
                  <div className="row g-3">
                    <div className="col-md-6"><div className="field"><label>Nom complet</label><input type="text" value={name} onChange={e => setName(e.target.value)} required/></div></div>
                    <div className="col-md-6"><div className="field"><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required/></div></div>
                    <div className="col-md-6"><div className="field"><label>Téléphone</label><input type="tel" placeholder="+33 6 00 00 00 00" value={phone} onChange={e => setPhone(e.target.value)}/></div></div>
                    <div className="col-md-6"><div className="field"><label>Rôle</label><input type="text" value={user?.role==='ADMIN'?'Administrateur':'Utilisateur'} disabled style={{ opacity:.6 }}/></div></div>
                    <div className="col-12 pt-1">
                      <button type="submit" disabled={pSave} className="btn-primary-rv">
                        {pSave ? <><span className="spinner" style={{ width:16,height:16,borderWidth:2 }}/>Sauvegarde…</> : <><i className="bi bi-check2"/>Sauvegarder</>}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
