# Safwan Portfolio Frontend

React and Vite single-page application for Safwan Ahmad’s public portfolio. It renders portfolio pages, reads content from the companion REST API, and submits contact messages to that API.

This describes the implementation currently in this repository. See [FRONTEND_DOCUMENTATION.md](./FRONTEND_DOCUMENTATION.md) for detailed architecture, API contracts, and operational notes.

## Features

- Home, About, Services, Projects, Experience, Skills, Education, Certifications, Blog, and Contact pages.
- Service, project, and article detail routes.
- Backend-backed project/blog search and filters.
- Contact form with client-side validation, honeypot field, status feedback, and email fallback.
- Dark/light theme saved in browser storage; first visit follows system preference.
- Lazy-loaded routes, page transitions, responsive layouts, and reduced-motion support.
- Reusable UI, layout, animation, and content components.

This is a public portfolio site. There is no login, protected route, account, or admin UI.

## Technology

| Area             | Implementation                                    |
| ---------------- | ------------------------------------------------- |
| UI               | React 18, JSX                                     |
| Build/dev server | Vite 5                                            |
| Routing          | React Router 6                                    |
| Animation        | Framer Motion                                     |
| Icons            | lucide-react, react-icons                         |
| Styling          | CSS Modules, global CSS, CSS custom properties    |
| HTTP             | Native browser `fetch` behind a shared API client |
| Hosting          | Vercel static deployment and SPA rewrite          |

The frontend does not use Redux, Axios, Tailwind, server-side rendering, or a frontend database. State uses React state and context.

## Architecture and folders

```text
frontend/
├── public/                 Static files served as-is (currently empty)
├── src/
│   ├── app/                App shell and theme context
│   ├── assets/              Imported images and project artwork
│   ├── components/
│   │   ├── animation/       Motion wrappers and transition variants
│   │   ├── common/          Reusable cards, content, and status UI
│   │   ├── layout/          Navbar, footer, sections, navigation helpers
│   │   └── ui/              Inputs, buttons, cards, modal, icons
│   ├── config/              Public contact information
│   ├── features/            Page features and their sections
│   ├── hooks/               API, theme, and reduced-motion hooks
│   ├── routes/              Route table and not-found page
│   ├── services/api/        Shared API client and endpoint modules
│   └── styles/              Global styles and design tokens
├── index.html               Static metadata and early theme setup
├── vite.config.js           Dev proxy, server, and build settings
├── vercel.json              SPA fallback, headers, asset cache policy
└── package.json             Frontend scripts and dependencies
```

Feature folders are `home`, `about`, `services`, `projects`, `experience`, `skills`, `education`, `certifications`, `blog`, and `contact`. Feature sections and CSS Modules live alongside page components.

## Prerequisites and setup

- Node.js **24.x** and npm.
- Access to the companion backend for API-driven content and contact submissions.

From this directory:

```bash
npm install
npm run dev
```

Vite serves the app at [http://localhost:5173](http://localhost:5173). During development, `/api/*` is proxied to `http://127.0.0.1:5000`; start the backend there too.

## Environment configuration

| Variable            | Purpose                                                                  | Default   | Example                          |
| ------------------- | ------------------------------------------------------------------------ | --------- | -------------------------------- |
| `VITE_API_BASE_URL` | Backend API base URL; endpoint modules append paths such as `/projects`. | `/api/v1` | `https://api.example.com/api/v1` |

The default relative path uses the Vite proxy. For a different local API, create `.env.local`:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

For production, use the backend HTTPS origin plus `/api/v1`, without a trailing slash, then redeploy. Vite embeds `VITE_*` values in browser JavaScript: they are public configuration, never secrets. Do not put SMTP passwords or private API keys in the frontend.

## Commands

Run from the frontend directory:

| Command           | Description                                                                      |
| ----------------- | -------------------------------------------------------------------------------- |
| `npm run dev`     | Start Vite on port 5173.                                                         |
| `npm run build`   | Build production assets into `dist/`.                                            |
| `npm run preview` | Preview a build locally on port 4173.                                            |
| `npm run lint`    | Run ESLint with zero warnings allowed.                                           |
| `npm run format`  | Format JS/JSX/CSS/Markdown under `src/`; it does not format root Markdown files. |

This package has no frontend test script or frontend test suite.

## Routes and API overview

The app uses client-side React Router. Vercel’s rewrite serves the SPA entry for direct visits and refreshes.

| Browser route     | Page           | API requests (relative to `/api/v1`) |
| ----------------- | -------------- | ------------------------------------ |
| `/`               | Home           | `GET /portfolio`                     |
| `/about`          | About          | `GET /about`                         |
| `/services`       | Services       | `GET /services`                      |
| `/services/:slug` | Service detail | `GET /services/:slug`                |
| `/projects`       | Projects       | `GET /projects?category=&search=`    |
| `/projects/:slug` | Project detail | `GET /projects/:slug`                |
| `/experience`     | Experience     | `GET /experience`                    |
| `/skills`         | Skills         | `GET /skills`                        |
| `/education`      | Education      | `GET /education`                     |
| `/certifications` | Certifications | `GET /certifications`                |
| `/blog`           | Blog listing   | `GET /blogs?category=&search=`       |
| `/blog/:slug`     | Article        | `GET /blogs/:slug`                   |
| `/contact`        | Contact        | `POST /contact`                      |

Category and search values are optional. “All Projects” and “All Posts” are omitted. Pagination is not exposed. Detailed request/response contracts are in [FRONTEND_DOCUMENTATION.md](./FRONTEND_DOCUMENTATION.md#api-integration).

## Data, errors, and authentication

Feature API modules call the shared `fetch` client. Network failures and non-2xx responses become `ApiClientError` instances. The `useApi` hook manages loading, data, error, and retry state; pages display their own loading, empty, and error UI.

Successful API responses use `{ success, data, message, meta }`; the frontend unwraps `data` when present. There is no login or authorization: the app sends no JWT, session cookie, or authorization header. The backend must validate contact requests and enforce its own abuse controls.

## Deployment to Vercel

The frontend is a static Vite build; deploy the REST API separately.

1. In the workspace’s split-project setup, set Vercel’s frontend root directory to `frontend`. If this is a standalone repository, set the root to `.`.
2. Use the Vite preset, build command `npm run build`, output directory `dist`, and Node.js `24.x` for install/build.
3. Set Production `VITE_API_BASE_URL=https://<backend-domain>/api/v1`.
4. Allow the exact frontend origin in backend CORS configuration.
5. Redeploy after changing environment variables.

[vercel.json](./vercel.json) rewrites app paths to `/index.html`, sets browser security headers, and applies a one-year immutable cache policy to `/assets/*`. No frontend server process runs after deployment.

## Security and accessibility

- Browser bundles and `VITE_*` values are public. Store credentials only in the backend.
- Client-side validation is for usability, not a security boundary. The backend must validate and rate-limit submissions.
- Configured headers include `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`. No Content Security Policy is configured in `vercel.json`.
- Theme and saved-article preferences use browser `localStorage`, not a server session.
- Technology logos load from the Simple Icons CDN.
- Source includes form labels, focus styles, status announcements, mobile-menu keyboard handling, and reduced-motion behavior. This is not a formal accessibility audit.

## Known gaps

- Home links to `/resume.pdf`, but `public/resume.pdf` is absent. Add the asset or update/remove the link.
- Newsletter submission only displays a local “sign-up will open soon” message; no subscription is stored or sent.
- `src/main.jsx` displays runtime error details and available stack traces in a full-screen overlay in all builds. Gate diagnostics to development and use a safe production error UI.
- Title and description metadata are static in `index.html`; there is no per-route metadata.
- No frontend tests are configured.
- Vercel headers do not include a Content Security Policy.

## Troubleshooting

| Symptom                                        | Check                                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Production requests target the frontend domain | Set Production `VITE_API_BASE_URL` to the API origin ending in `/api/v1`, then redeploy.                      |
| Browser shows a CORS error                     | Allow the exact frontend origin in backend CORS configuration.                                                |
| Local API calls fail                           | Confirm the API listens on `127.0.0.1:5000`, or set the local API base; restart Vite after env changes.       |
| Refresh on a nested route returns 404          | Confirm Vercel uses this folder’s `vercel.json` and `dist` output.                                            |
| Contact submission fails                       | Inspect the Network response and backend logs/configuration; use the direct email fallback shown by the form. |
| Resume link returns 404                        | The PDF is absent from `public/`.                                                                             |
| Theme does not persist                         | Browser storage may be disabled; theme still works for the current session.                                   |

See [FRONTEND_DOCUMENTATION.md](./FRONTEND_DOCUMENTATION.md) for implementation-level guidance.
