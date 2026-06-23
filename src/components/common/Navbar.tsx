'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'

export default function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [dd,   setDd]   = useState(false)

  const user    = session?.user as any
  const isAdmin = user?.role === 'ADMIN'
  const cl      = (p: string) => `nav-link${pathname === p ? ' active' : ''}`

  return (
    <nav className="navbar-rv">
      <div className="container d-flex align-items-center justify-content-between">
        <Link href="/" className="brand">Reserv<span>ia</span></Link>

        <button className="d-lg-none" onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', fontSize: '1.4rem', color: 'var(--primary)', cursor: 'pointer' }}>
          <i className={`bi bi-${open ? 'x-lg' : 'list'}`} />
        </button>

        <div className={`d-lg-flex align-items-center gap-1 ${open ? 'd-flex flex-column' : 'd-none'}`}
          style={open ? mobileMenu : {}}>
          <Link href="/"             className={cl('/')}             onClick={() => setOpen(false)}><i className="bi bi-house me-1" />Accueil</Link>
          <Link href="/destinations" className={cl('/destinations')} onClick={() => setOpen(false)}><i className="bi bi-compass me-1" />Destinations</Link>
          {session && <Link href="/account" className={cl('/account')} onClick={() => setOpen(false)}><i className="bi bi-calendar-check me-1" />Mes réservations</Link>}
          {isAdmin  && <Link href="/admin"  className={cl('/admin')}   onClick={() => setOpen(false)}><i className="bi bi-shield-check me-1" />Admin</Link>}

          {session ? (
            <div style={{ position: 'relative', marginLeft: '.5rem' }}>
              <button onClick={() => setDd(!dd)} style={userBtn}>
                <span style={avatar}>{user?.name?.charAt(0).toUpperCase()}</span>
                {user?.name?.split(' ')[0]}
                <i className="bi bi-chevron-down" style={{ fontSize: '.65rem' }} />
              </button>
              {dd && (
                <div style={dropdown}>
                  <Link href="/account" onClick={() => setDd(false)} style={ddItem}><i className="bi bi-person me-2" />Mon compte</Link>
                  {isAdmin && <Link href="/admin" onClick={() => setDd(false)} style={ddItem}><i className="bi bi-shield me-2" />Administration</Link>}
                  <hr style={{ margin: '.3rem 0', borderColor: 'var(--border)' }} />
                  <button onClick={() => signOut({ callbackUrl: '/' })} style={{ ...ddItem, color: 'var(--danger)', border: 'none', background: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
                    <i className="bi bi-box-arrow-right me-2" />Déconnexion
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="d-flex gap-2" style={{ marginLeft: '.5rem' }}>
              <Link href="/login"    className="nav-link">Connexion</Link>
              <Link href="/register" className="btn-nav nav-link">S'inscrire</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

const mobileMenu: React.CSSProperties = {
  position: 'absolute', top: '100%', left: 0, right: 0,
  background: '#fff', padding: '1rem', boxShadow: 'var(--shadow-lg)',
  zIndex: 999, flexDirection: 'column', gap: '.3rem',
}
const userBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '.5rem',
  background: '#fff', border: '1.5px solid var(--border)',
  borderRadius: 10, padding: '.38rem .9rem',
  fontWeight: 700, fontSize: '.85rem', color: 'var(--primary)', cursor: 'pointer',
}
const avatar: React.CSSProperties = {
  width: 26, height: 26, background: 'var(--primary)', borderRadius: '50%',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#fff', fontSize: '.72rem', fontWeight: 900,
}
const dropdown: React.CSSProperties = {
  position: 'absolute', right: 0, top: 'calc(100% + 6px)',
  background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-lg)',
  minWidth: 185, border: '1px solid var(--border)', zIndex: 999, padding: '.3rem 0',
}
const ddItem: React.CSSProperties = {
  display: 'flex', alignItems: 'center', padding: '.65rem 1rem',
  fontSize: '.88rem', color: 'var(--text)', textDecoration: 'none',
}
