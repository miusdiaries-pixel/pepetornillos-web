'use client'
import { useEffect, useState } from 'react'
import ProductCard from '@/components/ProductCard'

export default function CatalogoPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (category) params.set('category', category)
    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false))
  }, [q, category])

  const categories = Array.from(new Set(products.map((p) => p.category))).filter(Boolean)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold uppercase text-steel-900">Catálogo</h1>
      <p className="mt-1 text-steel-600">Repuestos, tornillería y autopartes disponibles.</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por nombre..."
          className="w-full rounded border border-steel-300 px-4 py-2.5 sm:max-w-xs"
        />
        {categories.length > 0 && (
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded border border-steel-300 px-4 py-2.5">
            <option value="">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <p className="mt-10 text-steel-500">Cargando productos...</p>
      ) : products.length === 0 ? (
        <div className="mt-10 hex-corner border border-dashed border-steel-300 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold uppercase text-steel-700">Sin resultados</p>
          <p className="mt-2 text-sm text-steel-500">Prueba con otra búsqueda o escríbenos por WhatsApp.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
