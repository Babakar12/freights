CREATE TYPE "booking_status" AS ENUM('pending', 'confirmed', 'in_transit', 'delivered', 'cancelled');--> statement-breakpoint
CREATE TYPE "cargo_mode" AS ENUM('air', 'sea', 'land', 'rail');--> statement-breakpoint
CREATE TYPE "commodity_type" AS ENUM('bauxite', 'limestone', 'iron_ore', 'copper_ore', 'coal', 'metal_scrap', 'steel_scrap', 'aluminum_scrap', 'edible_oil', 'palm_oil', 'sunflower_oil', 'soya_oil', 'grain', 'other');--> statement-breakpoint
CREATE TYPE "listing_status" AS ENUM('active', 'matched', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "subscription_plan" AS ENUM('free', 'basic', 'professional', 'enterprise');--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" serial PRIMARY KEY,
	"user_id" integer,
	"carrier_id" integer,
	"cargo_listing_id" integer,
	"booking_reference" text NOT NULL,
	"mode" "cargo_mode",
	"origin_port" text,
	"destination_port" text,
	"departure_date" timestamp,
	"arrival_date" timestamp,
	"cargo_description" text,
	"weight" numeric(12,2),
	"volume" numeric(12,2),
	"total_cost_usd" numeric(14,2),
	"status" "booking_status" DEFAULT 'pending'::"booking_status",
	"notes" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "cargo_listings" (
	"id" serial PRIMARY KEY,
	"user_id" integer,
	"title" text NOT NULL,
	"description" text,
	"commodity_type" "commodity_type",
	"weight" numeric(12,2),
	"weight_unit" text DEFAULT 'MT',
	"volume" numeric(12,2),
	"volume_unit" text DEFAULT 'CBM',
	"origin_country" text,
	"origin_port" text,
	"destination_country" text,
	"destination_port" text,
	"mode" "cargo_mode",
	"ready_date" timestamp,
	"expiry_date" timestamp,
	"status" "listing_status" DEFAULT 'active'::"listing_status",
	"contact_name" text,
	"contact_email" text,
	"contact_phone" text,
	"price_usd" numeric(14,2),
	"incoterms" text,
	"special_requirements" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "carrier_profiles" (
	"id" serial PRIMARY KEY,
	"user_id" integer,
	"company_name" text NOT NULL,
	"company_type" text,
	"country" text,
	"city" text,
	"address" text,
	"phone" text,
	"email" text,
	"website" text,
	"modes" text,
	"fleet_size" integer,
	"fleet_description" text,
	"certifications" text,
	"operating_routes" text,
	"description" text,
	"logo_url" text,
	"rating" numeric(3,2),
	"verified" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "commodity_listings" (
	"id" serial PRIMARY KEY,
	"user_id" integer,
	"listing_type" text NOT NULL,
	"commodity_type" "commodity_type",
	"title" text NOT NULL,
	"description" text,
	"quantity" numeric(14,2),
	"quantity_unit" text DEFAULT 'MT',
	"price_per_unit" numeric(14,2),
	"currency" text DEFAULT 'USD',
	"origin_country" text,
	"destination_country" text,
	"specifications" text,
	"contact_name" text,
	"contact_email" text,
	"contact_phone" text,
	"status" "listing_status" DEFAULT 'active'::"listing_status",
	"expiry_date" timestamp,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "contact_messages" (
	"id" serial PRIMARY KEY,
	"sender_user_id" integer,
	"recipient_company_id" integer,
	"subject" text,
	"message" text NOT NULL,
	"status" text DEFAULT 'sent',
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "matches" (
	"id" serial PRIMARY KEY,
	"cargo_listing_id" integer,
	"carrier_id" integer,
	"score" numeric(5,2),
	"status" text DEFAULT 'suggested',
	"notes" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "saved_quotes" (
	"id" serial PRIMARY KEY,
	"user_id" integer,
	"name" text,
	"mode" "cargo_mode",
	"calculator_type" text,
	"inputs" text,
	"result" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "user_profiles" (
	"id" serial PRIMARY KEY,
	"netlify_user_id" text NOT NULL UNIQUE,
	"email" text NOT NULL,
	"full_name" text,
	"company" text,
	"phone" text,
	"country" text,
	"city" text,
	"role" text DEFAULT 'shipper',
	"subscription_plan" "subscription_plan" DEFAULT 'free'::"subscription_plan",
	"subscription_expires_at" timestamp,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_user_id_user_profiles_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_profiles"("id");--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_carrier_id_carrier_profiles_id_fkey" FOREIGN KEY ("carrier_id") REFERENCES "carrier_profiles"("id");--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_cargo_listing_id_cargo_listings_id_fkey" FOREIGN KEY ("cargo_listing_id") REFERENCES "cargo_listings"("id");--> statement-breakpoint
ALTER TABLE "cargo_listings" ADD CONSTRAINT "cargo_listings_user_id_user_profiles_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_profiles"("id");--> statement-breakpoint
ALTER TABLE "carrier_profiles" ADD CONSTRAINT "carrier_profiles_user_id_user_profiles_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_profiles"("id");--> statement-breakpoint
ALTER TABLE "commodity_listings" ADD CONSTRAINT "commodity_listings_user_id_user_profiles_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_profiles"("id");--> statement-breakpoint
ALTER TABLE "contact_messages" ADD CONSTRAINT "contact_messages_sender_user_id_user_profiles_id_fkey" FOREIGN KEY ("sender_user_id") REFERENCES "user_profiles"("id");--> statement-breakpoint
ALTER TABLE "contact_messages" ADD CONSTRAINT "contact_messages_recipient_company_id_carrier_profiles_id_fkey" FOREIGN KEY ("recipient_company_id") REFERENCES "carrier_profiles"("id");--> statement-breakpoint
ALTER TABLE "matches" ADD CONSTRAINT "matches_cargo_listing_id_cargo_listings_id_fkey" FOREIGN KEY ("cargo_listing_id") REFERENCES "cargo_listings"("id");--> statement-breakpoint
ALTER TABLE "matches" ADD CONSTRAINT "matches_carrier_id_carrier_profiles_id_fkey" FOREIGN KEY ("carrier_id") REFERENCES "carrier_profiles"("id");--> statement-breakpoint
ALTER TABLE "saved_quotes" ADD CONSTRAINT "saved_quotes_user_id_user_profiles_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_profiles"("id");