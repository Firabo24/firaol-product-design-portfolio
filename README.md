# Firaol Worku — Product & Technology Portfolio

An independent Next.js portfolio focused on product thinking, digital health, AI prototyping, and practical software engineering.

## Featured work

### Jano Health
A healthcare infrastructure prototype exploring patient identity, continuity of records, interrupted-connectivity workflows, synchronization, and governed decision support.

The included product walkthrough is an interactive portfolio demonstration. It uses synthetic/demo information and local UI state. It is **not** a live clinical service, does not connect to hospital systems or Fayda, and must not be used for patient care.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Keep the framework preset as **Next.js**.
3. Use the default build command, `npm run build`.
4. No environment variables are required for this portfolio.
5. Deploy.

## Project structure

- `app/page.tsx` — portfolio homepage
- `app/work/jano-health/page.tsx` — full Jano Health product case study
- `app/components/sections/ProductPrototype.tsx` — interactive synthetic-data prototype walkthrough
- `public/images/jano-primary-dark.svg` — approved Jano Health identity asset

## Accuracy and scope

This portfolio describes prototype work and current product direction. It does not represent Jano Health as a deployed hospital product, live national-ID integration, clinically validated decision-support system, or production AI service.
