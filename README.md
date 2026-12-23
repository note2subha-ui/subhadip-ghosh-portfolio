# Subhadip Ghosh — Executive Portfolio

Premium responsive portfolio combining technology leadership, cybersecurity, AI innovation and Subhadip Digital Solutions.

## Stack
React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router and optional Supabase.

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Vercel deployment
Import `note2subha-ui/subhadip-ghosh-portfolio`. Select Vite, build command `npm run build`, output directory `dist`. Deploy and test the Vercel preview before adding the custom domain. No DNS changes are included in this repository setup.

## Enquiry form
The form validates fields. Without Supabase environment variables it opens a prefilled email draft to hello@subhadipdigitalsolutions.com; verify this address before launch. To store enquiries, create an `enquiries` table with name, email, phone, type, message and created_at fields, enable RLS, add a narrowly scoped INSERT policy, then configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel. Never expose a service-role key in frontend code. Add server-side rate limiting and CAPTCHA before public launch.

## Content and image
Portfolio copy and project details are maintained in `src/data.ts`. The hero references `/images/subhadip-ghosh.webp`. Earlier employment details, resume and contact details must be verified before publication.
