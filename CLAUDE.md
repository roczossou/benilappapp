# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BeniLab is a full-stack web application for a training/service company based in Benin. It has two parts:

- **`back/benil/`** — Django REST Framework API (Python)
- **`benilab/`** — React 19 + Vite admin and public-facing SPA (JavaScript)

---

## Backend (Django)

### Setup & Run

```bash
cd back/benil
pip install -r ../requiremens.txt   # note: typo in filename is intentional
python manage.py migrate
python manage.py runserver          # starts on http://localhost:8000
```

### Django Apps

| App | Purpose |
|---|---|
| `accounts` | Custom `User` model (email as USERNAME_FIELD), JWT auth |
| `blog` | Articles, categories, tags |
| `formations` | Training courses + `Inscription` (enrollments) |
| `programmes` | Programmes (linked to formations) |
| `projets` | Portfolio projects |
| `services` | Company services with `Caracteristique` sub-items |
| `pages` | Static content: pages, partners, poles (expertise areas) |
| `contact` | Messages, Devis (quotes), Newsletter subscriptions |

### API URL pattern

All API routes are prefixed with `/api/`. Each app exposes two route groups:
- **Public** (read-only or open): e.g. `GET /api/blog/articles/`
- **Admin** (write, requires `is_superuser`): e.g. `/api/blog/admin/articles/`

### Auth

JWT via `djangorestframework_simplejwt`. Tokens: access (1 day), refresh (7 days).
- Login: `POST /api/auth/login/`
- Refresh: `POST /api/auth/refresh/`
- Default permission: `IsAuthenticated`. Public endpoints override this individually.

### Permissions (`benil/permissions.py`)

- `IsAdminOrReadOnly` — public reads, writes require `is_superuser`
- `IsAdminRole` — all methods require `is_superuser`
- `IsOwnerOrAdmin` — object-level: owner (`obj.user` or `obj.author`) or superuser

### Run tests

```bash
cd back/benil
python manage.py test
```

### Custom management commands

```bash
python manage.py import_poles          # imports expertise poles
python manage.py load_livret_fixtures  # loads livret fixtures
```

---

## Frontend (React)

### Setup & Run

```bash
cd benilab
npm install
npm run dev      # starts on http://localhost:5173
npm run build
npm run lint
```

API base URL is set in `benilab/.env`:
```
VITE_API_URL=http://localhost:8000/api
```

### Architecture

**Two distinct UIs share one SPA:**

1. **Front-office** (`/`) — public-facing pages under `MainLayout`. Routes: home, services, formations, projets, blog, contact, devis, a-propos, poles.
2. **Back-office** (`/admin`) — admin dashboard under `AdminLayout`, protected by `PrivateRoute` (requires `is_staff` or `role === 'admin'`).

**Routing** is in `src/App.jsx` using React Router v7 `createBrowserRouter`.

### State & Data Fetching

- **Auth state**: Zustand store (`src/stores/authStore.jsx`) with `persist` middleware — stored under `auth-storage` in localStorage.
- **Server state**: TanStack Query v5, wrapped in two thin hooks:
  - `useApiQuery(key, fetchFn, options)` — wrapper for `useQuery`
  - `useApiMutation(mutationFn, options)` — wrapper for `useMutation`, auto-shows toasts and invalidates query keys
- **HTTP client**: Axios instance (`src/services/api.js`) with auto-attach of `Bearer` token from localStorage and silent JWT refresh on 401.
- **All API calls** are organized in `src/services/endpoints.js` as grouped objects (`blogApi`, `formationApi`, `projetApi`, `serviceApi`, `pageApi`, `contactApi`, `userApi`, `authApi`).

### Styling

Tailwind CSS v4 (via `@tailwindcss/vite` plugin). Custom theme in `src/styles/styles.css`:
- **Colors**: `primary` (#2D9BD2), `secondary` (#28BD5F), `accent` (#F97015)
- **Dark background**: `#0B1119` (body), `#121A26` (cards), `#243042` (borders)
- **Reusable classes**: `.card`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.input`, `.label`, `.sidebar-link`, `.sidebar-link-active`, `.sidebar-link-inactive`

### Common Components (`src/components/Common/`)

- `Modal` — overlay modal with `size` prop (sm/md/lg/xl)
- `DataTable` — reusable table with search/pagination
- `ConfirmDialog` — delete confirmation modal
- `LoadingSpinner` — loading state indicator
- `SimpleMarkdownEditor` — basic markdown textarea editor

### Admin page pattern

Each admin resource follows the same structure: a `*List` page (table + CRUD modals) and an `*Edit` page (form). Edit pages handle both create (`/new`) and update (`/:id/edit`) via the same component, checking for presence of `id` param.
