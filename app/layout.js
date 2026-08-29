import { Oswald, Inter, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const oswald = Oswald({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-oswald' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono' })

export const metadata = {
  title: 'Pepe Autornillos — Repuestos y Autopartes en Bogotá',
  description: 'Repuestos, autopartes para diésel y gasolina, motores, cajas y transmisión, correas, tornillería, accesorios y lujos. Si no lo tenemos, lo conseguimos. Cotiza directo por WhatsApp.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${oswald.variable} ${inter.variable} ${plexMono.variable} font-body`}>
        <Providers>
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  )
}
