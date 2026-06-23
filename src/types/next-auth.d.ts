import { DefaultSession, DefaultJWT } from 'next-auth'

// Extension des types NextAuth pour ajouter `id` et `role`
declare module 'next-auth' {
  interface Session {
    user: {
      id:   string
      role: string
    } & DefaultSession['user']
  }

  interface User {
    id:   string
    role: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id:   string
    role: string
  }
}
