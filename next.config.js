/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js 14.2+ : serverExternalPackages (hors de experimental)
  serverExternalPackages: ['bcryptjs'],

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options',        value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy',        value: 'origin-when-cross-origin' },
      ],
    }]
  },
}
module.exports = nextConfig
