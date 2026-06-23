'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function AdminSidebar() {
  const path = usePathname()
  const al = (p: string) => `admin-link${path === p ? ' active' : ''}`
  return (
    <aside className="admin-aside">
      <div className="admin-aside-lbl">Administration</div>
      <Link href="/admin"                className={al('/admin')}>              <i className="bi bi-speedometer2" />Tableau de bord</Link>
      <Link href="/admin/destinations"   className={al('/admin/destinations')}>  <i className="bi bi-compass" />Destinations</Link>
      <Link href="/admin/reservations"   className={al('/admin/reservations')}>  <i className="bi bi-calendar-check" />Réservations</Link>
      <Link href="/admin/users"          className={al('/admin/users')}>          <i className="bi bi-people" />Utilisateurs</Link>
      <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', margin: '1rem 0' }} />
      <Link href="/" className="admin-link"><i className="bi bi-arrow-left" />Retour au site</Link>
    </aside>
  )
}
