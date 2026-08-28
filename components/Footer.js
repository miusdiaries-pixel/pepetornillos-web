import Link from 'next/link'

const PHONE = '573102798151'

export default function Footer() {
  return (
    <footer className="border-t border-steel-800 bg-steel-900 text-steel-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">Pepe Autornillos</h3>
          <p className="mt-2 text-sm text-gold">Repuestos y Autopartes — de todo, para todo carro</p>
          <p className="mt-4 text-sm">Kr 24 #4-26<br />Bogotá, Colombia</p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-steel-400">Horario</h4>
          <ul className="mt-3 space-y-1 text-sm font-mono">
            <li>Lun – Vie: 8:00 – 18:00</li>
            <li>Sábado: 8:00 – 14:00</li>
            <li>Domingo: Cerrado</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-steel-400">Contacto</h4>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link href="/galeria" className="hover:text-gold">Ver galería</Link></li>
            <li><a href={`https://wa.me/${PHONE}`} className="hover:text-gold">WhatsApp: +57 310 279 8151</a></li>
          </ul>
        </div>
      </div>
      <div className="bolt-divider h-2 opacity-30" />
      <p className="px-4 py-4 text-center text-xs text-steel-600">© {new Date().getFullYear()} Pepe Autornillos. Todos los derechos reservados.</p>
    </footer>
  )
}
