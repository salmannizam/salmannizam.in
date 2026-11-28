# Salman Nizam — Official Personal Brand Website (`salmannizam.in`)

Official personal portfolio, career monograph, gallery, blog publishing platform, and secure admin CMS for **Salman Nizam** — *Co-Founder & Director at CoderLala Technologies | Full-Stack Developer & Software Architect*.

## Stack

- **Frontend & Server:** Next.js 16 (App Router, React 19, TypeScript strict mode)
- **Styling & Motion:** Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Database:** MongoDB with Mongoose
- **Media Optimization:** Sharp (WebP conversion, EXIF stripping, automatic thumbnail + display variants, pluggable Local or Cloudinary storage)
- **Security:** `scrypt` password hashing, DB-backed opaque SHA-256 session tokens in `HttpOnly` cookies, rate limiting, CSRF origin verification, Zod server-side validation, `sanitize-html` Markdown rendering, security headers
- **SEO:** Next.js Metadata API, dynamic Open Graph images (`/opengraph-image`), canonical apex domain (`https://salmannizam.in`) with permanent 308 `www` redirect, dynamic `/sitemap.xml` & `/robots.txt`, JSON-LD (`Person`, `WebSite`, `Organization`, `ProfilePage`, `BreadcrumbList`, `SoftwareSourceCode`/`SoftwareApplication`, `BlogPosting`, `ImageGallery`/`ImageObject`)

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and set:
   - `MONGODB_URI` (MongoDB Atlas or local MongoDB)
   - `SESSION_SECRET` (generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD` (min 12 characters — used only by `npm run seed`)
3. **Start MongoDB** (either use MongoDB Atlas, `docker compose up -d`, or the built-in local dev MongoDB runner):
   ```bash
   npm run dev:mongo
   ```
4. **Seed initial admin & verified content** (idempotent — never overwrites existing records):
   ```bash
   npm run seed
   ```
5. **Run the development server:**
   ```bash
   npm run dev
   ```
   - Public Website: `http://localhost:3000`
   - Admin Dashboard: `http://localhost:3000/admin/login`

---

## Production Build & Deployment

### Environment Variables Required in Production

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://salmannizam.in` (canonical apex domain) |
| `MONGODB_URI` | Yes | Production MongoDB connection string (Atlas or self-hosted) |
| `SESSION_SECRET` | Yes | Random 32+ byte secret for HMAC token hashing |
| `ADMIN_SESSION_HOURS` | No | Session lifetime in hours (default `168` = 7 days) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | Seed only | Used once during `npm run seed` to create the administrator account |
| `STORAGE_PROVIDER` | No | `local` (VPS with persistent disk) or `cloudinary` (recommended for serverless/Vercel) |
| `LOCAL_UPLOAD_DIR` | When `local` | Directory for optimized WebP uploads (default `storage/uploads`) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | When `cloudinary` | Cloud CDN storage for uploaded gallery/blog/project photos |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_NOTIFY_EMAIL` | No | Optional email notification on new `/contact` submissions |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `GOOGLE_SITE_VERIFICATION` | No | Optional defaults (can also be set live in `/admin/settings`) |

### Build & Start (VPS / Node.js Host)

```bash
npm ci
npm run build
npm run seed   # run once to create initial admin & default content
npm run start
```

### Deployment Notes

- **VPS (Nginx / Caddy + PM2 / Docker):** Mount `storage/uploads` on a persistent volume and schedule automated daily `mongodump` + uploads directory backups.
- **Serverless (Vercel):** Set `STORAGE_PROVIDER=cloudinary` with Cloudinary credentials so uploaded images persist across deployments, and connect `MONGODB_URI` to MongoDB Atlas.
- **Canonical Domain Redirect:** `www.salmannizam.in` permanently redirects (HTTP 308) to `https://salmannizam.in` via both `next.config.ts` and `src/proxy.ts`. Also configure your DNS/reverse proxy to redirect HTTP → HTTPS.
- **Post-Launch SEO Checklist:**
  1. Verify `https://salmannizam.in` in Google Search Console (paste token in `/admin/settings`).
  2. Submit `https://salmannizam.in/sitemap.xml`.
  3. Validate JSON-LD with Google Rich Results Test.
  4. Add a direct backlink from `https://coderlala.com/our-team/salman-nizam` to `https://salmannizam.in`.
