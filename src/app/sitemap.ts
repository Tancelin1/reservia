import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

// Sitemap généré dynamiquement — Next.js le sert sur /sitemap.xml
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'

  // Routes statiques
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl,                          lastModified: new Date(), changeFrequency: 'daily',   priority: 1 },
    { url: `${baseUrl}/destinations`,        lastModified: new Date(), changeFrequency: 'hourly',  priority: 0.9 },
    { url: `${baseUrl}/login`,               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/register`,            lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
  ]

  // Routes dynamiques — une entrée par destination
  let destRoutes: MetadataRoute.Sitemap = []
  try {
    const destinations = await prisma.destination.findMany({
      where:  { available: true },
      select: { id: true, updatedAt: true },
    })
    destRoutes = destinations.map(d => ({
      url:             `${baseUrl}/destinations/${d.id}`,
      lastModified:    d.updatedAt,
      changeFrequency: 'weekly' as const,
      priority:        0.8,
    }))
  } catch {
    // En cas d'erreur BDD, on retourne juste les routes statiques
  }

  return [...staticRoutes, ...destRoutes]
}
