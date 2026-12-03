# Elite Guards website

Marketing site and admin panel for Elite Guards.

- **Stack:** Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, Supabase (Postgres, Auth, Storage), Resend.
- **Business details** live in [`content/site.ts`](content/site.ts). Search the codebase for `TODO: PLACEHOLDER` to find every value that still needs real information.
- **Services and industries** are typed data in [`content/`](content/) and are statically generated.

## Requirements

- Node.js 20.9 or newer
- Docker Desktop (running), for local Supabase

The Supabase CLI is installed as a dev dependency, so use `npx supabase …`. You don't need a global install.

## Local setup

```bash
npm install
cp .env.example .env.local

# Start Postgres, Auth and Storage in Docker. This applies supabase/migrations and supabase/seed.sql.
npm run db:start          # = npx supabase start
```

`supabase start` prints an **API URL** and an **anon key** (`ANON_KEY`); run `npx supabase status` to see them again. Put them in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
RATE_LIMIT_SALT=<any random string>
```

The first `supabase start` downloads several GB of Docker images, so it can take a while on a slow connection.

Supabase's analytics container is turned off in `supabase/config.toml`. It fails its health check on Docker Desktop for Windows, and the site doesn't use it.

Then start the app:

```bash
npm run dev               # http://localhost:3000
```

### Useful local URLs

| What | URL |
| --- | --- |
| Site | http://localhost:3000 |
| Admin | http://localhost:3000/secured/admin |
| Supabase Studio | http://127.0.0.1:54323 |
| Mailpit (local auth emails) | http://127.0.0.1:54324 |

### Local admin login

The seed creates a **local-only** admin account:

- Email: `admin@example.com`
- Password: `password123`

This account exists only in your local database, because seed files are never applied to production.

### Forms and email

The Request Service and Contact forms save to `public.submissions`, then send two emails through Resend: a notification to `CONTACT_NOTIFY_EMAIL` (its Reply-To is the customer) and a confirmation to the customer.

- **Locally**, leave `RESEND_API_KEY` empty. Emails are printed to the terminal running `npm run dev` instead of being sent.
- **In production**, `EMAIL_FROM` must use a domain you have verified in Resend.
- Emails are sent after the response, so a Resend outage never blocks or loses a submission. If the database insert fails, the notification email is sent immediately as a fallback.
- **Spam protection:** a hidden honeypot field, a minimum fill time of 2.5 seconds, and a limit of 5 submissions per IP per 10 minutes (counted in Postgres from a salted IP hash; raw IPs are never stored). Suspected bots get a fake "success" response, and nothing is saved or sent.

### Database workflow

- Every schema change goes in a new file in `supabase/migrations/`, e.g. `npx supabase migration new add_x`.
- `npm run db:reset` rebuilds the local database from the migrations and seed.
- `npm run db:types` regenerates TypeScript types from the local database.

### Checks

```bash
npm run lint
npm run typecheck   # next typegen && tsc --noEmit
npm run check       # both
```

## Admin panel

Sign in at `/secured/admin`.

- **Access control.** `src/proxy.ts` sends signed-out visitors to the login page. Every admin page, server action and the CSV route then check `public.admins` on the server (`requireAdmin()`), and RLS enforces the same rules in the database.
- **Blog.** A Tiptap editor with headings, lists, links and inline images. Post HTML is sanitised when it is saved and again when it is shown. All images for a post are stored under `blog-images/posts/<post-id>/`, and deleting the post deletes that folder.
- **Gallery.** Photos are compressed in the browser (WebP, at most 2000px), and alt text is required. Drag to reorder (also works with the keyboard: Space, arrow keys, Space). Deleting a photo also deletes its file.
- **Inbox.** Filter by type and status, and search by name, email, company, phone, location or message. Opening a new submission marks it as read. **Export CSV** downloads the current filtered view. Cells that start with `=`, `+`, `-` or `@` get a leading `'` so spreadsheet apps don't run them as formulas; this means phone numbers starting with `+` appear as `'+1 …`.
- **Publishing updates the site immediately.** Saving a post or changing the gallery refreshes the public pages straight away.
- **Scheduled posts.** A post with a future publish date can take up to an hour after that date to appear.

## Creating admins

There's no sign-up page, and public sign-up is disabled. To add an admin:

1. **Create the user.** In Supabase Studio, go to **Authentication → Users → Add user → Create new user**. Enter their email and a password, and tick **Auto Confirm User**.
2. **Grant admin access.** Open **SQL Editor** and run:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'person@yourcompany.com';
   ```

To remove an admin, run `delete from public.admins where user_id = '…';`. You can also delete the user entirely.

## Deployment checklist (Vercel + Supabase + Resend)

Work through this in order. Each step lists how to confirm it worked.

### 1. Content (before launch)

- [ ] Replace every `TODO: PLACEHOLDER` (`grep -rn "TODO: PLACEHOLDER" content src`). This covers:
  - `content/site.ts`: phone, email, WhatsApp, address, country code, licence number, hours, time zone, founded year, social links, stats and logo.
  - Testimonials (`content/testimonials.ts`), and leadership and story text (`src/app/(site)/about/page.tsx`).
  - Privacy policy retention periods and "last updated" date (`src/app/(site)/privacy/page.tsx`).
- [ ] Have the privacy policy reviewed against the data protection law where you operate.
- [ ] Confirm the "within one business day" response promise (request page and confirmation emails).
- [ ] Optional: add a logo file to `/public` and set `site.logo`.

### 2. Supabase (production project)

- [ ] **Create the project** at [supabase.com](https://supabase.com). Pick a region near your customers.
- [ ] **Apply the migrations** (tables, RLS, storage buckets). The seed is not applied:
  ```bash
  npx supabase login
  npx supabase link --project-ref <project-ref>
  npx supabase db push
  ```
  Confirm in **Table Editor** that `posts`, `gallery_items`, `submissions` and `admins` exist, and in **Storage** that the `blog-images` and `gallery` buckets exist (both public).
- [ ] **Configure Auth** under **Authentication → Sign In / Providers**: turn off **Allow new users to sign up**. Leave email/password enabled.
- [ ] **Set the Site URL** under **Authentication → URL Configuration** to `https://your-domain.com`.
- [ ] **Create the first admin** (see [Creating admins](#creating-admins)), using a strong, unique password.

### 3. Resend (email)

- [ ] **Verify your sending domain** under **Resend → Domains**: add the DNS records Resend shows (SPF, DKIM, and optionally DMARC) and wait for "Verified".
- [ ] **Create an API key** with "Sending access" only.
- [ ] Decide which inbox gets notifications (`CONTACT_NOTIFY_EMAIL`) and which address sends (`EMAIL_FROM`, e.g. `Elite Guards <no-reply@your-domain.com>`, on the verified domain).

### 4. Vercel

- [ ] **Import the Git repository** into Vercel. The framework preset (Next.js) is detected automatically.
- [ ] **Add environment variables** for Production (and Preview if you use it):

  | Variable | Value |
  | --- | --- |
  | `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` (no trailing slash) |
  | `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
  | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API → anon / publishable key |
  | `SUPABASE_SECRET_KEY` | Supabase → Project Settings → API Keys → **secret** key (`sb_secret_…`) |
  | `RESEND_API_KEY` | from step 3 |
  | `EMAIL_FROM` | from step 3 |
  | `CONTACT_NOTIFY_EMAIL` | the inbox for new leads |
  | `RATE_LIMIT_SALT` | a long random string: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
  | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare → Turnstile → your widget → Site Key |
  | `TURNSTILE_SECRET_KEY` | Cloudflare → Turnstile → your widget → Secret Key |

  `SUPABASE_SECRET_KEY` bypasses all database rules. It is used for one thing only (saving form submissions after the spam checks pass). Never give it a `NEXT_PUBLIC_` prefix or share it. Without the Turnstile keys, every form submission is **rejected** in production.
- [ ] **Deploy**, then add your domain under **Settings → Domains** and set the DNS records Vercel shows. HTTPS is automatic.
- [ ] **Redeploy after changing `NEXT_PUBLIC_*` variables.** They are built into the site, so a change only takes effect after a redeploy.

### 5. Verify the live site

- [ ] **Run the automated checks.** They repeat the database rule tests as an anonymous visitor, plus smoke tests and header checks. They only use the public key and never change data:
  ```bash
  SITE_URL=https://your-domain.com   NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>   npm run check:production
  ```
- [ ] **Submit the Request Service form.** Check that the notification arrives at `CONTACT_NOTIFY_EMAIL` and the confirmation arrives at the address you entered, then check spam folders. Mark it handled or delete it in `/secured/admin/inbox`.
- [ ] **Do the same with the Contact form.**
- [ ] **Sign in at `/secured/admin`**, then publish a test post, upload a photo, check both appear on the site immediately, and delete them.
- [ ] **Check the floating WhatsApp button** if a number is set.
- [ ] **Test the social preview** with a share debugger (e.g. the LinkedIn Post Inspector or opengraph.xyz).

### 6. Search engines

- [ ] Add the site to **Google Search Console** and submit `https://your-domain.com/sitemap.xml`.
- [ ] Create or claim a **Google Business Profile** with the same name, address and phone as `content/site.ts`.
- [ ] Optional: validate the structured data with Google's Rich Results Test.

### Notes and known limitations

- **Content Security Policy.** Basic security headers are set in `next.config.ts` (nosniff, frame-deny, referrer policy, HSTS), but no CSP. Next's inline scripts would need a nonce-based setup, so it was left out to keep pages static.
- **Scheduled posts.** A post with a future publish date can take up to an hour after that date to appear (cache lifetime).
- **Abandoned drafts.** Images uploaded to a new post that is never saved remain in storage under `blog-images/posts/<id>/`.
- **`npm audit`.** It reports moderate issues in `typescript-eslint` (a lint-only dev dependency, via `minimatch`). There is no fixed release yet, and it doesn't affect the deployed site. Run `npm audit fix` once one is available.
- **shadcn/ui.** The component files are in `src/components/ui`; add more with `npx shadcn@latest add <component>` (the CLI isn't a project dependency).
