import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { parseImages, parseTags } from '@/lib/utils'

function mapResa(r: any) {
  return {
    ...r,
    destination: r.destination ? {
      ...r.destination,
      images: parseImages(r.destination.images),
      tags:   parseTags(r.destination.tags),
    } : null,
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Connexion requise.' }, { status: 401 })

  try {
    const { destinationId, startDate, endDate, persons, notes } = await req.json()
    if (!destinationId || !startDate || !endDate || !persons)
      return NextResponse.json({ error: 'Tous les champs sont requis.' }, { status: 400 })

    const dest = await prisma.destination.findUnique({ where: { id: parseInt(destinationId) } })
    if (!dest) return NextResponse.json({ error: 'Destination introuvable.' }, { status: 404 })

    const days = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000)
    if (days <= 0) return NextResponse.json({ error: 'Dates invalides.' }, { status: 400 })

    const totalPrice = dest.basePrice * parseInt(persons) * days
    const userId     = parseInt((session.user as any).id)

    const resa = await prisma.reservation.create({
      data: {
        userId, destinationId: parseInt(destinationId),
        startDate: new Date(startDate), endDate: new Date(endDate),
        persons: parseInt(persons), totalPrice,
        notes: notes || null,
        paymentStatus: 'PENDING',
      },
      include: { destination: true, user: { select: { id: true, name: true, email: true } } },
    })
    return NextResponse.json(mapResa(resa), { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Erreur lors de la réservation.' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Connexion requise.' }, { status: 401 })

  const isAdmin = (session.user as any).role === 'ADMIN'
  const all     = req.nextUrl.searchParams.get('all') === '1'
  const userId  = parseInt((session.user as any).id)
  const where   = (isAdmin && all) ? {} : { userId }

  try {
    const resas = await prisma.reservation.findMany({
      where,
      include: {
        destination: true,
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(resas.map(mapResa))
  } catch {
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 })
  }
}
