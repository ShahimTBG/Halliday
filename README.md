# Halliday Systems — Landing Page

AI voice receptionists for restaurants. Marketing site built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- **Next.js 15** (App Router, React 18)
- **TypeScript**
- **Tailwind CSS** with CSS-variable-based theming (light/dark)
- **Framer Motion** for scroll and in-view animations
- **Lucide React** for icons
- **next-themes** for dark mode

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Composes all landing page sections
  globals.css         Tailwind layers, CSS variables, theme tokens
  sitemap.ts          Sitemap route
components/
  Navbar.tsx           Sticky nav with mobile menu + theme toggle
  Hero.tsx              Hero section with headline, CTAs, stats
  PhoneMockup.tsx        Animated call transcript mockup
  TrustedWorkflow.tsx    Animated integration flow diagram
  FeaturesGrid.tsx        6-feature hover grid
  ComparisonTable.tsx      Halliday vs. status quo table
  HowItWorks.tsx            3-step onboarding cards
  Integrations.tsx           POS / delivery platform grid
  ContactForm.tsx             Early access request form
  Footer.tsx
  ThemeProvider.tsx / ThemeToggle.tsx
public/
  favicon.svg, robots.txt
```

## Customizing

- **Copy**: all copy lives directly in each component — no CMS wiring required.
- **Colors**: brand tokens are defined in `tailwind.config.ts` (`accent`) and `app/globals.css` (`--background`, `--foreground`, `--surface`, `--border`, `--muted` as HSL triplets, swapped per `.dark`).
- **OG image**: replace `public/og-image.png` (referenced in `app/layout.tsx` metadata) with a real 1200×630 image before shipping.

## Contact form emails (Resend)

`components/ContactForm.tsx` posts to `app/api/contact/route.ts`, which emails every submission to **shahim.panjwani@gmail.com** using [Resend](https://resend.com).

1. Sign up at [resend.com](https://resend.com) (free tier is plenty for this).
2. Create an API key from the Resend dashboard.
3. Copy `.env.local.example` to `.env.local` and paste your key in:
   ```
   RESEND_API_KEY=re_your_actual_key
   ```
4. Restart `npm run dev` after adding the key.

By default, emails send from Resend's shared `onboarding@resend.dev` address, which works immediately with no extra setup — replies go to the submitter's email automatically. Once you verify your own domain in Resend (Domains → Add Domain, then add the DNS records they give you), update `FROM_EMAIL` in `app/api/contact/route.ts` to something like `Halliday Systems <hello@yourdomain.com>` for a more professional sender.

**Important:** `RESEND_API_KEY` must also be set in your production environment (see DigitalOcean section below) — it won't work from `.env.local` alone once deployed.

## Deploying to DigitalOcean

The simplest path is **DigitalOcean App Platform**, which builds and deploys directly from a Git repository — similar to Vercel.

### 1. Push this project to GitHub

```bash
cd halliday-systems
git init
git add .
git commit -m "Initial commit"
```

Create a new repository on GitHub, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/halliday-systems.git
git branch -M main
git push -u origin main
```

### 2. Create the App Platform app

1. Go to the [DigitalOcean control panel](https://cloud.digitalocean.com/apps) → **Create App**.
2. Choose **GitHub** as the source and select your `halliday-systems` repo.
3. DigitalOcean will auto-detect Next.js. Confirm:
   - **Build command:** `npm run build`
   - **Run command:** `npm run start`
   - **HTTP port:** `3000`
4. Under **Environment Variables**, add:
   - `RESEND_API_KEY` = your Resend API key (mark it "Encrypted")
5. Choose a plan — the smallest "Basic" instance is enough to start.
6. Click **Create Resources**. DigitalOcean will build and deploy automatically; you'll get a `*.ondigitalocean.app` URL.

### 3. Connect your domain (optional)

In the app's **Settings → Domains**, add your domain and follow the DNS instructions (usually a `CNAME` record pointing at the app). DigitalOcean provisions HTTPS automatically.

### Alternative: a Droplet (manual VM)

If you'd rather run this on a plain Ubuntu Droplet instead of App Platform:

```bash
# On the Droplet
sudo apt update && sudo apt install -y nodejs npm nginx
git clone https://github.com/YOUR_USERNAME/halliday-systems.git
cd halliday-systems
npm install
npm run build
npm install -g pm2
RESEND_API_KEY=re_your_key pm2 start npm --name halliday -- start
pm2 save
pm2 startup
```

Then configure Nginx as a reverse proxy from port 80/443 to `localhost:3000`, and use `certbot` for a free HTTPS certificate. This route requires more manual maintenance (OS updates, process monitoring, SSL renewal) — App Platform is recommended unless you specifically want droplet-level control.

## Accessibility

- Semantic landmarks (`header`, `main`, `footer`)
- Visible focus states (`focus-ring` utility) on all interactive elements
- Sufficient color contrast in both light and dark themes
- Reduced-motion-friendly animation durations (all under ~0.8s, no essential content gated behind motion)
