import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth'
import { parseImages, parseTags } from '@/lib/utils'

function mapDest(d: any) {
  return { ...d, images: parseImages(d.images), tags: parseTags(d.tags) }
}

// GET /api/destinations
export async function GET(req: NextRequest) {
  try {
    const sp        = req.nextUrl.searchParams
    const search    = sp.get('search')    || ''
    const country   = sp.get('country')   || ''
    const continent = sp.get('continent') || ''
    const tag       = sp.get('tag')       || ''
    const minPrice  = parseFloat(sp.get('minPrice') || '0')
    const maxPrice  = parseFloat(sp.get('maxPrice') || '999999')
    const featured  = sp.get('featured')  === '1'
    const page      = parseInt(sp.get('page')  || '1')
    const limit     = parseInt(sp.get('limit') || '9')
    const skip      = (page - 1) * limit

    const where: any = {
      available: true,
      ...(search    && { OR: [{ name: { contains: search } }, { country: { contains: search } }] }),
      ...(country   && { country:   { contains: country } }),
      ...(continent && { continent: { contains: continent } }),
      ...(featured  && { featured:  true }),
      basePrice: { gte: minPrice, lte: maxPrice },
    }

    const [all, total] = await Promise.all([
      prisma.destination.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
      prisma.destination.count({ where }),
    ])

    // filtre tag côté app (SQLite ne supporte pas LIKE sur JSON facilement)
    const filtered = tag
      ? all.filter(d => parseTags(d.tags).includes(tag))
      : all

    return NextResponse.json({
      destinations: filtered.map(mapDest),
      total: tag ? filtered.length : total,
      page, pages: Math.ceil((tag ? filtered.length : total) / limit),
    })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 })
  }
}

// POST /api/destinations (admin)
export async function POST(req: NextRequest) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Accès refusé.' }, { status: 403 })
  try {
    const { name, country, continent, description, fullDesc, basePrice, images, tags, available, featured, rating } = await req.json()
    if (!name || !country || !description || !basePrice)
      return NextResponse.json({ error: 'Champs requis manquants.' }, { status: 400 })
    const dest = await prisma.destination.create({
      data: {
        name, country, continent: continent || 'Europe', description,
        fullDesc: fullDesc || null,
        basePrice: parseFloat(basePrice),
        images: JSON.stringify(images || []),
        tags: JSON.stringify(tags || []),
        available: available ?? true,
        featured: featured ?? false,
        rating: parseFloat(rating || '4.5'),
      },
    })
    return NextResponse.json(mapDest(dest), { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Erreur lors de la création.' }, { status: 500 })
  }
}
