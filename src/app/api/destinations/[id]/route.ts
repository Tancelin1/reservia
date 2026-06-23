import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth'
import { parseImages, parseTags } from '@/lib/utils'

type Params = { params: { id: string } }

function mapDest(d: any) {
  return { ...d, images: parseImages(d.images), tags: parseTags(d.tags) }
}

export async function GET(_: NextRequest, { params }: Params) {
  try {
    const dest = await prisma.destination.findUnique({
      where: { id: parseInt(params.id) },
      include: { _count: { select: { reservations: true } } },
    })
    if (!dest) return NextResponse.json({ error: 'Destination introuvable.' }, { status: 404 })
    return NextResponse.json(mapDest(dest))
  } catch {
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Accès refusé.' }, { status: 403 })
  try {
    const b = await req.json()
    const dest = await prisma.destination.update({
      where: { id: parseInt(params.id) },
      data: {
        ...(b.name        !== undefined && { name: b.name }),
        ...(b.country     !== undefined && { country: b.country }),
        ...(b.continent   !== undefined && { continent: b.continent }),
        ...(b.description !== undefined && { description: b.description }),
        ...(b.fullDesc    !== undefined && { fullDesc: b.fullDesc }),
        ...(b.basePrice   !== undefined && { basePrice: parseFloat(b.basePrice) }),
        ...(b.images      !== undefined && { images: JSON.stringify(b.images) }),
        ...(b.tags        !== undefined && { tags: JSON.stringify(b.tags) }),
        ...(b.available   !== undefined && { available: b.available }),
        ...(b.featured    !== undefined && { featured: b.featured }),
        ...(b.rating      !== undefined && { rating: parseFloat(b.rating) }),
      },
    })
    return NextResponse.json(mapDest(dest))
  } catch {
    return NextResponse.json({ error: 'Erreur mise à jour.' }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, { params }: Params) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Accès refusé.' }, { status: 403 })
  try {
    await prisma.destination.delete({ where: { id: parseInt(params.id) } })
    return NextResponse.json({ message: 'Destination supprimée.' })
  } catch {
    return NextResponse.json({ error: 'Erreur suppression.' }, { status: 500 })
  }
}
