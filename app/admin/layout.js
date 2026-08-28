'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const links = [
  { href: '/admin', label: 'Resumen' },
  { href: '/admin/productos', label: 'Galería' },
  { href: '/admin/configuracion', label: 'Configuración' },
]

export default function AdminLayout({ children }) {
  const pathname = usePathname()
  if (pathname === '/admin/login') return children

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-steel-200 pb-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-signal">Panel administrativo</span>
          <h1 className="font-display text-2xl font-bold uppercase text-steel-900">Pepe Autornillos</h1>
        </div>
        <nav className="flex gap-4 text-sm font-semibold uppercase tracking-wide">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? 'text-signal' : 'text-steel-500 hover:text-signal'}>
              {l.label}
            </Link>
          ))}
          <button onClick={() => signOut({ callbackUrl: '/' })} className="text-steel-500 hover:text-signal">
            Salir
          </button>
        </nav>
      </div>
      {children}
    </div>
  )
}
