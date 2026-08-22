import { Resend } from 'resend'

function getResend() {
  if (!process.env.RESEND_API_KEY) return null
  return new Resend(process.env.RESEND_API_KEY)
}

const FROM = process.env.MAIL_FROM || 'Pepetornillos <onboarding@resend.dev>'
const STORE_NAME = 'Pepetornillos Tornillería Automotriz Original'

export async function sendOrderConfirmation(order) {
  const resend = getResend()
  if (!resend || !order.customerEmail) return { skipped: true }

  const itemsHtml = order.items
    .map(
      (it) =>
        `<tr><td style="padding:6px 8px;border-bottom:1px solid #E4E5E8">${it.name}</td><td style="padding:6px 8px;border-bottom:1px solid #E4E5E8;text-align:center">${it.qty}</td><td style="padding:6px 8px;border-bottom:1px solid #E4E5E8;text-align:right">$${(it.price * it.qty).toLocaleString('es-CO')}</td></tr>`
    )
    .join('')

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto">
    <div style="background:#1C1F24;color:#fff;padding:20px;text-align:center">
      <h1 style="margin:0;font-size:20px;letter-spacing:1px">${STORE_NAME}</h1>
    </div>
    <div style="padding:20px;color:#282C33">
      <p>Hola ${order.customerName}, recibimos tu pedido <strong>#${order.orderNumber}</strong>.</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0">
        <thead><tr style="background:#EEEFF1"><th style="padding:6px 8px;text-align:left">Producto</th><th style="padding:6px 8px">Cant.</th><th style="padding:6px 8px;text-align:right">Subtotal</th></tr></thead>
        <tbody>${itemsHtml}</tbody>
      </table>
      <p style="text-align:right;font-size:18px"><strong>Total: $${order.total.toLocaleString('es-CO')}</strong></p>
      <p><strong>Método de entrega:</strong> ${order.deliveryMethod === 'recogida' ? 'Recogida en tienda' : 'Envío a domicilio'}</p>
      <p>Puedes rastrear tu pedido en cualquier momento con el número <strong>${order.orderNumber}</strong> en la sección de rastreo de nuestra página.</p>
      <p style="margin-top:24px;font-size:12px;color:#8B909A">${STORE_NAME} · Kr 24 #4-26</p>
    </div>
  </div>`

  return resend.emails.send({
    from: FROM,
    to: order.customerEmail,
    subject: `Pedido #${order.orderNumber} confirmado`,
    html,
  })
}

export async function sendShippingUpdate(order) {
  const resend = getResend()
  if (!resend || !order.customerEmail) return { skipped: true }

  const statusLabels = {
    pendiente: 'Pendiente',
    preparando: 'En preparación',
    enviado: 'Enviado',
    listo_recogida: 'Listo para recoger en tienda',
    entregado: 'Entregado',
    cancelado: 'Cancelado',
  }

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto">
    <div style="background:#1C1F24;color:#fff;padding:20px;text-align:center">
      <h1 style="margin:0;font-size:20px;letter-spacing:1px">${STORE_NAME}</h1>
    </div>
    <div style="padding:20px;color:#282C33">
      <p>Hola ${order.customerName}, tu pedido <strong>#${order.orderNumber}</strong> cambió de estado:</p>
      <p style="font-size:18px;color:#E8590C"><strong>${statusLabels[order.status] || order.status}</strong></p>
      ${order.trackingNumber ? `<p><strong>Guía de envío:</strong> ${order.trackingNumber} ${order.carrier ? `(${order.carrier})` : ''}</p>` : ''}
      <p>Consulta el detalle completo en la sección de rastreo de nuestra página con tu número de pedido.</p>
    </div>
  </div>`

  return resend.emails.send({
    from: FROM,
    to: order.customerEmail,
    subject: `Actualización de tu pedido #${order.orderNumber}`,
    html,
  })
}
