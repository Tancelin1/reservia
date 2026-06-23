// ═══════════════════════════════════════════════════════════════
// STRATÉGIE : ISR (Incremental Static Regeneration)
// revalidate = 60 → page regénérée toutes les 60 secondes
// Les filtres/recherche sont gérés côté client via URL searchParams
// ═══════════════════════════════════════════════════════════════
import { Suspense } from 'react'
import DestinationsClient from './DestinationsClient'

export const revalidate = 60   // ISR : 60 secondes

export default function DestinationsPage({
  searchParams,
}: {
  searchParams: { search?: string; country?: string; minPrice?: string; maxPrice?: string; page?: string }
}) {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1><i className="bi bi-compass me-3" />Nos destinations</h1>
          <p>Découvrez nos offres de voyages et partez à l'aventure</p>
        </div>
      </div>
      <Suspense fallback={<div className="loader"><div className="spinner" /></div>}>
        <DestinationsClient initialParams={searchParams} />
      </Suspense>
    </>
  )
}
