// Ce fichier active le Suspense automatique de Next.js App Router.
// Affiché pendant le chargement des Server Components (SSR/ISR).
export default function Loading() {
  return (
    <div style={{
      display: 'flex', justifyContent: 'center',
      alignItems: 'center', minHeight: '60vh', flexDirection: 'column', gap: '1rem',
    }}>
      <div style={{
        width: 44, height: 44,
        border: '3px solid var(--border)',
        borderTopColor: 'var(--primary)',
        borderRadius: '50%',
        animation: 'spin .7s linear infinite',
      }} />
      <p style={{ color: 'var(--text-muted)', fontSize: '.88rem', margin: 0 }}>Chargement…</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
