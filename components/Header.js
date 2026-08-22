'use client'
import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/rastreo', label: 'Rastrear pedido' },
  { href: '/#ubicacion', label: 'Ubicación' },
]

export default function Header() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-steel-800 bg-steel-900 text-steel-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <polygon points="12,2 20,7 20,17 12,22 4,17 4,7" stroke="#C9A227" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="3.4" stroke="#C9A227" strokeWidth="1.6" />
          </svg>
          <span>Pepetornillos</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold uppercase tracking-wide md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-steel-200 transition-colors hover:text-signal">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/carrito" className="relative flex items-center gap-2 rounded border border-steel-700 px-3 py-2 text-sm font-semibold hover:border-signal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" />
              <path d="M2 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6" />
            </svg>
            <span className="hidden sm:inline">Carrito</span>
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-signal text-xs font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            className="md:hidden"
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-steel-800 px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-sm font-semibold uppercase tracking-wide text-steel-200">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
