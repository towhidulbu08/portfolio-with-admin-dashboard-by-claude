# Dev Portfolio — Next.js + Prisma + PostgreSQL

A full-stack developer portfolio where every section (skills, experience,
projects, education, certificates, services, and your bio/resume link) is
stored in a Postgres database and edited from a built-in admin dashboard —
no manual resume/portfolio updates.

**Design direction:** a "repository/terminal" aesthetic — dark editor
background, monospace headings, section labels styled as file paths
(`about.tsx`, `experience.log`), a typed terminal hero, and a git-log style
experience timeline. See `tailwind.config.ts` and `src/app/globals.css` for
the token system if you want to restyle it.

## What's included

- **Public site** (`/`): Hero (with downloadable résumé), About, Technical
  Stack, Experience, Projects (grid + modal + `/projects/[slug]` detail
  page), Education & Certificates, Services, Contact (working form).
- **Admin dashboard** (`/admin`): JWT-protected. Overview, Profile editor,
  and full CRUD for Skills, Experience, Projects, Education, Certificates,
  Services, and a Messages inbox for contact-form submissions.
- **API** (`/api/*`): REST routes backing every resource, public GETs and
  admin-only writes.
- **Database**: Prisma schema (`prisma/schema.prisma`) + a seed script
  (`prisma/seed.ts`) with placeholder content so the site renders on first run.

## 1. Prerequisites

- Node.js 18.18+ (20 LTS recommended)
- A PostgreSQL database — easiest options: [Neon](https://neon.tech),
  [Supabase](https://supabase.com), or [Railway](https://railway.app) all
  have free tiers and give you a `DATABASE_URL` in under a minute. Local
  Postgres works too.

## 2. Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

```
DATABASE_URL="postgresql://..."      # from Neon/Supabase/Railway/local
JWT_SECRET="a long random string"     # e.g. `openssl rand -hex 32`
ADMIN_EMAIL="you@example.com"         # your admin login
ADMIN_PASSWORD="a strong password"    # your admin login
```

Then create the tables and seed placeholder content (including your admin
user):

```bash
npx prisma migrate dev --name init
npm run seed
```

Run it:

```bash
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin/login (sign in with `ADMIN_EMAIL` /
  `ADMIN_PASSWORD` from `.env`)

## 3. Replace the placeholder content

Everything on the public site is a database read — nothing is hardcoded
copy. Log into `/admin` and go through each section:

1. **Profile** — your name, title, hero terminal text, about copy, résumé
   file URL, contact details, social links.
2. **Skills** — icon slugs map to [skillicons.dev](https://skillicons.dev);
   see `src/lib/skillIcon.ts` for the slug list and add more there if a tech
   you use isn't mapped yet.
3. **Experience** — role, org, dates, metrics, tech stack.
4. **Projects** — cover image, tech stack, live/source links. `slug`
   controls the URL at `/projects/your-slug`.
5. **Education** and **Certificates** — certificates require a credential
   ID so they read as verifiable, not just decorative.
6. **Services** — icon must be one of `layers`, `code-2`, `palette` (add
   more in `src/components/sections/Services.tsx` if needed).
7. **Messages** — read/reply-track messages sent through the Contact form.

### Resume file

`resumeUrl` in Profile just needs to point at a publicly reachable PDF —
upload it to your host's storage (e.g. Vercel Blob, S3, Supabase Storage,
or even a `public/` file after deploy) and paste the URL in.

### Contact form emails (optional)

By default, messages are saved to the database and visible in
`/admin/messages`. To also get them emailed to you, add a
[Resend](https://resend.com) API key and `CONTACT_TO_EMAIL` to `.env` —
see `src/app/api/contact/route.ts`.

## 4. Deploy

1. Push this repo to GitHub.
2. Import it into [Vercel](https://vercel.com).
3. Add the same environment variables from `.env` in the Vercel project
   settings.
4. Deploy. Then run `npx prisma migrate deploy` (via Vercel's build command
   or locally against the production `DATABASE_URL`) and `npm run seed`
   once to create your admin user and initial content.

## Project structure

```
prisma/schema.prisma        Database schema (source of truth for content model)
prisma/seed.ts               Placeholder content + admin user creation
src/app/page.tsx             Public homepage (server component, reads DB directly)
src/app/projects/[slug]/     Full-page project detail view
src/app/admin/(auth)/        Public admin login
src/app/admin/(dashboard)/   Guarded admin pages (session required)
src/app/api/                 REST API routes (public GET, admin-only writes)
src/components/sections/     Public site sections
src/components/admin/        Sidebar + generic ResourceManager (CRUD UI)
src/lib/                     Prisma client, JWT auth helpers, skill-icon map
```

## Notes

- `npx prisma studio` gives you a GUI to browse/edit the database directly
  if you ever need to bypass the admin dashboard.
- The admin dashboard's `ResourceManager` component is generic and
  config-driven — to add a new content type, add a Prisma model, generate
  CRUD routes following the pattern in `src/app/api/skills/`, and add one
  `ResourceManager` page with a field list.
- This scaffold was built and reviewed for correctness but not run against
  a live database in the environment it was generated in (no outbound
  network access to Postgres or Prisma's binary CDN there). Run through
  steps 1–2 above locally to confirm everything builds — open an issue in
  your own repo/notes if anything doesn't line up.
