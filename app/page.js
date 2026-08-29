import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import Settings from '@/models/Settings'
import GalleryCard from '@/components/GalleryCard'
import AboutBlock from '@/components/AboutBlock'
import MapEmbed from '@/components/MapEmbed'

export const dynamic = 'force-dynamic'

const PHONE = '573102798151'

const categories = [
  'Frenos', 'Correas', 'Suspensión', 'Motor', 'Cajas y transmisión', 'Eléctrico',
  'Carrocería', 'Tornillería', 'Diésel y gasolina', 'Accesorios', 'Lujos', 'Y mucho más',
]

async function getData() {
  try {
    await connectDB()
    const [gallery, settings] = await Promise.all([
      Product.find({ active: true }).sort({ featured: -1, createdAt: -1 }).limit(12).lean(),
      Settings.findOne({ key: 'site' }).lean(),
    ])
    return { gallery: JSON.parse(JSON.stringify(gallery)), settings: settings ? JSON.parse(JSON.stringify(settings)) : null }
  } catch (e) {
    return { gallery: [], settings: null }
  }
}

export default async function HomePage() {
  const { gallery, settings } = await getData()
  const heroImages = gallery.filter((g) => g.images?.[0]).slice(0, 4)

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-steel-900 text-white">
        <div className="bolt-divider absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">Bogotá · Todo tipo de vehículos</span>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
              De todo para<br />tu carro.
            </h1>
            <p className="mt-5 max-w-md text-steel-300">
              Repuestos, autopartes para diésel y gasolina, motores, cajas y transmisión,
              correas, tornillería, accesorios y lujos — original y de todas las referencias.{' '}
              <strong className="text-white">¿No lo ves en la galería? Pregúntanos, seguro lo conseguimos.</strong>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hola, quiero cotizar un repuesto.')}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded bg-signal px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-white hover:bg-signal-dark"
              >
                Cotizar por WhatsApp
              </a>
              <Link href="/galeria" className="rounded border border-steel-600 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-steel-100 hover:border-gold hover:text-gold">
                Ver galería
              </Link>
            </div>
          </div>

          <div>
            {settings?.heroImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={settings.heroImage} alt="Aviso del almacén Pepe Autornillos" className="hex-corner w-full object-cover shadow-2xl" />
            ) : heroImages.length > 0 ? (
              <div className="grid grid-cols-2 gap-3">
                {heroImages.map((img, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={img._id}
                    src={img.images[0]}
                    alt={img.name}
                    className={`hex-corner h-40 w-full object-cover ${i % 3 === 0 ? 'translate-y-4' : ''}`}
                  />
                ))}
              </div>
            ) : (
              <svg width="260" height="260" viewBox="0 0 200 200" fill="none" className="mx-auto">
                <polygon points="100,10 175,52.5 175,147.5 100,190 25,147.5 25,52.5" stroke="#3868B8" strokeWidth="2" />
                <polygon points="100,40 148,67.5 148,132.5 100,160 52,132.5 52,67.5" stroke="#C9A227" strokeWidth="2.5" />
                <circle cx="100" cy="100" r="24" stroke="#7C9CD6" strokeWidth="2" />
              </svg>
            )}
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="border-b border-steel-100 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 px-4">
          {categories.map((c) => (
            <span key={c} className="rounded-full border border-steel-200 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-steel-600">
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* GALERIA */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-signal">Lo que tenemos disponible</span>
            <h2 className="font-display text-2xl font-bold uppercase text-steel-900 sm:text-3xl">Galería</h2>
          </div>
          <Link href="/galeria" className="hidden text-sm font-bold uppercase tracking-wide text-signal hover:underline sm:block">
            Ver todo →
          </Link>
        </div>

        {gallery.length === 0 ? (
          <div className="hex-corner border border-dashed border-steel-300 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold uppercase text-steel-700">Galería en construcción</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-steel-500">
              Estamos subiendo fotos del almacén. Mientras tanto, escríbenos por WhatsApp y te contamos qué tenemos disponible.
            </p>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded bg-signal px-5 py-2.5 text-sm font-bold uppercase text-white">
              Escribir por WhatsApp
            </a>
          </div>
        ) : (
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
            {gallery.map((p) => (
              <GalleryCard key={p._id} product={p} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Link href="/galeria" className="text-sm font-bold uppercase tracking-wide text-signal hover:underline">Ver galería completa →</Link>
        </div>
      </section>

      {/* NOSOTROS */}
      <section className="bg-steel-50 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <AboutBlock photo={settings?.ownerPhoto} name={settings?.ownerName} />
        </div>
      </section>

      {/* UBICACION */}
      <section id="ubicacion" className="mx-auto max-w-6xl px-4 py-16">
        <span className="font-mono text-xs uppercase tracking-widest text-signal">Cómo llegar</span>
        <h2 className="mb-6 font-display text-2xl font-bold uppercase text-steel-900 sm:text-3xl">Ubicación</h2>
        <MapEmbed />
        <p className="mt-3 text-sm text-steel-600">Kr 24 #4-26, Bogotá — Lun a Sáb 8:00–18:00, Dom 8:00–14:00.</p>
      </section>

      {/* CTA FINAL */}
      <section className="bg-signal py-14 text-center text-white">
        <h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">¿Buscas un repuesto específico?</h2>
        <p className="mt-2 text-white/90">Cuéntanos qué necesitas — si no lo tenemos a la mano, lo conseguimos.</p>
        <a
          href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hola, quiero cotizar un repuesto.')}`}
          target="_blank" rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded bg-white px-7 py-3.5 font-display font-bold uppercase tracking-wide text-signal hover:bg-steel-50"
        >
          Escribir por WhatsApp
        </a>
      </section>
    </div>
  )
}
