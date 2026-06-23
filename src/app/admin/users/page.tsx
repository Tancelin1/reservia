import { prisma } from '@/lib/prisma'
import { fmtDate } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function AdminUsers() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, name: true, email: true, role: true, createdAt: true,
      _count: { select: { reservations: true } },
    },
  })

  return (
    <>
      <div className="mb-4">
        <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', margin: 0 }}>Utilisateurs</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', margin: 0 }}>{users.length} membres inscrits</p>
      </div>
      <div style={{ background: '#fff', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
        <table className="table-rv">
          <thead><tr><th>Utilisateur</th><th>Email</th><th>Rôle</th><th>Réservations</th><th>Inscrit le</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <div style={{ width: 34, height: 34, background: u.role === 'ADMIN' ? 'var(--accent)' : 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: '.82rem', flexShrink: 0 }}>
                      {u.name.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '.88rem' }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ fontSize: '.85rem', color: 'var(--text-muted)' }}>{u.email}</td>
                <td><span className={`status ${u.role === 'ADMIN' ? 's-pending' : 's-confirmed'}`}>{u.role === 'ADMIN' ? '⭐ Admin' : 'Utilisateur'}</span></td>
                <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--primary)' }}>{u._count.reservations}</td>
                <td style={{ fontSize: '.82rem', color: 'var(--text-muted)' }}>{fmtDate(u.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
