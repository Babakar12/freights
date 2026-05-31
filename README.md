# FreightHub Europe

A comprehensive freight forwarding and logistics platform for European shipping professionals. Built for shippers, carriers, freight brokers, shipbrokers, charterers, commodity traders, and ship operators.

## Features

- **Multi-Modal Shipping Calculators** — Air, sea, road, rail freight rate estimation with surcharges
- **Fuel Cost Calculator** — Bunker (HFO/MGO/VLSFO), road diesel, and jet fuel calculators
- **Ship Charter Calculators** — Voyage estimator (P&L), TCE, demurrage/despatch, deadfreight, Worldscale, hire statement
- **Cargo Load Board** — Post and browse available cargo across Europe
- **Carrier Directory** — Verified European shipping companies, freight forwarders, and transport operators with full contact details
- **Commodity Marketplace** — Buy/sell bulk commodities: bauxite, limestone, metal scraps, edible oils, and more
- **Document Library** — Downloadable ICC Incoterms® 2020, BIMCO/FONASBA contracts, charter parties, bills of lading
- **Booking Management** — Calendar view and booking tracker for all shipments
- **User Accounts & Subscriptions** — Free, Professional, and Enterprise tiers via Netlify Identity

## Technologies

- **Framework**: TanStack Start (React SSR)
- **Styling**: Tailwind CSS v4
- **Database**: Netlify Database (Postgres) via Drizzle ORM
- **Authentication**: Netlify Identity (`@netlify/identity`)
- **Charts**: Chart.js + react-chartjs-2
- **Icons**: Lucide React
- **Hosting**: Netlify

## Running Locally

```bash
npm install
netlify dev
```

The app runs on `http://localhost:8888`.

> **Note**: Netlify Identity requires a deployed Netlify environment. Authentication features will only work on a deployed site or via `netlify dev` with Identity enabled on the linked site.
