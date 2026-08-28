import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { connectDB } from '@/lib/db'
import Settings from '@/models/Settings'

export const dynamic = 'force-dynamic'

export async function GET() {
  await connectDB()
  const settings = (await Settings.findOne({ key: 'site' }).lean()) || {}
  return NextResponse.json(settings)
}

export async function PUT(req) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  await connectDB()
  const body = await req.json()
  const settings = await Settings.findOneAndUpdate({ key: 'site' }, body, { upsert: true, new: true })
  return NextResponse.json(settings)
}
