'use client'
import { useEffect, useState } from 'react'
import ImageUploader from '@/components/admin/ImageUploader'

export default function ConfiguracionPage() {
  const [ownerName, setOwnerName] = useState('Luis Varón')
  const [ownerPhoto, setOwnerPhoto] = useState('')
  const [heroImage, setHeroImage] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((data) => {
        if (data.ownerName) setOwnerName(data.ownerName)
        if (data.ownerPhoto) setOwnerPhoto(data.ownerPhoto)
        if (data.heroImage) setHeroImage(data.heroImage)
      })
      .finally(() => setLoading(false))
  }, [])

  async function handleSave() {
    setSaving(true)
    setMsg('')
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ownerName, ownerPhoto, heroImage }),
    })
    setSaving(false)
    setMsg(res.ok ? 'Cambios guardados. Ya se ve en el inicio del sitio.' : 'Ocurrió un error al guardar.')
  }

  if (loading) return <p className="text-steel-500">Cargando...</p>

  return (
    <div className="max-w-lg">
      <h2 className="mb-6 font-display text-xl font-bold uppercase text-steel-900">Configuración del sitio</h2>

      <div className="space-y-6 rounded border border-steel-200 bg-white p-6">
        <ImageUploader value={heroImage} onChange={setHeroImage} label="Foto del aviso / portada (inicio del sitio)" />
        <ImageUploader value={ownerPhoto} onChange={setOwnerPhoto} label="Foto de perfil (sección 'Nosotros')" />

        <div>
          <p className="mb-2 text-sm font-bold uppercase text-steel-700">Nombre a mostrar</p>
          <input value={ownerName} onChange={(e) => setOwnerName(e.target.value)} className="w-full rounded border border-steel-300 px-4 py-2.5" />
        </div>

        <button onClick={handleSave} disabled={saving} className="rounded bg-signal px-6 py-2.5 font-display font-bold uppercase text-white disabled:opacity-60">
          {saving ? 'Guardando...' : 'Guardar cambios'}
        </button>
        {msg && <p className="text-sm text-steel-600">{msg}</p>}
      </div>
    </div>
  )
}
