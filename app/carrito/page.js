'use client'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

export default function CarritoPage() {
  const { items, updateQty, removeItem, subtotal, loaded } = useCart()

  if (loaded && items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold uppercase text-steel-900">Tu carrito está vacío</h1>
        <p className="mt-2 text-steel-600">Explora el catálogo y agrega los productos que necesitas.</p>
        <Link href="/catalogo" className="mt-6 inline-block rounded bg-signal px-6 py-3 font-display font-bold uppercase text-white">
          Ir al catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold uppercase text-steel-900">Tu carrito</h1>

      <div className="mt-6 divide-y divide-steel-200 border-y border-steel-200">
        {items.map((it) => (
          <div key={it.productId} className="flex items-center gap-4 py-4">
            <div className="flex-1">
              <p className="font-display font-bold uppercase text-steel-900">{it.name}</p>
              <p className="font-mono text-xs text-steel-400">{it.sku}</p>
            </div>
            <div className="flex items-center rounded border border-steel-300">
              <button onClick={() => updateQty(it.productId, it.qty - 1)} className="px-3 py-1.5 text-lg font-bold" aria-label="Restar">−</button>
              <span className="w-8 text-center font-mono text-sm">{it.qty}</span>
              <button onClick={() => updateQty(it.productId, Math.min(it.maxStock || 99, it.qty + 1))} className="px-3 py-1.5 text-lg font-bold" aria-label="Sumar">+</button>
            </div>
            <span className="w-28 text-right font-mono font-bold">${(it.price * it.qty).toLocaleString('es-CO')}</span>
            <button onClick={() => removeItem(it.productId)} aria-label="Eliminar" className="text-steel-400 hover:text-signal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="font-display text-lg font-bold uppercase text-steel-900">Subtotal</span>
        <span className="font-mono text-2xl font-bold text-steel-900">${subtotal.toLocaleString('es-CO')}</span>
      </div>
      <p className="mt-1 text-right text-xs text-steel-500">Envío gratis desde $150.000. El total final se calcula en el checkout.</p>

      <Link href="/checkout" className="mt-6 block rounded bg-signal py-3.5 text-center font-display font-bold uppercase tracking-wide text-white hover:bg-signal-dark">
        Continuar al pago
      </Link>
    </div>
  )
}
