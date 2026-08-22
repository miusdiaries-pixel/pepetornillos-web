'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'

const paymentMethods = [
  { id: 'PSE', label: 'PSE (débito bancario)' },
  { id: 'NEQUI', label: 'Nequi' },
  { id: 'CARD', label: 'Tarjeta crédito/débito' },
  { id: 'EFECTY', label: 'Efecty (pago en efectivo)' },
]

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const router = useRouter()
  const [deliveryMethod, setDeliveryMethod] = useState('envio')
  const [paymentMethod, setPaymentMethod] = useState('PSE')
  const [form, setForm] = useState({ customerName: '', customerEmail: '', customerPhone: '', customerDoc: '', line1: '', city: '', department: '', notes: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const shippingCost = deliveryMethod === 'envio' ? (subtotal >= 150000 ? 0 : 12000) : 0
  const total = subtotal + shippingCost

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = {
        items: items.map((i) => ({ productId: i.productId, name: i.name, qty: i.qty })),
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        customerDoc: form.customerDoc,
        deliveryMethod,
        paymentMethod,
        address: deliveryMethod === 'envio' ? { line1: form.line1, city: form.city, department: form.department, notes: form.notes } : undefined,
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const order = await res.json()
      if (!res.ok) throw new Error(order.error || 'No se pudo crear el pedido')

      // Intentar iniciar el pago con Wompi
      const sigRes = await fetch('/api/wompi/signature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: order._id }),
      })
      const sig = await sigRes.json()

      clearCart()

      if (!sigRes.ok) {
        // Pagos aún no configurados: el pedido quedó guardado, redirige a confirmación
        router.push(`/pedido/confirmacion/${order.orderNumber}?pago=pendiente`)
        return
      }

      const redirectUrl = `${window.location.origin}/pedido/confirmacion/${order.orderNumber}`
      const params = new URLSearchParams({
        'public-key': sig.publicKey,
        currency: sig.currency,
        'amount-in-cents': sig.amountInCents,
        reference: sig.reference,
        'signature:integrity': sig.signature,
        'redirect-url': redirectUrl,
        'customer-data:email': form.customerEmail,
        'customer-data:full-name': form.customerName,
        'customer-data:phone-number': form.customerPhone,
      })
      window.location.href = `https://checkout.wompi.co/p/?${params.toString()}`
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold uppercase text-steel-900">No hay nada en tu carrito</h1>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold uppercase text-steel-900">Finalizar pedido</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <fieldset>
            <legend className="font-display text-sm font-bold uppercase tracking-wide text-steel-900">Tus datos</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input required placeholder="Nombre completo" value={form.customerName} onChange={set('customerName')} className="rounded border border-steel-300 px-4 py-2.5 sm:col-span-2" />
              <input required type="email" placeholder="Correo electrónico" value={form.customerEmail} onChange={set('customerEmail')} className="rounded border border-steel-300 px-4 py-2.5" />
              <input required placeholder="Teléfono / WhatsApp" value={form.customerPhone} onChange={set('customerPhone')} className="rounded border border-steel-300 px-4 py-2.5" />
              <input placeholder="Cédula o NIT (opcional)" value={form.customerDoc} onChange={set('customerDoc')} className="rounded border border-steel-300 px-4 py-2.5 sm:col-span-2" />
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-sm font-bold uppercase tracking-wide text-steel-900">Entrega</legend>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setDeliveryMethod('envio')} className={`rounded border px-4 py-3 text-sm font-semibold ${deliveryMethod === 'envio' ? 'border-signal bg-signal/10 text-signal' : 'border-steel-300 text-steel-600'}`}>
                Envío a domicilio
              </button>
              <button type="button" onClick={() => setDeliveryMethod('recogida')} className={`rounded border px-4 py-3 text-sm font-semibold ${deliveryMethod === 'recogida' ? 'border-signal bg-signal/10 text-signal' : 'border-steel-300 text-steel-600'}`}>
                Recoger en tienda
              </button>
            </div>
            {deliveryMethod === 'envio' && (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <input required placeholder="Dirección" value={form.line1} onChange={set('line1')} className="rounded border border-steel-300 px-4 py-2.5 sm:col-span-2" />
                <input required placeholder="Ciudad" value={form.city} onChange={set('city')} className="rounded border border-steel-300 px-4 py-2.5" />
                <input placeholder="Departamento" value={form.department} onChange={set('department')} className="rounded border border-steel-300 px-4 py-2.5" />
                <input placeholder="Notas de entrega (opcional)" value={form.notes} onChange={set('notes')} className="rounded border border-steel-300 px-4 py-2.5 sm:col-span-2" />
              </div>
            )}
            {deliveryMethod === 'recogida' && (
              <p className="mt-3 text-sm text-steel-600">Podrás recoger tu pedido en Kr 24 #4-26, Bogotá, en horario comercial una vez esté listo.</p>
            )}
          </fieldset>

          <fieldset>
            <legend className="font-display text-sm font-bold uppercase tracking-wide text-steel-900">Método de pago</legend>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {paymentMethods.map((m) => (
                <button key={m.id} type="button" onClick={() => setPaymentMethod(m.id)} className={`rounded border px-4 py-3 text-left text-sm font-semibold ${paymentMethod === m.id ? 'border-signal bg-signal/10 text-signal' : 'border-steel-300 text-steel-600'}`}>
                  {m.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-steel-500">Serás redirigido a la pasarela segura de Wompi para completar el pago.</p>
          </fieldset>

          {error && <p className="rounded bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
        </div>

        <div className="hex-corner h-fit border border-steel-200 bg-white p-5">
          <h2 className="font-display font-bold uppercase text-steel-900">Resumen</h2>
          <div className="mt-3 space-y-1 text-sm">
            {items.map((i) => (
              <div key={i.productId} className="flex justify-between text-steel-600">
                <span>{i.qty}× {i.name}</span>
                <span className="font-mono">${(i.price * i.qty).toLocaleString('es-CO')}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-1 border-t border-steel-200 pt-3 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span className="font-mono">${subtotal.toLocaleString('es-CO')}</span></div>
            <div className="flex justify-between"><span>Envío</span><span className="font-mono">{shippingCost === 0 ? 'Gratis' : `$${shippingCost.toLocaleString('es-CO')}`}</span></div>
          </div>
          <div className="mt-3 flex justify-between border-t border-steel-200 pt-3 font-display text-lg font-bold uppercase">
            <span>Total</span><span className="font-mono">${total.toLocaleString('es-CO')}</span>
          </div>
          <button disabled={loading} type="submit" className="mt-5 w-full rounded bg-signal py-3 font-display font-bold uppercase tracking-wide text-white hover:bg-signal-dark disabled:opacity-60">
            {loading ? 'Procesando...' : 'Pagar ahora'}
          </button>
        </div>
      </form>
    </div>
  )
}
