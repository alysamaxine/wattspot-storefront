# What It Is
WattSpot is an EV charging slot storefront built with React and a Supabase PostgreSQL backend. Drivers can use this to look for EV charging hubs, filter by charger type or hub name, check open bay counts, and see low-stock or sold-out statuses.

# Architecture
-CatalogModel.js: Fetches charging slot rows and single-slot details from Supabase PostgREST using SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY
-CatalogViewModel.js: Custom React hook (useCatalogViewModel) handling screen navigation (home, list, detail), search/category filters, the four UI states (loading, empty, error, ready), and the computed isLowStock flag
-Catalog.js & index.html: Pure JSX components and responsive CSS with no fetch calls or business rules

# How to Run Locally
1. Copy config.example.js to config.js in the root folder and add your Supabase Project URL https://<ref>.supabase.co and Publishable anon Key.
2. Run db/schema.sql and db/seed.sql in your Supabase SQL Editor to set up the tables and seed data.
3. Start a local HTTP server in the project folder:
   bash
   python3 -m http.server 3000

# How to Navigate the App
Home: View the hero banner and three featured charging hubs or click Browse All Charging Slots
Browse Slots: Search hub name (ex. Katipunan) or filter by charger type (Fast DC, AC Standard, AC Overnight)
Slot Detail: Click View details on any card to inspect its SKU, bay availability, and reservation button