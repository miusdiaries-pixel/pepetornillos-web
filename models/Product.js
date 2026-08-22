import mongoose from 'mongoose'

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    sku: { type: String, required: true },
    category: { type: String, required: true, default: 'General' },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    images: { type: [String], default: [] },
    specs: {
      medida: String,
      material: String,
      rosca: String,
      compatibilidad: String,
    },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.models.Product || mongoose.model('Product', ProductSchema)
