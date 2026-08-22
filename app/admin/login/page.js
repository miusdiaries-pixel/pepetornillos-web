'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await signIn('credentials', { username, password, redirect: false })
    setLoading(false)
    if (res?.error) {
      setError('Usuario o contraseña incorrectos')
    } else {
      router.push('/admin')
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-4">
      <h1 className="text-center font-display text-2xl font-bold uppercase text-steel-900">Panel administrativo</h1>
      <p className="mt-1 text-center text-sm text-steel-500">Pepetornillos</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input required placeholder="Usuario" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full rounded border border-steel-300 px-4 py-2.5" />
        <input required type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded border border-steel-300 px-4 py-2.5" />
        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        <button disabled={loading} className="w-full rounded bg-signal py-3 font-display font-bold uppercase text-white hover:bg-signal-dark disabled:opacity-60">
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}
