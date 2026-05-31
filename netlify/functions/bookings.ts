import type { Config } from '@netlify/functions'
import { db } from '../../db/index.js'
import { bookings } from '../../db/schema.js'
import { desc, eq } from 'drizzle-orm'

export default async (req: Request) => {
  if (req.method === 'GET') {
    const url = new URL(req.url)
    const userId = url.searchParams.get('userId')
    const query = userId
      ? db.select().from(bookings).where(eq(bookings.userId, parseInt(userId))).orderBy(desc(bookings.createdAt))
      : db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(50)
    const result = await query
    return Response.json(result)
  }

  if (req.method === 'POST') {
    const body = await req.json()
    const ref = `BK-${Date.now()}`
    const [booking] = await db.insert(bookings).values({ ...body, bookingReference: ref }).returning()
    return Response.json(booking, { status: 201 })
  }

  return new Response('Method not allowed', { status: 405 })
}

export const config: Config = { path: '/api/bookings' }
