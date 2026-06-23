import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '70vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: '2rem',
    }}>
      <div style={{
        width: 90, height: 90,
        background: 'rgba(26,60,94,.08)', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '2.5rem', marginBottom: '1.5rem',
      }}>
        <i className="bi bi-compass" style={{ color: 'var(--primary)' }} />
      </div>

      <h1 style={{
        fontFamily: 'var(--font-display)', fontSize: '5rem',
        fontWeight: 900, color: 'var(--primary)', lineHeight: 1, marginBottom: '.5rem',
      }}>404</h1>

      <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text)', marginBottom: '1rem' }}>
        Page introuvable
      </h2>

      <p style={{ color: 'var(--text-muted)', maxWidth: 420, marginBottom: '2rem', lineHeight: 1.7 }}>
        La destination que vous cherchez n'existe pas ou a été supprimée.
        Explorez nos autres offres de voyages !
      </p>

      <div className="d-flex gap-3 flex-wrap justify-content-center">
        <Link href="/" className="btn-primary-rv" style={{ fontSize: '1rem', padding: '.7rem 1.8rem' }}>
          <i className="bi bi-house" />Accueil
        </Link>
        <Link href="/destinations" className="btn-accent-rv" style={{ fontSize: '1rem', padding: '.7rem 1.8rem' }}>
          <i className="bi bi-compass" />Destinations
        </Link>
      </div>
    </div>
  )
}
