import type { Metadata } from 'next'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/globals.css'
import { Providers } from './providers'
import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'

export const metadata: Metadata = {
  title: 'Reservia — Réservez vos voyages',
  description: 'Plateforme de réservation de voyages. Explorez des centaines de destinations et réservez en quelques minutes.',
  keywords: ['voyage', 'réservation', 'destinations', 'tourisme'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
      </head>
      <body>
        <Providers>
          <Navbar />
          <main style={{ minHeight: 'calc(100vh - 70px - 200px)' }}>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
