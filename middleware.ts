// middleware.ts — Protection des routes côté Edge (Next.js)
// Exécuté AVANT le rendu de chaque page → sécurité maximale
import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token    = req.nextauth.token as any
    const pathname = req.nextUrl.pathname

    // Routes admin : rôle ADMIN requis
    if (pathname.startsWith('/admin') && token?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      // authorized : renvoie true si le token existe (utilisateur connecté)
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname

        // Routes publiques → toujours autorisées
        if (
          pathname === '/' ||
          pathname.startsWith('/destinations') ||
          pathname === '/login' ||
          pathname === '/register' ||
          pathname.startsWith('/api/auth') ||
          pathname.startsWith('/api/destinations') ||
          pathname.startsWith('/_next') ||
          pathname.startsWith('/favicon')
        ) {
          return true
        }

        // Toutes les autres routes → token requis
        return !!token
      },
    },
  }
)

export const config = {
  // Appliquer le middleware sur toutes les routes sauf les assets statiques
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
