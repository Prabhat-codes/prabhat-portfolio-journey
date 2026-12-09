# Prabhat Namdharani · Portfolio — Journey (scrollytelling)

Next.js 16 + Tailwind 4 + Motion. One of four portfolio versions.

- `/` home, `/blog` writing, `/admin` editor (Supabase auth)
- Content defaults: `src/content/content.ts`
- Supabase tables for this version: `v3_journey_content`, `v3_journey_posts` (see `supabase/schema.sql`)

## Env vars
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_KEY=v3_journey
NEXT_PUBLIC_ADMIN_EMAILS=prabhat.namdharani@gmail.com
```

## Run
```
npm install
npm run dev
```
