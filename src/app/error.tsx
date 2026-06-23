'use client'
import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[Reservia Error]', error)
  }, [error])

  return (
    <div style={{
      minHeight: '60vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: '2rem',
    }}>
      <div style={{
        width: 70, height: 70,
        background: '#fee2e2', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '2rem', marginBottom: '1.5rem',
      }}>
        <i className="bi bi-exclamation-triangle" style={{ color: 'var(--danger)' }} />
      </div>

      <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '.75rem' }}>
        Une erreur est survenue
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: 380, marginBottom: '2rem' }}>
        {error.message || 'Une erreur inattendue s\'est produite. Veuillez réessayer.'}
      </p>

      <div className="d-flex gap-3 flex-wrap justify-content-center">
        <button onClick={reset} className="btn-primary-rv" style={{ fontSize: '.95rem', padding: '.65rem 1.6rem' }}>
          <i className="bi bi-arrow-clockwise" />Réessayer
        </button>
        <a href="/" className="btn-outline-rv" style={{ fontSize: '.95rem', padding: '.65rem 1.6rem' }}>
          <i className="bi bi-house" />Accueil
        </a>
      </div>
    </div>
  )
}
