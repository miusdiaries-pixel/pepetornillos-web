'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const statuses = [
  { id: 'pendiente', label: 'Pendiente' },
  { id: 'preparando', label: 'En preparación' },
  { id: 'enviado', label: 'Enviado' },
  { id: 'listo_recogida', label: 'Listo para recoger' },
  { id: 'entregado', label: 'Entregado' },
  { id: 'cancelado', label: 'Cancelado' },
]

export default function OrderManager({ order }) {
  const router = useRouter()
  const [status, setStatus] = useState(order.status)
  const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || '')
  const [carrier, setCarrier] = useState(order.carrier || '')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  async function handleSave() {
    setSaving(true)
    setMsg('')
    const res = await fetch(`/api/orders/${order._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, trackingNumber, carrier }),
    })
    setSaving(false)
    if (res.ok) {
      setMsg('Cambios guardados. Se notificó al cliente por correo si aplica.')
      router.refresh()
    } else {
      setMsg('Ocurrió un error al guardar.')
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <div className="hex-corner border border-steel-200 bg-white p-5">
          <h3 className="font-display font-bold uppercase text-steel-900">Productos</h3>
          <div className="mt-3 divide-y divide-steel-100 text-sm">
            {order.items.map((it, i) => (
              <div key={i} className="flex justify-between py-2">
                <span>{it.qty}× {it.name} <span className="font-mono text-xs text-steel-400">({it.sku})</span></span>
                <span className="font-mono">${(it.price * it.qty).toLocaleString('es-CO')}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between border-t border-steel-200 pt-3 font-display font-bold uppercase">
            <span>Total</span><span className="font-mono">${order.total.toLocaleString('es-CO')}</span>
          </div>
        </div>

        <div className="hex-corner mt-6 border border-steel-200 bg-white p-5">
          <h3 className="font-display font-bold uppercase text-steel-900">Cliente</h3>
          <dl className="mt-3 space-y-1 text-sm">
            <div><dt className="inline font-semibold">Nombre: </dt><dd className="inline">{order.customerName}</dd></div>
            <div><dt className="inline font-semibold">Correo: </dt><dd className="inline">{order.customerEmail}</dd></div>
            <div><dt className="inline font-semibold">Teléfono: </dt><dd className="inline">{order.customerPhone}</dd></div>
            <div><dt className="inline font-semibold">Entrega: </dt><dd className="inline">{order.deliveryMethod === 'recogida' ? 'Recogida en tienda' : 'Envío a domicilio'}</dd></div>
            {order.address?.line1 && (
              <div><dt className="inline font-semibold">Dirección: </dt><dd className="inline">{order.address.line1}, {order.address.city} {order.address.department}</dd></div>
            )}
          </dl>
          <a
            href={`https://wa.me/57${order.customerPhone.replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(`Hola ${order.customerName}, te escribimos de Pepetornillos sobre tu pedido #${order.orderNumber}.`)}`}
            className="mt-3 inline-block text-sm font-semibold text-signal hover:underline"
          >
            Escribir al cliente por WhatsApp →
          </a>
        </div>
      </div>

      <div className="hex-corner h-fit border border-steel-200 bg-white p-5">
        <h3 className="font-display font-bold uppercase text-steel-900">Gestionar envío</h3>
        <label className="mt-3 block text-xs font-bold uppercase text-steel-500">Estado del pedido</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="mt-1 w-full rounded border border-steel-300 px-3 py-2">
          {statuses.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>

        <label className="mt-3 block text-xs font-bold uppercase text-steel-500">Número de guía</label>
        <input value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} className="mt-1 w-full rounded border border-steel-300 px-3 py-2" placeholder="Ej. 1023456789" />

        <label className="mt-3 block text-xs font-bold uppercase text-steel-500">Transportadora</label>
        <input value={carrier} onChange={(e) => setCarrier(e.target.value)} className="mt-1 w-full rounded border border-steel-300 px-3 py-2" placeholder="Ej. Servientrega, Interrapidísimo" />

        <button onClick={handleSave} disabled={saving} className="mt-4 w-full rounded bg-signal py-2.5 font-display font-bold uppercase text-white disabled:opacity-60">
          {saving ? 'Guardando...' : 'Guardar y notificar'}
        </button>
        {msg && <p className="mt-2 text-xs text-steel-600">{msg}</p>}
      </div>
    </div>
  )
}
