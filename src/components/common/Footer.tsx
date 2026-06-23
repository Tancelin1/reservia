import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4 pb-4">
          <div className="col-lg-4">
            <div className="footer-brand mb-2">Reserv<span>ia</span></div>
            <p style={{ fontSize: '.86rem', lineHeight: 1.7, maxWidth: 300 }}>
              Votre plateforme de confiance pour découvrir et réserver les plus belles destinations du monde.
            </p>
          </div>
          <div className="col-6 col-lg-2">
            <div style={{ color: '#fff', fontWeight: 700, fontSize: '.8rem', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '.9rem' }}>Navigation</div>
            <div className="d-flex flex-column gap-2">
              <Link href="/"             className="footer-link">Accueil</Link>
              <Link href="/destinations" className="footer-link">Destinations</Link>
              <Link href="/account"      className="footer-link">Mes réservations</Link>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <div style={{ color: '#fff', fontWeight: 700, fontSize: '.8rem', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '.9rem' }}>Compte</div>
            <div className="d-flex flex-column gap-2">
              <Link href="/login"    className="footer-link">Connexion</Link>
              <Link href="/register" className="footer-link">Inscription</Link>
            </div>
          </div>
          <div className="col-lg-4">
            <div style={{ color: '#fff', fontWeight: 700, fontSize: '.8rem', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '.9rem' }}>Contact</div>
            <p style={{ fontSize: '.86rem', marginBottom: '.5rem' }}><i className="bi bi-envelope me-2" style={{ color: 'var(--accent)' }} />contact@reservia.com</p>
            <p style={{ fontSize: '.86rem' }}><i className="bi bi-telephone me-2" style={{ color: 'var(--accent)' }} />+33 1 23 45 67 89</p>
          </div>
        </div>
        <hr style={{ borderColor: 'rgba(255,255,255,.1)', margin: '0 0 1rem' }} />
        <div className="d-flex flex-wrap justify-content-between" style={{ fontSize: '.78rem' }}>
          <span>© 2024 Reservia. Tous droits réservés.</span>
          <span style={{ color: 'rgba(255,255,255,.35)' }}>Next.js 14 · Prisma · SQLite · NextAuth</span>
        </div>
      </div>
    </footer>
  )
}
