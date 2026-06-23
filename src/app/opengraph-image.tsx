import { ImageResponse } from 'next/og'

// Génération automatique de l'image Open Graph (og:image)
// Affichée lors du partage sur les réseaux sociaux
export const runtime = 'edge'
export const alt = 'Reservia — Réservez vos voyages'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f2744 0%, #1a3c5e 50%, #0d3060 100%)',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <div style={{ fontSize: 80, fontWeight: 900, color: '#ffffff', letterSpacing: -2 }}>
            Reserv<span style={{ color: '#e8a045' }}>ia</span>
          </div>
          <div style={{ fontSize: 28, color: 'rgba(255,255,255,.75)', fontFamily: 'sans-serif', fontWeight: 300 }}>
            Réservez vos voyages de rêve
          </div>
          <div style={{
            display: 'flex', gap: 24, marginTop: 16,
            fontSize: 18, color: 'rgba(255,255,255,.6)', fontFamily: 'sans-serif',
          }}>
            <span>🌏 50+ destinations</span>
            <span>⭐ 4.9/5</span>
            <span>🔒 Paiement sécurisé</span>
          </div>
        </div>
      </div>
    ),
    size
  )
}
