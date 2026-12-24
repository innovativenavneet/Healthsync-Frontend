---
name: feature-first-mvc
description: >-
  Enforces HealthSync Frontend architecture rules: feature-first module layout
  (appointment, dashboard, home, chat, auth, patient), strict MVC separation
  inside every feature, centralized constant text files, global CSS tokens and
  utility classes, role-based public/protected routing, and a hard 150-line
  maximum per source file. Use this skill whenever creating, modifying, or
  refactoring features, components, routes, styles, or API modules.
---

# Feature-First MVC Architecture Skill

Follow these mandatory conventions for every code change in this repository.

## 1. Feature-First Module Layout

Organize business logic by module under `src/features/<feature>/`:

- `src/features/home/` — Home overview, greeting, summary stats, and modal orchestration
- `src/features/dashboard/` — Role-restricted doctor/admin dashboard and workspace operations
- `src/features/appointment/` — Appointments schedule, upcoming consultations, tasks, and audio transcription
- `src/features/chat/` — Chat layer: Aide assistant widget, chat view, and patient email messaging
- `src/features/auth/` — Authentication context, login/signup/Google flows, and account modal
- `src/features/patient/` — Patient creation, details, updates, medical history, and recent patients list

Cross-cutting code lives outside features:

- `src/constants/` — All user-facing constant text, labels, placeholders, error messages, and route paths
- `src/styles/global.css` — Global theme tokens, base resets, and reusable CSS classes
- `src/routes/` — Route configuration, `PublicRoute`, `ProtectedRoute`, `RoleRoute`, and route fallback views
- `src/shared/api/` — HTTP client and endpoint modules
- `src/shared/types/` — Shared TypeScript interfaces and role types
- `src/shared/components/` — Reusable presentational components (`Modal`, `Navbar`, `StatCard`, `ToastNotice`)

## 2. Strict MVC Separation Inside Each Feature

Every feature directory must contain these three layers:

```text
src/features/<feature>/
├── model/        # Types, initial/sample data, pure mappers, and API/service adapters
├── controller/   # Custom hooks (use*Controller.ts) & context handling state, effects, and actions
├── view/         # Pure UI components/pages rendering props and delegating events to controller
└── index.ts      # Barrel exporting public views, hooks, and types for other layers
```

Rules:
- **Models** must not import React JSX or view components.
- **Controllers** hold state, `useEffect`, API calls, validation, and role guards; they expose typed state and handlers.
- **Views** stay focused on layout and presentation; avoid embedding raw `fetch` or API calls directly inside views.

## 3. Hard 150-Line Maximum Per File

- **No source file under `src/` (`.ts`, `.tsx`, `.css`) may exceed 150 lines.**
- Target 40–120 lines per file for readability.
- When a file approaches 130+ lines, split it into smaller cohesive pieces (sub-views, form sections, helper modules, or split constant files).
- Always run the validation script before finishing:

```powershell
powershell -ExecutionPolicy Bypass -File .agents/skills/feature-first-mvc/scripts/check-line-limits.ps1
```

## 4. Constants & Copy Management

- Never hardcode user-facing copy, headings, button labels, placeholders, error messages, or route paths directly inside JSX or controllers.
- Store all constant text in `src/constants/` (split into focused files such as `app.constants.ts`, `auth.constants.ts`, `home.constants.ts`, `patient.constants.ts`, `appointment.constants.ts`, `chat.constants.ts`, `dashboard.constants.ts`, `api.constants.ts`, `routes.constants.ts`) and re-export from `src/constants/index.ts`.

## 5. Global CSS

- Define color tokens, typography variables, base element styles, and shared component classes (`btn-*`, `input-field`, `card-surface`, `alert-*`, `badge-role`, etc.) in `src/styles/global.css`.
- Import `src/styles/global.css` once in `src/main.tsx`.
- Reuse global CSS classes instead of duplicating long Tailwind utility strings across forms, buttons, alerts, and cards.

## 6. Role-Based Public & Protected Routing

- Define route paths and allowed roles in `src/constants/routes.constants.ts`.
- Wrap unauthenticated routes (e.g., `/login`) with `PublicRoute` so signed-in users are redirected to their role's home route.
- Wrap authenticated routes (`/home`, `/appointments`, `/chat`, `/dashboard`) with `ProtectedRoute` so unauthenticated users are redirected to `/login`.
- Wrap role-restricted routes (e.g., `/dashboard` for `doctor` and `admin`) with `RoleRoute` and redirect unauthorized users to `/unauthorized`.
- Enforce role checks inside controllers before executing privileged actions (patient CRUD, sending email, audio transcription).

## 7. Verification Checklist

1. Run `npm run build` (`tsc && vite build`) with zero TypeScript or bundler errors.
2. Run `.agents/skills/feature-first-mvc/scripts/check-line-limits.ps1` and confirm every file under `src/` is `<= 150` lines.
3. Verify each feature module contains `model/`, `controller/`, and `view/` directories.
4. Confirm no unauthenticated access to protected routes and no patient access to `/dashboard`.
