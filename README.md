# my-agent-builder

A starter for an AI agent builder web app. Right now it has sign-in, a user record in a database, and a library of UI components. The agent-building features themselves are not built yet.

## What works today

- **Sign in and sign up** with [Clerk](https://clerk.com), as a modal on the home page (`app/page.tsx`) and on the pages `/auth/sign-in` and `/auth/sign-up`.
- **Route protection** in `proxy.ts`: only `/` and the two auth pages are public. Every other route needs a signed-in user.
- **User records** in [Convex](https://convex.dev). After sign-in, `app/provider.tsx` calls the `CreateNewUser` mutation (`convex/user.ts`). It looks the user up by email and creates one if none exists, with a starting balance of `token: 50000`. The table is defined in `convex/schema.ts` (`UserTable`: name, email, token, optional subscription).
- **UI components** from shadcn/ui in `components/ui`.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Clerk, Convex.

## Setup

1. Install packages:
   ```bash
   npm install
   ```
2. Create a `.env.local` file (it is git-ignored). The code reads `NEXT_PUBLIC_CONVEX_URL` in `app/ConvexClientProvider.tsx`. Clerk's Next.js package also needs its publishable and secret keys from your Clerk dashboard. Convex fills in its own URL when you run the first command below.
3. In `convex/auth.config.ts`, the Clerk `domain` is set to this project's Clerk instance. If you use your own Clerk app, change it to your Clerk issuer domain.
4. Start Convex and Next.js in two terminals:
   ```bash
   npm run convex   # runs convex dev
   npm run dev      # runs next dev, then open http://localhost:3000
   ```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run convex` | Start the Convex dev backend |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project layout

```
app/          pages, layout, Clerk and Convex providers
components/   shadcn/ui components
convex/       database schema and server functions
hooks/        shared React hooks
lib/          helpers (cn for class names)
proxy.ts      Clerk route protection
```
