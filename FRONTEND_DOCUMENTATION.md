# Frontend Technical Documentation

## 1. Purpose and scope

This document describes the frontend implementation: React application structure, routes, browser state, API integration, Vercel configuration, and current limitations.

The frontend is a browser-rendered single-page application. It does not implement API endpoints, database models, authentication, authorization, JWT handling, or server-side sessions. The companion backend owns data delivery, contact validation, CORS, rate limiting, and email delivery.

For installation and common commands, see [README.md](./README.md).

## 2. System architecture

### 2.1 Runtime topology

```text
Browser
  ├─ downloads Vite-built HTML, JavaScript, CSS, and assets from Vercel
  ├─ React Router resolves the pathname
  ├─ feature page calls a src/services/api module
  └─ shared fetch client calls VITE_API_BASE_URL + endpoint
       └─ separate Express API deployment under /api/v1
            └─ JSON response returned to the browser
```

Vite compiles JSX and CSS Modules into static assets in `dist/`. Vercel serves these assets; no persistent frontend Node server runs in production. The API must be reachable from visitors’ browsers over HTTPS and allow the frontend origin through backend CORS configuration.

### 2.2 Startup and render flow

1. Vercel serves `index.html`. An inline script reads `localStorage["theme"]`; without a valid saved value, it uses system color-scheme preference and falls back to dark.
2. `src/main.jsx` imports global styles, installs global `error` and `unhandledrejection` listeners, and mounts React under `React.StrictMode`.
3. `src/app/App.jsx` creates `BrowserRouter`, wraps the app in `ThemeProvider`, and renders the persistent shell.
4. The shell renders `ScrollToTop`, `Navbar`, the route tree, and `Footer`.
5. `src/routes/AppRoutes.jsx` lazy-loads the selected page, displays a loading fallback while its chunk loads, and wraps navigation in Framer Motion transitions.
6. A data-backed page calls a feature API function. The shared client issues the request; the page renders loading, success, empty, or error/retry UI.

### 2.3 State boundaries

- **Theme:** React context plus root `data-theme`; persisted as `localStorage["theme"]`.
- **API data:** Local React state managed by `useApi`; not persisted.
- **Filters/form:** Component state. Project search is debounced 300 ms. Blog category/search initialize from URL query parameters.
- **Saved articles:** `localStorage["saved-blog:<slug>"]`.
- No Redux store, shared server-state cache, session state, or cross-tab synchronization is configured.

## 3. Folder and module map

| Path                            | Responsibility                                                                           |
| ------------------------------- | ---------------------------------------------------------------------------------------- |
| `index.html`                    | Static title/description, viewport/theme color, early theme initialization, mount point. |
| `src/main.jsx`                  | Global CSS entry, React root, runtime-error listeners.                                   |
| `src/app/App.jsx`               | Router, theme provider, persistent shell.                                                |
| `src/app/ThemeContext.jsx`      | Dark/light state and storage persistence.                                                |
| `src/routes/AppRoutes.jsx`      | Route table, lazy imports, suspense fallback, transitions.                               |
| `src/routes/NotFoundPage.jsx`   | Catch-all route UI.                                                                      |
| `src/features/<feature>/`       | Page components and feature-specific sections/styles.                                    |
| `src/components/ui/`            | Reusable controls: buttons, fields, cards, modal, technology icons.                      |
| `src/components/common/`        | Shared cards, timeline, social links, loading/error/empty states.                        |
| `src/components/layout/`        | Navigation, footer, sections, breadcrumbs, scroll helpers.                               |
| `src/components/animation/`     | Framer Motion wrappers and variants.                                                     |
| `src/hooks/useApi.js`           | Loading/data/error/retry lifecycle.                                                      |
| `src/hooks/useTheme.js`         | Validated access to theme context.                                                       |
| `src/hooks/useReducedMotion.js` | Observes the reduced-motion media query.                                                 |
| `src/services/api/client.js`    | Shared `fetch` transport and `ApiClientError`.                                           |
| `src/services/api/*Api.js`      | Feature-oriented endpoint functions.                                                     |
| `src/config/contact.js`         | Public contact email constant.                                                           |
| `src/styles/tokens.css`         | CSS custom properties and theme tokens.                                                  |
| `src/styles/global.css`         | Global styles and reduced-motion rules.                                                  |
| `src/assets/`                   | Images bundled by Vite, including hero/project artwork.                                  |
| `public/`                       | Files copied unchanged to build output; currently empty.                                 |
| `vite.config.js`                | Dev proxy, local server, preview, build options.                                         |
| `vercel.json`                   | SPA rewrite, response headers, asset cache control.                                      |
| `package.json`                  | Dependencies and frontend commands.                                                      |

Feature folders are `home`, `about`, `services`, `projects`, `experience`, `skills`, `education`, `certifications`, `blog`, and `contact`. Sections commonly pair JSX with a CSS Module.

### Dependencies

Runtime dependencies declared by `package.json`:

| Package              | Declared range | Role                                   |
| -------------------- | -------------- | -------------------------------------- |
| `react`, `react-dom` | `^18.3.1`      | UI runtime and browser rendering.      |
| `react-router-dom`   | `^6.28.0`      | Client-side routing.                   |
| `framer-motion`      | `^13.2.0`      | Page transitions and component motion. |
| `lucide-react`       | `^1.45.0`      | UI icon components.                    |
| `react-icons`        | `^5.7.0`       | Brand and technology icons.            |

Build and development dependencies:

| Package                       | Declared range | Role                                    |
| ----------------------------- | -------------- | --------------------------------------- |
| `vite`                        | `^5.4.11`      | Dev server and production bundler.      |
| `@vitejs/plugin-react`        | `^4.3.4`       | React JSX/refresh integration for Vite. |
| `eslint`                      | `^8.57.1`      | Static linting.                         |
| `eslint-plugin-jsx-a11y`      | `^6.10.2`      | JSX accessibility lint rules.           |
| `eslint-plugin-react`         | `^7.37.2`      | React lint rules.                       |
| `eslint-plugin-react-hooks`   | `^4.6.2`       | Hook lint rules.                        |
| `eslint-plugin-react-refresh` | `^0.4.14`      | Fast Refresh lint rules.                |
| `prettier`                    | `^3.4.1`       | Source formatting.                      |

## 4. Routes and page behavior

Routes are declared in `src/routes/AppRoutes.jsx`; pages are imported with `React.lazy`.

| Browser path      | Feature        | Data/API behavior                                              |
| ----------------- | -------------- | -------------------------------------------------------------- |
| `/`               | Home           | Uses optimized `GET /portfolio` payload for homepage sections. |
| `/about`          | About          | Loads `GET /about`.                                            |
| `/services`       | Services       | Loads `GET /services`.                                         |
| `/services/:slug` | Service detail | Loads `GET /services/:slug`.                                   |
| `/projects`       | Projects       | Loads `GET /projects` with optional category/search.           |
| `/projects/:slug` | Project detail | Loads `GET /projects/:slug`.                                   |
| `/experience`     | Experience     | Loads `GET /experience`.                                       |
| `/skills`         | Skills         | Loads `GET /skills`; category filter is client-side.           |
| `/education`      | Education      | Loads `GET /education`.                                        |
| `/certifications` | Certifications | Loads `GET /certifications`.                                   |
| `/blog`           | Blog listing   | Loads `GET /blogs` with optional category/search.              |
| `/blog/:slug`     | Article        | Loads `GET /blogs/:slug`.                                      |
| `/contact`        | Contact        | Static details; form uses `POST /contact`.                     |
| `*`               | Not found      | Renders `NotFoundPage`; no API request.                        |

The separate `PlaceholderPage` exists but is not mounted in this route table. No route authorization is implemented.

### Feature behavior

- **Home:** One portfolio request supplies data reused in homepage sections.
- **Projects:** Category/search go to the API. Search is debounced 300 ms. “All Projects” is omitted from requests.
- **Blog:** Category/search go to the API. Initial state reads URL query parameters. “All Posts” is omitted. The page displays a small selection of recent posts; no pagination control exists.
- **Article:** Reading progress, observed-heading table of contents, reading time, local bookmark state, and share actions. Uses native share where available and clipboard fallback where supported.
- **Contact:** Email, phone, location, and social links are hard-coded. The form submits to the backend; it does not send email directly.
- **Newsletter:** Placeholder only. A non-empty email shows a local message; no request or subscription persistence occurs.

## 5. API integration

### 5.1 Base URL and development proxy

`src/services/api/client.js` defines:

```js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/v1";
```

If unset, requests use relative `/api/v1`. `vite.config.js` proxies `/api` to `http://127.0.0.1:5000` in development. This proxy is not part of production hosting.

For separate production domains:

```dotenv
VITE_API_BASE_URL=https://api.example.com/api/v1
```

The client appends endpoint paths beginning with `/`; configure the base without a trailing slash. Vite embeds it at build time, so changing it requires a new deployment.

### 5.2 Environment variable inventory

| Variable            | Required when                                                                           | Purpose                                                 | Exposure                              |
| ------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------- |
| `VITE_API_BASE_URL` | API is not served at same-origin `/api/v1` (normally true in split production hosting). | Base API URL including `/api/v1`; default is `/api/v1`. | Public; compiled into browser assets. |

No other `VITE_*` variable is read by the frontend source. Never store SMTP, database, or private credentials in frontend configuration.

### 5.3 Endpoint inventory

Paths are relative to the API base; the companion backend mounts them under `/api/v1`. Every endpoint is public and the frontend sends no authentication material.

| Method | API path          | Parameters                    | Body                 | Consumer                                 |
| ------ | ----------------- | ----------------------------- | -------------------- | ---------------------------------------- |
| GET    | `/portfolio`      | None                          | None                 | Home overview.                           |
| GET    | `/about`          | None                          | None                 | About page.                              |
| GET    | `/services`       | None                          | None                 | Services page.                           |
| GET    | `/services/:slug` | Required slug path parameter  | None                 | Service detail.                          |
| GET    | `/projects`       | Optional `category`, `search` | None                 | Project listing; “All Projects” omitted. |
| GET    | `/projects/:slug` | Required slug path parameter  | None                 | Project detail.                          |
| GET    | `/experience`     | None                          | None                 | Experience page.                         |
| GET    | `/skills`         | None                          | None                 | Skills page.                             |
| GET    | `/education`      | None                          | None                 | Education page.                          |
| GET    | `/certifications` | None                          | None                 | Certifications page.                     |
| GET    | `/blogs`          | Optional `category`, `search` | None                 | Blog listing; “All Posts” omitted.       |
| GET    | `/blogs/:slug`    | Required URL-encoded slug     | None                 | Article.                                 |
| POST   | `/contact`        | None                          | Contact object below | Contact form.                            |

No pagination, ordering, or auth parameters are exposed. Project/blog query values use `URLSearchParams`; blog slugs use `encodeURIComponent`. Project and service slug helpers interpolate the slug directly.

### 5.4 Contact request and response

The frontend sends JSON to `POST /contact`:

```json
{
  "name": "Example Visitor",
  "email": "visitor@example.com",
  "subject": "Project inquiry",
  "message": "I would like to discuss a project.",
  "website": ""
}
```

The UI checks name length ≥ 2, a basic email pattern, subject length ≥ 3, and message length ≥ 10. Input maxima are 100, 254, 120, and 5000 characters. The hidden `website` honeypot is empty during normal use. These checks are for feedback; the backend validates authoritatively and handles honeypot/email behavior.

A normal successful backend submission returns HTTP 201:

```json
{
  "success": true,
  "data": { "submitted": true },
  "message": "Thanks for reaching out. I’ll get back to you soon.",
  "meta": {}
}
```

The message may differ for honeypot submissions; the UI displays the server’s message when supplied.

### 5.5 Response and error handling

Successful API responses follow this contract:

```text
{
  success: boolean,
  data: endpoint-specific payload,
  message: string,
  meta: object
}
```

`useApi` unwraps `response.data` when present; otherwise it passes the payload through. Typical API errors use `success: false`, `message`, and `errors`; validation items include `field` and `message`.

The shared client:

1. Calls browser `fetch` with JSON content type and configured method/body.
2. Converts network failures to `ApiClientError` with status `0` and a connection message.
3. Attempts JSON parsing; a non-JSON response leaves the payload empty.
4. For non-2xx results, throws `ApiClientError` with server message where available, status, and `errors`.
5. Returns parsed payload for successful responses.

Pages render loading/error states and retry controls. Contact errors retain entered fields, show an error, and provide a `mailto:` fallback.

**Lifecycle limitation:** `useApi` avoids state updates after unmount, but does not abort requests or reject stale results after dependencies change. Fast filter/slug changes can let an older response overwrite a newer one. Consider `AbortController` or a request-sequence guard if needed.

### 5.6 Authentication and authorization

No frontend authentication is implemented: no login/register pages, JWT/token parsing, cookies, session or refresh workflow, authorization headers, protected routes, or RBAC.

Portfolio reads and contact submission are public. The backend must independently enforce validation and abuse controls; hiding a UI control does not protect an API.

## 6. UI, styling, and accessibility

### 6.1 Styling and icons

Components use CSS Modules. `tokens.css` provides CSS custom properties/theme tokens; `global.css` provides global styles and reduced-motion rules. Icons use `lucide-react` and `react-icons`.

Technology logos load from `https://cdn.simpleicons.org` in relevant components and depend on that CDN at runtime.

### 6.2 Theme and motion

The inline script in `index.html` sets `data-theme` before React mounts. Priority is saved theme, OS preference, then dark. `ThemeProvider` synchronizes React state with the HTML attribute and tolerates unavailable `localStorage`.

`useReducedMotion` observes `prefers-reduced-motion`; shared wrappers and CSS honor it. New animation code should preserve that behavior.

### 6.3 Accessibility mechanisms

Source includes labeled form controls, focus-visible styling, status announcements, accessible names for icon buttons, Escape handling for the mobile menu, and reduced-motion support. These mechanisms are not a formal accessibility audit.

## 7. Middleware and request flow

There is no frontend Express middleware. Navigation and API requests pass through:

1. **Vercel static hosting:** serves build files and applies configured rewrites/headers.
2. **React Router:** matches path and renders a lazy page.
3. **Feature page/hook:** calls the endpoint module and manages UI state.
4. **API module:** builds path and optional query parameters.
5. **Shared client:** performs fetch and normalizes network/HTTP failures.
6. **Browser CORS enforcement:** follows backend response headers for cross-origin calls.
7. **Separate backend middleware/controllers:** process requests outside this frontend repository.

The Vite proxy only affects local development.

## 8. Vercel and production configuration

### 8.1 Build and hosting

- Build command: `npm run build`; output: `dist`.
- Node `24.x` is declared for install/build tooling.
- Vite source maps are disabled.
- `vercel.json` rewrites `/(.*)` to `/index.html` for client routes.
- No frontend serverless function or long-running server is configured.

Use Root Directory `frontend` for the enclosing monorepo deployment; use `.` if this directory is the repository root. Keep install/build settings consistent with the repo’s lockfile/workspace layout.

### 8.2 Headers and cache

The Vercel configuration applies these headers:

| Header                   | Value                                      |
| ------------------------ | ------------------------------------------ |
| `X-Content-Type-Options` | `nosniff`                                  |
| `X-Frame-Options`        | `DENY`                                     |
| `Referrer-Policy`        | `strict-origin-when-cross-origin`          |
| `Permissions-Policy`     | `camera=(), microphone=(), geolocation=()` |

For `/assets/*`, it sets `Cache-Control: public, max-age=31536000, immutable`, matching fingerprinted Vite assets. No Content Security Policy is defined in `vercel.json`.

### 8.3 Cross-origin production integration

For separate frontend/API origins:

1. Set Production `VITE_API_BASE_URL` to `https://<api-origin>/api/v1`.
2. Allow the exact frontend origin in backend CORS configuration.
3. Redeploy frontend after changing the variable; Vite values are built into assets.
4. Verify requests in the browser Network panel.
5. Refresh direct links such as `/projects`, `/blog`, and `/contact`.

SMTP credentials belong to backend settings. Frontend only submits contact JSON.

## 9. Security and privacy

### Implemented

- Vercel headers listed above.
- Client fields have basic validation and maximum lengths.
- Contact data goes to the API; the browser does not send SMTP mail.
- Contact links opened in new tabs use `noopener noreferrer`.
- API messages are used as form feedback.

### Boundaries and concerns

- Browser validation is bypassable; backend must validate, limit abuse, and control delivery.
- `VITE_*` is public; no secrets belong in the frontend bundle.
- `src/main.jsx` installs unconditional handlers that display JavaScript error details and available stacks in a full-screen overlay, including production builds. This can expose implementation details and is not a user-safe error boundary. Gate diagnostics to development and use a sanitized production fallback.
- `vercel.json` does not set CSP. Any policy must account for API and Simple Icons origins.
- Technology images and social/share links depend on external services.
- Theme/bookmark values are local browser preferences, not protected or synchronized data.
- Metadata is static; routes do not receive server-rendered metadata.
- No analytics, payment, OAuth, or user-tracking SDK appears in reviewed dependencies/source.

## 10. Current limitations

| Item                 | Current behavior                                            | Follow-up                                                                      |
| -------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Resume               | Hero links to `/resume.pdf`; `public/resume.pdf` is absent. | Add the PDF or change/remove link.                                             |
| Newsletter           | Local message only; no API/persistence.                     | Integrate provider/API and consent/privacy copy before collecting subscribers. |
| Runtime errors       | Full-screen detail/stack overlay in all builds.             | Dev-only diagnostics and safe production fallback.                             |
| SEO                  | Static title/description in `index.html`.                   | Add route metadata or prerender/SSR if needed.                                 |
| Request cancellation | `useApi` does not cancel/sequence overlapping requests.     | Add cancellation/latest-request behavior where needed.                         |
| Tests                | No frontend test script or files are configured.            | Introduce test tooling and component/API tests.                                |
| CSP                  | No policy in Vercel headers.                                | Define and validate compatible resource allowlist.                             |

## 11. Maintenance and extension

### Add a route/page

1. Create a page under `src/features/<feature>/`; colocate its sections and CSS Modules.
2. Add a lazy import and route in `src/routes/AppRoutes.jsx`.
3. Add endpoint functions under `src/services/api/`; use `apiGet`/`apiPost` rather than fetch in page components.
4. Use `useApi` for loading/data/error/retry where suitable.
5. Add loading, error, empty, keyboard, and reduced-motion behavior as appropriate.
6. Check direct navigation and refresh with the SPA rewrite.

### Add/change API behavior

1. Verify route, query/body contract, and response against backend source.
2. Update a focused feature API function.
3. Keep domain behavior in feature pages, not transport client.
4. Handle network and HTTP errors through `ApiClientError`.
5. Keep README API overview and this endpoint table synchronized.

### Configuration and release

- Change Vercel rewrites/headers in `vercel.json`.
- Change local API target in `vite.config.js`.
- Restart Vite after editing `.env.local`.
- Change Vercel API URL and redeploy.
- Keep credentials in the backend project.

## 12. Debugging checklist

1. Check browser console for uncaught errors and missing assets.
2. Inspect Network URL, status, response body, and origin.
3. Locally, confirm the Vite proxy and backend listener.
4. In production, verify `VITE_API_BASE_URL`, API availability, and backend CORS.
5. For contact failures, inspect backend logs and email configuration; frontend success only confirms API acceptance.
6. For nested-route failures, confirm deployment includes this `vercel.json`.
7. For external logos, check Simple Icons CDN availability.
8. Run `npm run lint` and `npm run build` before release. There is currently no frontend test command.
