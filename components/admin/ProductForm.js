'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ImageUploader from './ImageUploader'

const MAX_IMAGES = 4

export default function ProductForm({ initial, productId }) {
  const router = useRouter()
  const [form, setForm] = useState(
    initial || { name: '', category: '', description: '', images: [], active: true, featured: false }
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  function setImageAt(i, url) {
    setForm((f) => {
      const images = [...(f.images || [])]
      if (url) images[i] = url
      else images.splice(i, 1)
      return { ...f, images }
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = { ...form, images: (form.images || []).filter(Boolean) }
      const url = productId ? `/api/products/${productId}` : '/api/products'
      const method = productId ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error al guardar')
      router.push('/admin/productos')
      router.refresh()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm('¿Eliminar esta publicación?')) return
    await fetch(`/api/products/${productId}`, { method: 'DELETE' })
    router.push('/admin/productos')
    router.refresh()
  }

  const images = form.images || []
  const slots = [...images, ...(images.length < MAX_IMAGES ? [''] : [])]

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div>
        <p className="mb-2 text-sm font-bold uppercase text-steel-700">Fotos (hasta {MAX_IMAGES})</p>
        <div className="flex flex-wrap gap-4">
          {slots.map((img, i) => (
            <ImageUploader key={i} value={img} onChange={(url) => setImageAt(i, url)} label={i === 0 ? 'Foto principal' : `Foto ${i + 1}`} />
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input required placeholder="Nombre (ej. Correa de distribución Chevrolet)" value={form.name} onChange={set('name')} className="rounded border border-steel-300 px-4 py-2.5 sm:col-span-2" />
        <input placeholder="Categoría (ej. Frenos, Correas, Tornillería)" value={form.category} onChange={set('category')} className="rounded border border-steel-300 px-4 py-2.5 sm:col-span-2" />
      </div>

      <textarea placeholder="Descripción breve (opcional)" value={form.description} onChange={set('description')} rows={3} className="w-full rounded border border-steel-300 px-4 py-2.5" />

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={form.active} onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))} />
          Visible en la galería
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} />
          Destacar en el inicio
        </label>
      </div>

      {error && <p className="text-sm font-medium text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button disabled={saving} className="rounded bg-signal px-6 py-2.5 font-display font-bold uppercase text-white disabled:opacity-60">
          {saving ? 'Guardando...' : 'Guardar publicación'}
        </button>
        {productId && (
          <button type="button" onClick={handleDelete} className="rounded border border-red-300 px-6 py-2.5 font-display font-bold uppercase text-red-600">
            Eliminar
          </button>
        )}
      </div>
    </form>
  )
}
