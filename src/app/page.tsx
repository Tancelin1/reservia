// ═══════════════════════════════════════════════════════════════
// STRATÉGIE DE RENDU : SSG + ISR
// - La homepage est générée statiquement au build (SSG)
// - Les destinations populaires sont revalidées toutes les heures (ISR)
//   via revalidate = 3600
// - Le hero, les features et les stats sont totalement statiques
// ═══════════════════════════════════════════════════════════════
import { prisma } from '@/lib/prisma'
import { parseImages, parseTags } from '@/lib/utils'
import DestinationCard from '@/components/destinations/DestinationCard'
import SearchBar from '@/components/destinations/SearchBar'
import Image from 'next/image'

// ISR : revalidation toutes les heures
export const revalidate = 3600

async function getPopularDestinations() {
  const dests = await prisma.destination.findMany({
    where: { available: true },
    take: 6,
    orderBy: { reservations: { _count: 'desc' } },
  })
  return dests.map(d => ({ ...d, images: parseImages(d.images), tags: parseTags(d.tags) }))
}

const STATS = [
  { val: '50+',  lbl: 'Destinations' },
  { val: '12k+', lbl: 'Voyageurs satisfaits' },
  { val: '98%',  lbl: 'Taux de satisfaction' },
  { val: '24/7', lbl: 'Support client' },
]

const FEATURES = [
  { icon: 'shield-check', title: 'Paiement sécurisé',     desc: 'Transactions cryptées et protection acheteur sur toutes vos réservations.' },
  { icon: 'headset',      title: 'Support 24/7',          desc: 'Notre équipe est disponible à toute heure pour vous accompagner.' },
  { icon: 'award',        title: 'Meilleur prix garanti', desc: 'Nous vous remboursons la différence si vous trouvez moins cher ailleurs.' },
  { icon: 'arrow-repeat', title: 'Annulation flexible',   desc: "Modifiez ou annulez votre réservation jusqu'à 48h avant le départ." },
]

export default async function HomePage() {
  // Data fetching direct Prisma (Server Component — pas de fetch client)
  const popular = await getPopularDestinations()

  return (
    <>
      {/* ── HERO ─────────────────────────────────── */}
      <section className="hero">
        {/* next/image pour le background → optimisation auto */}
        <div className="hero-bg">
          <Image
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=75"
            alt="Voyages du monde"
            fill
            priority           // LCP image → priority=true
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            quality={75}
          />
        </div>
        <div className="hero-overlay" />
        <div className="container hero-content" style={{ padding: '2rem 1rem' }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <p className="hero-eyebrow"><i className="bi bi-stars me-2" />Votre prochaine aventure vous attend</p>
              <h1 className="hero-title">
                Explorez le monde,<br />
                <span className="accent">créez des souvenirs</span><br />
                inoubliables.
              </h1>
              <p className="hero-sub">
                Des centaines de destinations à portée de clic. Réservez en quelques minutes et vivez l'expérience de votre vie.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <a href="#popular" className="btn-accent-rv" style={{ fontSize: '1rem', padding: '.75rem 2rem' }}>
                  <i className="bi bi-compass" />Découvrir
                </a>
                <a href="/destinations" className="btn-ghost">
                  <i className="bi bi-play-circle" />En savoir plus
                </a>
              </div>
            </div>
            {/* SearchBar : Client Component car elle a un état form */}
            <div className="col-lg-5 offset-lg-1">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── (statique, rendu au build) ── */}
      <section className="stats-bar">
        <div className="container">
          <div className="row">
            {STATS.map(s => (
              <div key={s.lbl} className="col-6 col-md-3 text-center py-2">
                <span className="stat-num">{s.val}</span>
                <span className="stat-lbl d-block">{s.lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULAR (ISR : données fraîches toutes les heures) ── */}
      <section id="popular" style={{ background: 'var(--bg)', padding: '5rem 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <p className="section-eyebrow"><i className="bi bi-fire me-1" />Tendances</p>
            <h2 className="section-title mb-2">Destinations populaires</h2>
            <p className="section-sub">Les destinations les plus réservées par nos voyageurs</p>
          </div>
          <div className="row g-4">
            {popular.map(d => (
              <div key={d.id} className="col-sm-6 col-lg-4">
                <DestinationCard destination={d} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <a href="/destinations" className="btn-accent-rv" style={{ fontSize: '1rem', padding: '.8rem 2.5rem' }}>
              Voir toutes les destinations <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>
      </section>

      {/* ── FEATURES (statique) ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title mb-2">Pourquoi choisir Reservia ?</h2>
            <p className="section-sub">Simple, sécurisé, inoubliable</p>
          </div>
          <div className="row g-4">
            {FEATURES.map(f => (
              <div key={f.title} className="col-sm-6 col-lg-3">
                <div className="feature-card">
                  <div className="feature-icon"><i className={`bi bi-${f.icon}`} /></div>
                  <h5 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '.6rem' }}>{f.title}</h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '.86rem', lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', padding: '5rem 0' }}>
        <div className="container text-center">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: '#fff', marginBottom: '1rem' }}>
            Prêt pour l'aventure ?
          </h2>
          <p style={{ color: 'rgba(255,255,255,.72)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            Rejoignez plus de 12 000 voyageurs qui font confiance à Reservia
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <a href="/register" className="btn-accent-rv" style={{ fontSize: '1rem', padding: '.8rem 2.5rem' }}>
              <i className="bi bi-person-plus" />Créer un compte gratuit
            </a>
            <a href="/destinations" className="btn-ghost">Explorer les destinations</a>
          </div>
        </div>
      </section>
    </>
  )
}
