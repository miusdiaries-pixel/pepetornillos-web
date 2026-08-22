'use client'
import { useState } from 'react'

const steps = ['pendiente', 'preparando', 'enviado', 'entregado']
const stepsRecogida = ['pendiente', 'preparando', 'listo_recogida', 'entregado']
const labels = {
  pendiente: 'Pedido recibido',
  preparando: 'En preparación',
  enviado: 'Enviado',
  listo_recogida: 'Listo para recoger',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
}

export default function RastreoPage() {
  const [numero, setNumero] = useState('')
  const [email, setEmail] = useState('')
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setOrder(null)
    setLoading(true)
    try {
      const res = await fetch(`/api/track?numero=${encodeURIComponent(numero)}&email=${encodeURIComponent(email)}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOrder(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const flow = order?.deliveryMethod === 'recogida' ? stepsRecogida : steps
  const currentIndex = order ? flow.indexOf(order.status) : -1

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold uppercase text-steel-900">Rastrear pedido</h1>
      <p className="mt-1 text-steel-600">Ingresa tu número de pedido y el correo con el que compraste.</p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input required value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Número de pedido" className="flex-1 rounded border border-steel-300 px-4 py-2.5 font-mono" />
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico" className="flex-1 rounded border border-steel-300 px-4 py-2.5" />
        <button disabled={loading} className="rounded bg-signal px-6 py-2.5 font-display font-bold uppercase text-white hover:bg-signal-dark disabled:opacity-60">
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && <p className="mt-4 rounded bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}

      {order && order.status !== 'cancelado' && (
        <div className="mt-8 hex-corner border border-steel-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-steel-500">#{order.orderNumber}</span>
            <span className="font-mono text-sm font-bold">${order.total.toLocaleString('es-CO')}</span>
          </div>

          <div className="mt-6 flex justify-between">
            {flow.map((s, i) => (
              <div key={s} className="flex flex-1 flex-col items-center text-center">
                <div className={`h-4 w-4 rounded-full ${i <= currentIndex ? 'bg-signal' : 'bg-steel-200'}`} />
                {i < flow.length - 1 && <div className={`mt-2 h-0.5 w-full ${i < currentIndex ? 'bg-signal' : 'bg-steel-200'}`} />}
                <span className="mt-2 text-[11px] font-semibold uppercase text-steel-600">{labels[s]}</span>
              </div>
            ))}
          </div>

          {order.trackingNumber && (
            <div className="mt-6 rounded bg-steel-50 p-4 text-sm">
              <p className="font-mono text-xs uppercase text-steel-400">Guía de envío</p>
              <p className="font-mono text-lg font-bold text-steel-900">{order.trackingNumber}</p>
              {order.carrier && <p className="text-steel-600">Transportadora: {order.carrier}</p>}
            </div>
          )}

          {order.deliveryMethod === 'recogida' && (
            <p className="mt-4 text-sm text-steel-600">Recogida en: Kr 24 #4-26, Bogotá — horario comercial.</p>
          )}
        </div>
      )}

      {order && order.status === 'cancelado' && (
        <div className="mt-8 rounded bg-red-50 p-6 text-center text-red-700">
          Este pedido fue cancelado. Escríbenos por WhatsApp si tienes dudas.
        </div>
      )}
    </div>
  )
}
