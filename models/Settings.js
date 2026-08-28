import mongoose from 'mongoose'

const SettingsSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'site' },
    ownerPhoto: { type: String, default: '' },
    ownerName: { type: String, default: 'Luis Varón' },
  },
  { timestamps: true }
)

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema)
