'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ProductForm({ initial, productId }) {
  const router = useRouter()
  const [form, setForm] = useState(
    initial || {
      name: '', sku: '', category: '', description: '', price: '', stock: '', active: true,
      images: [''], specs: { medida: '', material: '', rosca: '', compatibilidad: '' },
    }
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }
  function setSpec(field) {
    return (e) => setForm((f) => ({ ...f, specs: { ...f.specs, [field]: e.target.value } }))
  }
  function setImage(i) {
    return (e) => setForm((f) => {
      const images = [...(f.images || [])]
      images[i] = e.target.value
      return { ...f, images }
    })
  }
  function addImageField() {
    setForm((f) => ({ ...f, images: [...(f.images || []), ''] }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        images: (form.images || []).filter(Boolean),
      }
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
    if (!confirm('¿Eliminar este producto?')) return
    await fetch(`/api/products/${productId}`, { method: 'DELETE' })
    router.push('/admin/productos')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <input required placeholder="Nombre del producto" value={form.name} onChange={set('name')} className="rounded border border-steel-300 px-4 py-2.5 sm:col-span-2" />
        <input required placeholder="SKU / Código" value={form.sku} onChange={set('sku')} className="rounded border border-steel-300 px-4 py-2.5" />
        <input required placeholder="Categoría (ej. Frenos, Tornillería)" value={form.category} onChange={set('category')} className="rounded border border-steel-300 px-4 py-2.5" />
        <input required type="number" min="0" step="0.01" placeholder="Precio (COP)" value={form.price} onChange={set('price')} className="rounded border border-steel-300 px-4 py-2.5" />
        <input required type="number" min="0" placeholder="Stock" value={form.stock} onChange={set('stock')} className="rounded border border-steel-300 px-4 py-2.5" />
      </div>

      <textarea placeholder="Descripción" value={form.description} onChange={set('description')} rows={3} className="w-full rounded border border-steel-300 px-4 py-2.5" />

      <div>
        <p className="mb-2 text-sm font-bold uppercase text-steel-700">Imágenes (URL)</p>
        {(form.images || ['']).map((img, i) => (
          <input key={i} placeholder="https://..." value={img} onChange={setImage(i)} className="mb-2 w-full rounded border border-steel-300 px-4 py-2.5" />
        ))}
        <button type="button" onClick={addImageField} className="text-sm font-semibold text-signal">+ Agregar otra imagen</button>
      </div>

      <div>
        <p className="mb-2 text-sm font-bold uppercase text-steel-700">Especificaciones técnicas (opcional)</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <input placeholder="Medida" value={form.specs?.medida || ''} onChange={setSpec('medida')} className="rounded border border-steel-300 px-4 py-2.5" />
          <input placeholder="Material" value={form.specs?.material || ''} onChange={setSpec('material')} className="rounded border border-steel-300 px-4 py-2.5" />
          <input placeholder="Rosca" value={form.specs?.rosca || ''} onChange={setSpec('rosca')} className="rounded border border-steel-300 px-4 py-2.5" />
          <input placeholder="Compatibilidad" value={form.specs?.compatibilidad || ''} onChange={setSpec('compatibilidad')} className="rounded border border-steel-300 px-4 py-2.5" />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={form.active} onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))} />
        Producto activo (visible en el catálogo)
      </label>

      {error && <p className="text-sm font-medium text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button disabled={saving} className="rounded bg-signal px-6 py-2.5 font-display font-bold uppercase text-white disabled:opacity-60">
          {saving ? 'Guardando...' : 'Guardar producto'}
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
