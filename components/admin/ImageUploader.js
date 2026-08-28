'use client'
import { useRef, useState } from 'react'

// Sube la imagen directo desde el dispositivo (cámara o galería) a Cloudinary,
// sin que el usuario tenga que conseguir ni pegar ninguna URL.
export default function ImageUploader({ value, onChange, label = 'Foto' }) {
  const inputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')

    if (!cloudName || !uploadPreset) {
      setError('La subida de fotos aún no está configurada (falta Cloudinary). Revisa el README.')
      return
    }

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', uploadPreset)

      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error?.message || 'Error al subir la imagen')
      onChange(data.secure_url)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm font-bold uppercase text-steel-700">{label}</p>
      {value ? (
        <div className="relative mb-2 inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Vista previa" className="h-40 w-40 rounded-lg border border-steel-200 object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-signal text-white shadow"
            aria-label="Quitar foto"
          >
            ✕
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex h-40 w-40 flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-steel-300 text-steel-500 hover:border-gold hover:text-gold disabled:opacity-60"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className="px-2 text-center text-xs font-semibold uppercase">
            {uploading ? 'Subiendo...' : 'Tomar foto o elegir de la galería'}
          </span>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFile}
        className="hidden"
      />
      {error && <p className="mt-1 max-w-xs text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}
