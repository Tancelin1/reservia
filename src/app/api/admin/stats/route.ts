import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth'

export async function GET() {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Accès refusé.' }, { status: 403 })

  try {
    const [totalUsers, totalDestinations, totalReservations, revenueData, recentResas] = await Promise.all([
      prisma.user.count(),
      prisma.destination.count({ where: { available: true } }),
      prisma.reservation.count({ where: { status: 'CONFIRMED' } }),
      prisma.reservation.aggregate({ _sum: { totalPrice: true }, where: { status: 'CONFIRMED' } }),
      prisma.reservation.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          destination: { select: { name: true } },
          user:        { select: { name: true, email: true } },
        },
      }),
    ])

    return NextResponse.json({
      totalUsers,
      totalDestinations,
      totalReservations,
      totalRevenue: revenueData._sum.totalPrice || 0,
      recentResas,
    })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 })
  }
}
