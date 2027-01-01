# EasyWB

A web app that helps pilots with aircraft weight and balance calculations, as an alternative to messy spreadsheets or pencil and paper.

[![Netlify Status](https://api.netlify.com/api/v1/badges/32b5a32b-23af-4d3a-b487-91e9c03fcc94/deploy-status)](https://app.netlify.com/projects/easywb/deploys)

> **Disclaimer:** EasyWB is an aid only. Always check results against your aircraft’s POH/AFM and current weight and balance records. The pilot in command is responsible for the final calculation.

## Features

- Enter the weight at each station and see its arm and moment
- Enter fuel in US gallons (converted at 6 lb per gallon), with a warning above maximum fuel
- View the loading on a weight and balance graph
- Aircraft may be marked **Verified**. Verified means extra steps were taken to make its weight and balance data as correct as possible
- English and Hebrew interface with right-to-left layout, switchable from the navbar and remembered between visits

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, next-intl and Supabase.

## Running locally

You need Node.js 20.9 or newer and your own Supabase project.

```bash
git clone <repository-url>
cd <repository-folder>
npm install
```

### 1. Set up the database

Run this in the Supabase SQL editor:

```sql
create table public.aircrafts (
  id bigint generated always as identity primary key,
  registration text not null unique,
  type text not null,
  empty_weight numeric not null,  -- lb
  empty_arm numeric not null,     -- in
  max_fuel numeric not null,      -- lb, not gallons
  arms jsonb not null,
  chart jsonb not null,
  verified boolean not null default false,
  image jsonb
);

alter table public.aircrafts enable row level security;

create policy "Public read access"
  on public.aircrafts for select
  to anon
  using (true);
```

### 2. Add aircraft data

| Column         | Format                                                                                |
| -------------- | ------------------------------------------------------------------------------------- |
| `registration` | All lowercase                                                                         |
| `arms`         | Object of station label to arm in inches, e.g. `{"Front passengers": 37, "Fuel": 48}` |
| `chart`        | A single `{ "name": ..., "envelope": [...] }` object (see `lib/types.ts`)             |
| `image`        | `{ "url": ..., "credit": ... }` or `null`                                             |

- Any station whose label contains “fuel” is entered in gallons.
- The app reads MTOW from the **second-to-last** point of `chart.envelope`, so order the points accordingly.
- Remote image hosts must be allowed in `next.config.ts`.

### 3. Set environment variables

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SUPPORT_EMAIL=your-email
```

### 4. Start the app

```bash
npm run dev
```

Open http://localhost:3000.

## Translations

UI text lives in `messages/en.json` and `messages/he.json`. Keep the keys identical in both files.

The selected language is stored in a `locale` cookie (no locale in the URL), and defaults to English.

## License

[MIT](LICENSE)
