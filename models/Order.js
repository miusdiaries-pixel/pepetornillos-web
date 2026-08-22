import mongoose from 'mongoose'

const OrderItemSchema = new mongoose.Schema(
  {
    productId: String,
    name: String,
    sku: String,
    price: Number,
    qty: Number,
  },
  { _id: false }
)

const StatusHistorySchema = new mongoose.Schema(
  {
    status: String,
    date: { type: Date, default: Date.now },
    note: String,
  },
  { _id: false }
)

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    items: { type: [OrderItemSchema], default: [] },
    subtotal: { type: Number, required: true },
    shippingCost: { type: Number, default: 0 },
    total: { type: Number, required: true },

    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    customerDoc: { type: String, default: '' },

    deliveryMethod: { type: String, enum: ['envio', 'recogida'], default: 'envio' },
    address: {
      line1: String,
      city: String,
      department: String,
      notes: String,
    },

    paymentMethod: { type: String, enum: ['NEQUI', 'PSE', 'EFECTY', 'CARD', 'BANCOLOMBIA_TRANSFER'], default: 'PSE' },
    paymentStatus: { type: String, enum: ['pendiente', 'aprobado', 'rechazado', 'expirado'], default: 'pendiente' },
    wompiReference: { type: String },
    wompiTransactionId: { type: String },

    status: {
      type: String,
      enum: ['pendiente', 'preparando', 'enviado', 'listo_recogida', 'entregado', 'cancelado'],
      default: 'pendiente',
    },
    statusHistory: { type: [StatusHistorySchema], default: [] },

    trackingNumber: { type: String, default: '' },
    carrier: { type: String, default: '' },
  },
  { timestamps: true }
)

export default mongoose.models.Order || mongoose.model('Order', OrderSchema)
