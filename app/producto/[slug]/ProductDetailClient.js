'use client'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

export default function ProductDetailClient({ product }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const outOfStock = product.stock <= 0

  function handleAdd() {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/catalogo" className="text-sm font-semibold text-steel-500 hover:text-signal">← Volver al catálogo</Link>
      <div className="mt-4 grid gap-10 md:grid-cols-2">
        <div className="hex-corner flex aspect-square items-center justify-center border border-steel-200 bg-white">
          {product.images?.[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#8B909A" strokeWidth="1.2">
              <polygon points="12,2 20,7 20,17 12,22 4,17 4,7" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-steel-400">SKU {product.sku}</span>
          <h1 className="mt-1 font-display text-3xl font-bold uppercase text-steel-900">{product.name}</h1>
          <p className="mt-1 text-sm text-steel-500">{product.category}</p>
          <p className="mt-4 font-mono text-3xl font-bold text-steel-900">${product.price.toLocaleString('es-CO')}</p>
          <p className={`mt-1 text-sm font-semibold ${outOfStock ? 'text-warn' : 'text-ok'}`}>
            {outOfStock ? 'Agotado' : `${product.stock} unidades disponibles`}
          </p>

          {product.description && <p className="mt-5 text-steel-700">{product.description}</p>}

          {(product.specs?.medida || product.specs?.material || product.specs?.rosca || product.specs?.compatibilidad) && (
            <div className="mt-6 hex-corner border border-steel-200 bg-steel-50 p-4">
              <dl className="grid grid-cols-2 gap-3 text-sm">
                {product.specs?.medida && <div><dt className="font-mono text-[10px] uppercase text-steel-400">Medida</dt><dd className="font-medium">{product.specs.medida}</dd></div>}
                {product.specs?.material && <div><dt className="font-mono text-[10px] uppercase text-steel-400">Material</dt><dd className="font-medium">{product.specs.material}</dd></div>}
                {product.specs?.rosca && <div><dt className="font-mono text-[10px] uppercase text-steel-400">Rosca</dt><dd className="font-medium">{product.specs.rosca}</dd></div>}
                {product.specs?.compatibilidad && <div><dt className="font-mono text-[10px] uppercase text-steel-400">Compatibilidad</dt><dd className="font-medium">{product.specs.compatibilidad}</dd></div>}
              </dl>
            </div>
          )}

          {!outOfStock && (
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded border border-steel-300">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2 text-lg font-bold" aria-label="Restar">−</button>
                <span className="w-10 text-center font-mono">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="px-3 py-2 text-lg font-bold" aria-label="Sumar">+</button>
              </div>
              <button onClick={handleAdd} className="flex-1 rounded bg-signal py-3 font-display font-bold uppercase tracking-wide text-white hover:bg-signal-dark">
                {added ? 'Agregado ✓' : 'Agregar al carrito'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
