# Anchored in Abundance

Marketing site for `anchoredinabundance.org`, built with Next.js, TypeScript, and Tailwind CSS.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS

## Local Development

From the project directory:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` starts the development server
- `npm run lint` runs ESLint
- `npm run build` creates a production build
- `npm run start` serves the production build

## Notes

- The contact form posts to `app/api/contact/route.ts`.
- Contact delivery is stubbed and currently logs submissions server-side until email or CRM wiring is added.
- Brand assets live under `public/brand` and `public/images`.
