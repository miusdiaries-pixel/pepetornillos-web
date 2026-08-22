const fields = [
  { k: 'NEGOCIO', v: 'Pepetornillos — Tornillería Automotriz Original' },
  { k: 'UBICACIÓN', v: 'Kr 24 #4-26, Bogotá' },
  { k: 'HORARIO', v: 'Lun–Vie 8:00–18:00 · Sáb 8:00–14:00' },
  { k: 'CONTACTO', v: '+57 310 279 8151 (WhatsApp)' },
  { k: 'ENTREGA', v: 'Envío nacional y recogida en tienda' },
  { k: 'PAGOS', v: 'Nequi · PSE · Efecty · Tarjeta' },
]

export default function StoreSpecSheet() {
  return (
    <div className="hex-corner border border-steel-700 bg-steel-900 p-6 text-steel-100 sm:p-8">
      <div className="mb-4 flex items-center justify-between border-b border-steel-700 pb-3">
        <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-signal">Ficha técnica</span>
        <span className="font-mono text-xs text-steel-400">REF. PPT-001</span>
      </div>
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.k}>
            <dt className="font-mono text-[11px] uppercase tracking-widest text-steel-400">{f.k}</dt>
            <dd className="mt-1 text-sm font-medium text-white">{f.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
