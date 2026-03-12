# Next.js Authentication System (Cookie + SSR)

## Tech stack

- Next.js App Router + TypeScript
- TailwindCSS
- Server Components + Server Actions
- Cookie-based authentication (HttpOnly)
- SSR protection for protected routes
- Framer Motion animations

## Getting started

Install deps and run dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Demo credentials

- Email: `mhd.salman@example.com`
- Password: `password123`

## Routes

- **`/login`**: Public login page (server component + client form)
- **`/dashboard`**: Protected dashboard (SSR guarded)
- **`/`**: Redirects to `/dashboard` if authenticated, otherwise `/login`

## How auth works (high level)

- **Login**: `app/(public)/login/actions.ts` validates credentials and sets an HttpOnly cookie (`auth_session`).
- **Session read**: Server components read `auth_session` via `cookies()` in `lib/auth.ts`.
- **SSR guard**: `app/(protected)/dashboard/layout.tsx` calls `requireUser()` and redirects to `/login` if missing.
- **Middleware**: `middleware.ts` blocks unauthenticated access to `/dashboard/*` early.

## Dark mode

- Theme is controlled by a cookie (`theme_preference`) and applied server-side in `app/layout.tsx`.
- Toggle is available in the dashboard header.

## Animations

- **Page transitions**: `app/template.tsx`
- **Sidebar collapse + hover**: `components/layout/DashboardShell.tsx`
- **Button loading**: logout button + login button pending state

## Notes

- The hydration warning mentioning `cz-shortcut-listen` is typically caused by a browser extension injecting DOM attributes before React hydrates.
