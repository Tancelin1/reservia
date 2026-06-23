import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { parseImages } from '@/lib/utils'

// Destinations les plus réservées — utilisée par la homepage
// Next.js met cette réponse en cache (revalidate géré par la page appelante)
export async function GET() {
  try {
    const dests = await prisma.destination.findMany({
      where:   { available: true },
      take:    6,
      orderBy: { reservations: { _count: 'desc' } },
    })
    return NextResponse.json(dests.map(d => ({ ...d, images: parseImages(d.images) })))
  } catch {
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 })
  }
}
