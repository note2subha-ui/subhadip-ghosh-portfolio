# Subhadip Ghosh — Executive Portfolio

Premium responsive portfolio for Subhadip Ghosh, combining technology leadership, cybersecurity, AI innovation and Subhadip Digital Solutions.

## Stack
React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router and optional Supabase.

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Import `note2subha-ui/subhadip-ghosh-portfolio` in Vercel.
2. Framework preset: Vite. Build command: `npm run build`; output directory: `dist`.
3. Deploy first to the generated `vercel.app` URL and test.
4. Add `subhadipdigitalsolutions.com` only after validating the deployment. Do not change DNS until the preview deployment is approved.

## Enquiry form / Supabase
The form validates required fields. Without Supabase environment variables, it opens a pre-addressed email draft via the visitor's mail client as a fallback; no submission is stored. To persist enquiries:
1. Create a Supabase project and an `enquiries` table with columns: `id uuid primary key default gen_random_uuid()`, `name text`, `email text`, `phone text`, `type text`, `message text`, `created_at timestamptz default now()`.
2. Enable Row Level Security. Add an INSERT-only policy appropriate for anonymous visitors, and never expose a service-role key in frontend code.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel project environment variables, then redeploy.
4. Add server-side rate limiting / CAPTCHA (e.g. Turnstile) before public production launch.

## Editable content
Project and service content is maintained in `src/data.ts`. Replace the resume placeholder at `public/Subhadip-Ghosh-Resume.pdf` with an approved PDF when ready. Earlier career entries, email address and direct contact details intentionally remain placeholders.

## Photo
The original uploaded portrait is stored unchanged at `public/images/subhadip-ghosh.webp` and used in the hero section.
