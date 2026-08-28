'use client'
import Link from 'next/link'
import { useState } from 'react'

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/galeria', label: 'Galería' },
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#ubicacion', label: 'Ubicación' },
]

const PHONE = '573102798151'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-steel-800 bg-steel-900 text-steel-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display leading-tight">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <polygon points="12,2 20,7 20,17 12,22 4,17 4,7" stroke="#C9A227" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="3.4" stroke="#C9A227" strokeWidth="1.6" />
          </svg>
          <span className="flex flex-col">
            <span className="text-lg font-bold uppercase tracking-wide">Pepe Autornillos</span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.25em] text-gold sm:block">Repuestos y Autopartes</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold uppercase tracking-wide md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-steel-200 transition-colors hover:text-gold">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hola, quiero cotizar un repuesto.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded bg-[#25D366] px-4 py-2 text-sm font-bold uppercase text-white hover:brightness-105 sm:flex"
          >
            Cotizar
          </a>
          <button className="md:hidden" aria-label="Abrir menú" onClick={() => setOpen((v) => !v)}>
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
