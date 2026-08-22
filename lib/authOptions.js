import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'

export const authOptions = {
  session: { strategy: 'jwt' },
  pages: { signIn: '/admin/login' },
  providers: [
    CredentialsProvider({
      name: 'Panel Admin',
      credentials: {
        username: { label: 'Usuario', type: 'text' },
        password: { label: 'Contraseña', type: 'password' },
      },
      async authorize(credentials) {
        const adminUser = process.env.ADMIN_USERNAME
        const adminHash = process.env.ADMIN_PASSWORD_HASH

        if (!adminUser || !adminHash) return null
        if (credentials?.username !== adminUser) return null

        const valid = await bcrypt.compare(credentials?.password || '', adminHash)
        if (!valid) return null

        return { id: '1', name: 'Administrador', email: 'admin@pepetornillos.local' }
      },
    }),
  ],
  callbacks: {
    async jwt({ token }) {
      return token
    },
    async session({ session }) {
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
