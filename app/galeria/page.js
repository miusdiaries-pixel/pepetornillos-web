'use client'
import { useEffect, useState } from 'react'
import GalleryCard from '@/components/GalleryCard'
import Lightbox from '@/components/Lightbox'

const PHONE = '573102798151'

export default function GaleriaPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false))
  }, [])

  const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean)))
  const filtered = category ? products.filter((p) => p.category === category) : products

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold uppercase text-steel-900">Galería</h1>
      <p className="mt-1 text-steel-600">Toca cualquier foto para verla ampliada y cotizarla por WhatsApp.</p>

      {categories.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setCategory('')}
            className={`rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wide ${!category ? 'border-signal bg-signal text-white' : 'border-steel-200 text-steel-600'}`}
          >
            Todas
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wide ${category === c ? 'border-signal bg-signal text-white' : 'border-steel-200 text-steel-600'}`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p className="mt-10 text-steel-500">Cargando galería...</p>
      ) : filtered.length === 0 ? (
        <div className="mt-10 hex-corner border border-dashed border-steel-300 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold uppercase text-steel-700">
            {products.length === 0 ? 'Galería en construcción' : 'Sin resultados en esta categoría'}
          </p>
          <p className="mt-2 text-sm text-steel-500">Escríbenos por WhatsApp y te contamos qué tenemos disponible.</p>
          <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded bg-signal px-5 py-2.5 text-sm font-bold uppercase text-white">
            Escribir por WhatsApp
          </a>
        </div>
      ) : (
        <div className="mt-8 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {filtered.map((p) => (
            <GalleryCard key={p._id} product={p} onSelect={setSelected} />
          ))}
        </div>
      )}

      <Lightbox product={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
