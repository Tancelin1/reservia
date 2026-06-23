// STRATÉGIE : SSR (Server-Side Rendering)
// Les disponibilités changent à chaque réservation → données toujours fraîches.
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { parseImages, parseTags } from '@/lib/utils'
import DetailClient from './DetailClient'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

type Props = { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dest = await prisma.destination.findUnique({ where: { id: parseInt(params.id) } })
  if (!dest) return { title: 'Destination introuvable' }
  return {
    title: `${dest.name}, ${dest.country} — Reservia`,
    description: dest.description,
  }
}

export default async function DestinationDetailPage({ params }: Props) {
  const dest = await prisma.destination.findUnique({
    where: { id: parseInt(params.id) },
    include: { _count: { select: { reservations: true } } },
  })

  if (!dest) notFound()

  // Parse explicitement images ET tags (SQLite les stocke en JSON string)
  const destData = {
    ...dest,
    images: parseImages(dest.images),
    tags:   parseTags(dest.tags),
  }

  return <DetailClient destination={destData} />
}
