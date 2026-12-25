# HealthSync Frontend

HealthSync Frontend is the browser application for a healthcare management platform. It provides role-aware screens for authentication, home/overview information, appointments, consultations and transcription, chat/Aide and email communication, patient management, and doctor/admin dashboard workflows.

The frontend communicates with the HealthSync backend API and uses JWT authentication. Role guards restrict protected pages and features to the appropriate user roles.

## Main Features

- Sign up, login, Google login, logout, and authenticated session handling
- Role-based public and protected routing
- Home overview for supported roles
- Appointment and upcoming-consultation views
- Audio transcription workflows and transcription/task views
- Aide assistant and patient email communication
- Patient create/read/update flows, medical-history actions, and recent-patient views
- Doctor/admin dashboard workflows
- Unauthorized and not-found fallback screens

## Technology Stack

- React 19
- React Router DOM 7
- TypeScript
- Vite
- Tailwind CSS 4 (with Vite integration)

## Architecture

This project follows a **feature-first MVC (Model-View-Controller) architecture**.

Business functionality is organized by feature under `src/features/<feature>/`:

```text
src/features/
  auth/
  appointment/
  chat/
  dashboard/
  home/
  patient/
```

Each feature is divided into:

- `model/`: types, initial/sample data, mappers, and API/service adapters
- `controller/`: React hooks/context containing state, effects, API actions, validation, and role/authorization logic
- `view/`: presentational React components and pages
- `index.ts`: feature public exports

The separation keeps user interface code, application logic/state, and data types or API mappings focused and easier to maintain.

Cross-cutting code is stored outside feature folders:

- `src/routes/`: route configuration and public, protected, and role guards
- `src/constants/`: application copy and shared route/API constants
- `src/shared/api/`: shared HTTP client, endpoints, and storage
- `src/shared/components/`: reusable components such as navigation, modals, cards, and notices
- `src/shared/types/`: types shared across features
- `src/styles/`: global styles and theme resources

The application currently uses role-based route access. For example, the dashboard is restricted to `doctor` and `admin` roles, while home, appointments, and chat have configured role allowlists.

## Prerequisites

- Node.js 20 or newer
- npm or Yarn (the repository declares Yarn 1.22.22)

## Installation

From the repository root:

```powershell
npm install
```

or, if Yarn is installed:

```powershell
yarn install
```

## Environment Configuration

The repository includes a `.env` file for the backend API base URL:

```env
VITE_API_BASE_URL=https://healthsync-backend-2qcw.onrender.com
```

For local development, the Vite server can proxy `/api` and `/health` requests. The proxy target is configured through `VITE_PROXY_TARGET` or defaults to the backend URL above.

Example local override:

```env
VITE_API_BASE_URL=http://localhost:5173
VITE_PROXY_TARGET=https://healthsync-backend-2qcw.onrender.com
```

When `VITE_API_BASE_URL` is a remote URL, requests go directly to that URL. When it is the Vite origin, `/api` and `/health` can be handled through the development proxy. Restart the dev server after changing environment variables.

## Run the Development Server

```powershell
npm run dev
```

or:

```powershell
yarn dev
```

Vite prints the local URL, usually `http://localhost:5173`.

## Build for Production

```powershell
npm run build
```

or:

```powershell
yarn build
```

The build runs the TypeScript compiler and creates production assets in `dist/`.

## Preview the Production Build

```powershell
npm run preview
```

or:

```powershell
yarn preview
```

## Available Scripts

- `npm run dev` or `yarn dev`: start Vite development server
- `npm run build` or `yarn build`: type-check and build production assets
- `npm run preview` or `yarn preview`: serve the production build locally

## Backend/API

The frontend is configured to use the deployed HealthSync backend:

`https://healthsync-backend-2qcw.onrender.com`

API authentication uses a bearer token stored by the frontend. Protected backend operations include patient management, email, and transcription.

For endpoint examples and test requests, see [API_TESTING_GUIDE.txt](API_TESTING_GUIDE.txt).

## Project Structure

```text
src/
  App.tsx                 # Application providers
  main.tsx                # React entry point
  constants/              # Shared constants and text
  features/               # Feature-first MVC modules
  routes/                 # Routing and route guards
  shared/                 # Shared API, components, and types
  styles/                 # Global styles
public/                   # Public static assets
vite.config.ts            # Vite and development proxy configuration
```
