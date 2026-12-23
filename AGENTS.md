# AGENTS.md

## Repo shape

- `frontend/` — React 19 + Vite 8 + TypeScript SPA. Tailwind v4, shadcn (`base-mira`), TanStack Query, Zustand, Clerk, Leaflet.
- `backend/` — Express 5 + Mongoose ESM API. Clerk auth, Cloudinary uploads, Socket.io.
- No root `package.json` or workspace. Run npm commands inside each app; each has its own `package-lock.json` and `node_modules`.
- No tests, test runner, migrations, or codegen. Mongoose models in `backend/models/` are the schema source of truth.
- Design system documented in `DESIGN.md` (colors, typography, theme tokens).

## Commands

```bash
# frontend
cd frontend
npm run dev
npm run lint
npm run build        # tsc -b && vite build

# backend
cd backend
npm run dev          # nodemon index.js
npm start            # node index.js
```

- Verify frontend changes with `npm run lint` then `npm run build`. Backend lacks automated testing.

## Environment and setup

- Backend `.env` keys: `NODE_ENV`, `PORT`, `DB_URI`, `SITE_URL`, `BACKEND_URL`, `CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SIGNING_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
- Frontend `.env` keys: `VITE_API_BASE_URL` (API root including `/api/v1`), `VITE_SOCKET_URL` (backend origin only), `VITE_CLERK_PUBLISHABLE_KEY`.
- `SITE_URL` is the frontend origin: use as CORS origin for both Express and Socket.io.
- Clerk webhooks must be active for user sync (`POST /api/v1/webhook/clerk`): `protectRoute` returns 404 until users exist in Mongo.
- Property create/update requires ≥ 2 images.
- Mongo transactions (`startSession`) require a MongoDB replica set.

## Backend conventions and gotchas

- ESM (`"type": "module"`): relative imports need explicit `.js` extensions.
- Socket.io: `app` and `server` exported from `lib/socket.js`. Do not create extra servers. Socket rooms are Mongo user `_id` strings (`io.to(userId).emit(...)`).
- Clerk webhooks: must be mounted with `express.raw(...)` before `express.json()` for signature verification.
- Route order in `routes/properties.route.js`: `/featured`, `/statuses`, `/me`, and `/pending` must stay above `/:id`.
- Auth: `protectRoute` resolves Bearer token to `req.user`; `requireAdmin` checks `req.user.role === "admin"`.

## Frontend conventions and gotchas

- `@/` maps to `frontend/src`.
- Typescript: `verbatimModuleSyntax`, `erasableSyntaxOnly`, and `noUnused*` enabled. Use `import type`.
- Tailwind v4: No config file. Theme tokens in `src/index.css` under `@theme inline`. Use semantic classes.
- React Compiler is active: avoid manual `useMemo`/`useCallback` unless necessary.
- UI primitives: shadcn `base-mira` built on `@base-ui/react`.
- Paths with spaces: `components/dashboard/add property/`, etc. Quote paths in shell commands.
- Auth/Socket: centralized in `useInitAuth()` (`stores/useAuthStore.ts`) and `lib/socket.ts`.

## Known gaps
- Stripe, proposals, and transaction pages are largely placeholders.
- Real-time chat API exists (`/conversations`), but UI is incomplete.
- Pending listings are visible in public `GET /properties`.
