import Image from 'next/image'
import Link from 'next/link'
import { FALLBACK_IMG } from '@/lib/utils'

type Props = {
  destination: {
    id: number; name: string; country: string; continent?: string
    description: string; basePrice: number; images: string[] | string
    tags?: string[] | string; rating?: number; featured?: boolean
  }
}

// Parse proprement : images et tags peuvent arriver en string JSON depuis SQLite
function safeArray(val: string[] | string | undefined | null): string[] {
  if (!val) return []
  if (Array.isArray(val)) return val
  try { const p = JSON.parse(val); return Array.isArray(p) ? p : [] }
  catch { return [] }
}

export default function DestinationCard({ destination: d }: Props) {
  const images = safeArray(d.images)
  const tags   = safeArray(d.tags)
  const img    = images[0] || FALLBACK_IMG

  return (
    <div className="dest-card">
      <div className="dest-card-img-wrap">
        {d.featured && (
          <div style={{ position:'absolute', top:'.75rem', left:'.75rem', zIndex:10,
            background:'var(--accent)', color:'#fff', borderRadius:20, padding:'.2rem .7rem',
            fontSize:'.72rem', fontWeight:700 }}>
            <i className="bi bi-star-fill me-1" />Populaire
          </div>
        )}
        <Image
          src={img}
          alt={`${d.name}, ${d.country}`}
          fill
          sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 33vw"
          style={{ objectFit:'cover', transition:'transform .4s ease' }}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDiIVFhEYIx8kHyMeJikmKzAxJik3Ky0yN0Y3ODs8QEFCNkM6RjpFQT//wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAT8AKP/Z"
          onError={undefined}
        />
      </div>

      <div className="dest-card-body">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <div className="dest-card-country"><i className="bi bi-geo-alt me-1" />{d.country}</div>
          {d.rating != null && (
            <div style={{ fontSize:'.78rem', fontWeight:700, color:'var(--accent)' }}>
              <i className="bi bi-star-fill me-1" />{Number(d.rating).toFixed(1)}
            </div>
          )}
        </div>

        <div className="dest-card-name">{d.name}</div>
        <p className="dest-card-desc mt-1 mb-2">{d.description}</p>

        {tags.length > 0 && (
          <div className="d-flex flex-wrap gap-1 mb-2">
            {tags.slice(0, 2).map(t => (
              <span key={t} style={{ background:'rgba(26,60,94,.07)', color:'var(--primary)',
                borderRadius:20, padding:'.15rem .6rem', fontSize:'.71rem', fontWeight:600 }}>
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="d-flex justify-content-between align-items-center mt-2">
          <div className="dest-price">
            <span>Dès </span><strong>{d.basePrice}€</strong>
            <span style={{ fontSize:'.75rem', color:'var(--text-muted)' }}>/pers/nuit</span>
          </div>
          <Link href={`/destinations/${d.id}`} className="btn-primary-rv"
            style={{ fontSize:'.8rem', padding:'.42rem 1rem' }}>
            Voir plus <i className="bi bi-arrow-right" />
          </Link>
        </div>
      </div>
    </div>
  )
}
