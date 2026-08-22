import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import ProductCard from '@/components/ProductCard'
import StoreSpecSheet from '@/components/StoreSpecSheet'
import MapEmbed from '@/components/MapEmbed'

export const dynamic = 'force-dynamic'

async function getFeatured() {
  try {
    await connectDB()
    const products = await Product.find({ active: true }).sort({ createdAt: -1 }).limit(8).lean()
    return JSON.parse(JSON.stringify(products))
  } catch (e) {
    return []
  }
}

export default async function HomePage() {
  const featured = await getFeatured()

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-steel-900 text-white">
        <div className="bolt-divider absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">Original · Certificado · Bogotá</span>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
              Cada tuerca<br />en su lugar.
            </h1>
            <p className="mt-5 max-w-md text-steel-300">
              Tornillería y autopartes originales para tu vehículo. Encuentra la pieza exacta,
              págala como quieras y recíbela donde estés — o pásala a recoger.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalogo" className="rounded bg-signal px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-white hover:bg-signal-dark">
                Ver catálogo
              </Link>
              <a href="https://wa.me/573102798151" className="rounded border border-steel-600 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-steel-100 hover:border-signal hover:text-signal">
                Hablar por WhatsApp
              </a>
            </div>
          </div>
          <div className="hidden justify-self-end md:block">
            <svg width="260" height="260" viewBox="0 0 200 200" fill="none">
              <polygon points="100,10 175,52.5 175,147.5 100,190 25,147.5 25,52.5" stroke="#3A3F47" strokeWidth="2" />
              <polygon points="100,40 148,67.5 148,132.5 100,160 52,132.5 52,67.5" stroke="#E8590C" strokeWidth="2.5" />
              <circle cx="100" cy="100" r="24" stroke="#8B909A" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </section>

      {/* CATALOGO */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-signal">01 — Inventario</span>
            <h2 className="font-display text-2xl font-bold uppercase text-steel-900 sm:text-3xl">Productos destacados</h2>
          </div>
          <Link href="/catalogo" className="hidden text-sm font-bold uppercase tracking-wide text-signal hover:underline sm:block">
            Ver todo →
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="hex-corner border border-dashed border-steel-300 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold uppercase text-steel-700">Catálogo en construcción</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-steel-500">
              Aún no hay productos publicados. Escríbenos por WhatsApp y te ayudamos con lo que necesites mientras
              terminamos de cargar el inventario.
            </p>
            <a href="https://wa.me/573102798151" className="mt-5 inline-block rounded bg-signal px-5 py-2.5 text-sm font-bold uppercase text-white">
              Preguntar disponibilidad
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* FICHA TECNICA / INFO */}
      <section className="bg-steel-50 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-start">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-signal">02 — El almacén</span>
            <h2 className="mb-6 font-display text-2xl font-bold uppercase text-steel-900 sm:text-3xl">Sobre Pepetornillos</h2>
            <StoreSpecSheet />
          </div>
          <div id="ubicacion">
            <span className="font-mono text-xs uppercase tracking-widest text-signal">03 — Cómo llegar</span>
            <h2 className="mb-6 font-display text-2xl font-bold uppercase text-steel-900 sm:text-3xl">Ubicación</h2>
            <MapEmbed />
            <p className="mt-3 text-sm text-steel-600">Kr 24 #4-26, Bogotá — recogida en tienda disponible en horario comercial.</p>
          </div>
        </div>
      </section>

      {/* PAGOS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <span className="font-mono text-xs uppercase tracking-widest text-signal">04 — Pagos</span>
        <h2 className="mb-6 font-display text-2xl font-bold uppercase text-steel-900 sm:text-3xl">Paga como prefieras</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {['Nequi', 'PSE', 'Efecty', 'Tarjeta'].map((m) => (
            <div key={m} className="hex-corner flex items-center justify-center border border-steel-200 bg-white py-6 font-display font-bold uppercase text-steel-700">
              {m}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
