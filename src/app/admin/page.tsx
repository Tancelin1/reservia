import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { fmtPrice, STATUS_LABEL } from '@/lib/utils'

export const dynamic = 'force-dynamic'

const SC: Record<string, string> = { CONFIRMED: 's-confirmed', CANCELLED: 's-cancelled', PENDING: 's-pending' }

export default async function AdminDashboard() {
  const [totalUsers, totalDests, totalResas, revenueData, recent] = await Promise.all([
    prisma.user.count(),
    prisma.destination.count({ where: { available: true } }),
    prisma.reservation.count({ where: { status: 'CONFIRMED' } }),
    prisma.reservation.aggregate({ _sum: { totalPrice: true }, where: { status: 'CONFIRMED' } }),
    prisma.reservation.findMany({
      take: 5, orderBy: { createdAt: 'desc' },
      include: { destination: { select: { name: true } }, user: { select: { name: true, email: true } } },
    }),
  ])

  const cards = [
    { icon: 'people',         label: 'Utilisateurs', value: totalUsers,     color: '#3b82f6' },
    { icon: 'compass',        label: 'Destinations', value: totalDests,      color: 'var(--accent)' },
    { icon: 'calendar-check', label: 'Réservations', value: totalResas,      color: '#10b981' },
    { icon: 'currency-euro',  label: 'Revenus',      value: fmtPrice(revenueData._sum.totalPrice || 0), color: '#8b5cf6' },
  ]

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', margin: 0 }}>Tableau de bord</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', margin: 0 }}>Vue d'ensemble de la plateforme</p>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {cards.map(c => (
          <div key={c.label} className="col-sm-6 col-xl-3">
            <div className="stat-card" style={{ borderLeftColor: c.color }}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="stat-card-lbl mb-1">{c.label}</div>
                  <div className="stat-card-val">{c.value}</div>
                </div>
                <div className="stat-card-icon" style={{ background: `${c.color}18`, color: c.color }}>
                  <i className={`bi bi-${c.icon}`} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div style={{ background: '#fff', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
            <div className="d-flex justify-content-between align-items-center p-3" style={{ borderBottom: '1px solid var(--border)' }}>
              <h5 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', margin: 0 }}>Réservations récentes</h5>
              <Link href="/admin/reservations" style={{ fontSize: '.82rem', color: 'var(--primary)', fontWeight: 700 }}>
                Voir tout <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <table className="table-rv">
              <thead><tr><th>#</th><th>Voyageur</th><th>Destination</th><th>Total</th><th>Statut</th></tr></thead>
              <tbody>
                {recent.map(r => (
                  <tr key={r.id}>
                    <td style={{ color: 'var(--text-muted)' }}>#{r.id}</td>
                    <td>
                      <div style={{ fontWeight: 700, fontSize: '.88rem' }}>{r.user.name}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--text-muted)' }}>{r.user.email}</div>
                    </td>
                    <td style={{ fontWeight: 600, fontSize: '.88rem' }}>{r.destination.name}</td>
                    <td><strong style={{ color: 'var(--primary)' }}>{fmtPrice(r.totalPrice)}</strong></td>
                    <td><span className={`status ${SC[r.status]}`}>{STATUS_LABEL[r.status]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-lg-4">
          <div style={{ background: '#fff', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
            <h5 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '1.25rem' }}>Actions rapides</h5>
            <div className="d-flex flex-column gap-2">
              {[
                { href: '/admin/destinations', icon: 'plus-lg',        label: 'Ajouter une destination', color: 'var(--primary)' },
                { href: '/admin/reservations', icon: 'calendar-check', label: 'Gérer les réservations',  color: '#10b981' },
                { href: '/admin/users',        icon: 'people',         label: 'Gérer les utilisateurs',  color: '#3b82f6' },
              ].map(a => (
                <Link key={a.href} href={a.href} style={{ display: 'flex', alignItems: 'center', gap: '.75rem', padding: '.85rem', background: 'var(--bg)', borderRadius: 10, color: 'var(--text)' }}>
                  <div style={{ width: 38, height: 38, background: a.color, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                    <i className={`bi bi-${a.icon}`} />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '.88rem' }}>{a.label}</span>
                  <i className="bi bi-chevron-right ms-auto" style={{ color: 'var(--text-muted)', fontSize: '.8rem' }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
