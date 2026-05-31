import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  numeric,
  boolean,
  pgEnum,
} from 'drizzle-orm/pg-core'

export const subscriptionPlanEnum = pgEnum('subscription_plan', [
  'free',
  'basic',
  'professional',
  'enterprise',
])

export const cargoModeEnum = pgEnum('cargo_mode', [
  'air',
  'sea',
  'land',
  'rail',
])

export const listingStatusEnum = pgEnum('listing_status', [
  'active',
  'matched',
  'completed',
  'cancelled',
])

export const bookingStatusEnum = pgEnum('booking_status', [
  'pending',
  'confirmed',
  'in_transit',
  'delivered',
  'cancelled',
])

export const commodityTypeEnum = pgEnum('commodity_type', [
  'bauxite',
  'limestone',
  'iron_ore',
  'copper_ore',
  'coal',
  'metal_scrap',
  'steel_scrap',
  'aluminum_scrap',
  'edible_oil',
  'palm_oil',
  'sunflower_oil',
  'soya_oil',
  'grain',
  'other',
])

export const userProfiles = pgTable('user_profiles', {
  id: serial().primaryKey(),
  netlifyUserId: text('netlify_user_id').notNull().unique(),
  email: text().notNull(),
  fullName: text('full_name'),
  company: text(),
  phone: text(),
  country: text(),
  city: text(),
  role: text().default('shipper'),
  subscriptionPlan: subscriptionPlanEnum('subscription_plan').default('free'),
  subscriptionExpiresAt: timestamp('subscription_expires_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const cargoListings = pgTable('cargo_listings', {
  id: serial().primaryKey(),
  userId: integer('user_id').references(() => userProfiles.id),
  title: text().notNull(),
  description: text(),
  commodityType: commodityTypeEnum('commodity_type'),
  weight: numeric({ precision: 12, scale: 2 }),
  weightUnit: text('weight_unit').default('MT'),
  volume: numeric({ precision: 12, scale: 2 }),
  volumeUnit: text('volume_unit').default('CBM'),
  originCountry: text('origin_country'),
  originPort: text('origin_port'),
  destinationCountry: text('destination_country'),
  destinationPort: text('destination_port'),
  mode: cargoModeEnum(),
  readyDate: timestamp('ready_date'),
  expiryDate: timestamp('expiry_date'),
  status: listingStatusEnum().default('active'),
  contactName: text('contact_name'),
  contactEmail: text('contact_email'),
  contactPhone: text('contact_phone'),
  priceUsd: numeric('price_usd', { precision: 14, scale: 2 }),
  incoterms: text(),
  specialRequirements: text('special_requirements'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const carrierProfiles = pgTable('carrier_profiles', {
  id: serial().primaryKey(),
  userId: integer('user_id').references(() => userProfiles.id),
  companyName: text('company_name').notNull(),
  companyType: text('company_type'),
  country: text(),
  city: text(),
  address: text(),
  phone: text(),
  email: text(),
  website: text(),
  modes: text(),
  fleetSize: integer('fleet_size'),
  fleetDescription: text('fleet_description'),
  certifications: text(),
  operatingRoutes: text('operating_routes'),
  description: text(),
  logoUrl: text('logo_url'),
  rating: numeric({ precision: 3, scale: 2 }),
  verified: boolean().default(false),
  createdAt: timestamp('created_at').defaultNow(),
})

export const commodityListings = pgTable('commodity_listings', {
  id: serial().primaryKey(),
  userId: integer('user_id').references(() => userProfiles.id),
  listingType: text('listing_type').notNull(),
  commodityType: commodityTypeEnum('commodity_type'),
  title: text().notNull(),
  description: text(),
  quantity: numeric({ precision: 14, scale: 2 }),
  quantityUnit: text('quantity_unit').default('MT'),
  pricePerUnit: numeric('price_per_unit', { precision: 14, scale: 2 }),
  currency: text().default('USD'),
  originCountry: text('origin_country'),
  destinationCountry: text('destination_country'),
  specifications: text(),
  contactName: text('contact_name'),
  contactEmail: text('contact_email'),
  contactPhone: text('contact_phone'),
  status: listingStatusEnum().default('active'),
  expiryDate: timestamp('expiry_date'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const bookings = pgTable('bookings', {
  id: serial().primaryKey(),
  userId: integer('user_id').references(() => userProfiles.id),
  carrierId: integer('carrier_id').references(() => carrierProfiles.id),
  cargoListingId: integer('cargo_listing_id').references(
    () => cargoListings.id,
  ),
  bookingReference: text('booking_reference').notNull(),
  mode: cargoModeEnum(),
  originPort: text('origin_port'),
  destinationPort: text('destination_port'),
  departureDate: timestamp('departure_date'),
  arrivalDate: timestamp('arrival_date'),
  cargoDescription: text('cargo_description'),
  weight: numeric({ precision: 12, scale: 2 }),
  volume: numeric({ precision: 12, scale: 2 }),
  totalCostUsd: numeric('total_cost_usd', { precision: 14, scale: 2 }),
  status: bookingStatusEnum().default('pending'),
  notes: text(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const matches = pgTable('matches', {
  id: serial().primaryKey(),
  cargoListingId: integer('cargo_listing_id').references(
    () => cargoListings.id,
  ),
  carrierId: integer('carrier_id').references(() => carrierProfiles.id),
  score: numeric({ precision: 5, scale: 2 }),
  status: text().default('suggested'),
  notes: text(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const savedQuotes = pgTable('saved_quotes', {
  id: serial().primaryKey(),
  userId: integer('user_id').references(() => userProfiles.id),
  name: text(),
  mode: cargoModeEnum(),
  calculatorType: text('calculator_type'),
  inputs: text(),
  result: text(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const contactMessages = pgTable('contact_messages', {
  id: serial().primaryKey(),
  senderUserId: integer('sender_user_id').references(() => userProfiles.id),
  recipientCompanyId: integer('recipient_company_id').references(
    () => carrierProfiles.id,
  ),
  subject: text(),
  message: text().notNull(),
  status: text().default('sent'),
  createdAt: timestamp('created_at').defaultNow(),
})
