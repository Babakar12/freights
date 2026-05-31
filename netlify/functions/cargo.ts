import type { Config } from '@netlify/functions'
import { db } from '../../db/index.js'
import { cargoListings } from '../../db/schema.js'
import { eq, desc } from 'drizzle-orm'

export default async (req: Request) => {
  if (req.method === 'GET') {
    const listings = await db.select().from(cargoListings).orderBy(desc(cargoListings.createdAt)).limit(50)
    return Response.json(listings)
  }

  if (req.method === 'POST') {
    const body = await req.json()
    const [listing] = await db.insert(cargoListings).values(body).returning()
    return Response.json(listing, { status: 201 })
  }

  return new Response('Method not allowed', { status: 405 })
}

export const config: Config = { path: '/api/cargo' }
