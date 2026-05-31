import type { Config } from '@netlify/functions'
import { db } from '../../db/index.js'
import { carrierProfiles } from '../../db/schema.js'
import { desc } from 'drizzle-orm'

export default async (req: Request) => {
  if (req.method === 'GET') {
    const carriers = await db.select().from(carrierProfiles).orderBy(desc(carrierProfiles.createdAt)).limit(100)
    return Response.json(carriers)
  }

  if (req.method === 'POST') {
    const body = await req.json()
    const [carrier] = await db.insert(carrierProfiles).values(body).returning()
    return Response.json(carrier, { status: 201 })
  }

  return new Response('Method not allowed', { status: 405 })
}

export const config: Config = { path: '/api/carriers' }
