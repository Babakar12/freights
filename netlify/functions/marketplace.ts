import type { Config } from '@netlify/functions'
import { db } from '../../db/index.js'
import { commodityListings } from '../../db/schema.js'
import { desc } from 'drizzle-orm'

export default async (req: Request) => {
  if (req.method === 'GET') {
    const listings = await db.select().from(commodityListings).orderBy(desc(commodityListings.createdAt)).limit(100)
    return Response.json(listings)
  }

  if (req.method === 'POST') {
    const body = await req.json()
    const [listing] = await db.insert(commodityListings).values(body).returning()
    return Response.json(listing, { status: 201 })
  }

  return new Response('Method not allowed', { status: 405 })
}

export const config: Config = { path: '/api/marketplace' }
