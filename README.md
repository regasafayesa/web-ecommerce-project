## Storefront (Next.js + Prisma)

Run locally:

```bash
npm install
copy ENV.EXAMPLE .env
npm run prisma:migrate
npm run prisma:generate
npm run db:seed
npm run dev
```

Open `http://localhost:3000`

- Product list on homepage
- Product details at `/products/[slug]`
- Cart at `/cart` (localStorage)
- Place order (guest) from cart → `/order/[id]`
- Admin orders (no auth) at `/admin/orders`

Environment:

- `DATABASE_URL` (SQLite by default): `file:./dev.db`

# Storefront (Next.js + Prisma)

## Prerequisites
- Node.js 18+ (or 20+ recommended)

## Setup
1. Create `.env` in `storefront/`:
   ```
   DATABASE_URL="file:./dev.db"
   ```
2. Install deps:
   ```
   npm install
   ```
3. Apply DB and seed:
   ```
   npm run prisma:migrate
   npm run db:seed
   ```

## Development
```
npm run dev
```
Open http://localhost:3000

## Production build
```
npm run build
npm run start
```

## Notes
- Product data is persisted in SQLite (`dev.db`).
- Cart is client-side using localStorage (MVP). 
  Add Stripe/Auth later as needed.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
