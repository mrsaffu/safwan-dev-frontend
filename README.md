# Safwan Ahmad — Portfolio

Production-ready full-stack personal portfolio for **Safwan Ahmad**, Full-Stack
Developer (Delhi, India). Built as a public, read-only application — no
login, signup, authentication, or admin dashboard.

> **Status:** Portfolio pages and the static-data REST API are implemented.
> Vercel deployment configuration and production verification are documented.

## Tech Stack

**Frontend:** React, JSX, Vite, React Router, feature-based architecture,
Framer Motion (animation, added Phase 2), Tailwind-style design tokens
(added Phase 2).

**Backend:** Node.js, Express.js, REST API under `/api/v1`, centralized error
handling, security middleware, and rate limiting. Portfolio content currently
comes from static data modules; MongoDB is not required. The contact endpoint
uses Nodemailer for email delivery.

## Project Structure

```
root/
├── frontend/               React + Vite application
│   ├── src/
│   │   ├── app/             Root app shell
│   │   ├── assets/          Static assets
│   │   ├── components/      Shared, reusable, presentational components
│   │   │   ├── ui/          Button, Card, Badge, Modal, etc.
│   │   │   ├── layout/      Navbar, Footer, PageContainer
│   │   │   ├── animation/   FadeIn, Stagger, PageTransition wrappers
│   │   │   └── common/      StatCard, Timeline, LoadingState, etc.
│   │   ├── features/        One folder per page/domain (home, about, ...)
│   │   ├── hooks/           Shared React hooks
│   │   ├── lib/              Small internal libraries/helpers
│   │   ├── services/api/    Centralized API modules (no fetch in components)
│   │   ├── routes/          Route definitions
│   │   ├── styles/          Global styles & design tokens
│   │   └── utils/           Pure utility functions
│   └── public/
│
├── backend/                 Node.js + Express API
│   ├── src/
│   │   ├── config/          Env config, DB connection (Phase 3)
│   │   ├── controllers/     Thin request handlers
│   │   ├── middleware/      Security, error handling, rate limiting
│   │   ├── models/          Mongoose schemas
│   │   ├── routes/          Versioned API routes
│   │   ├── services/        Business logic
│   │   ├── validators/      Request validation schemas
│   │   ├── utils/           ApiError, asyncHandler, response helpers
│   │   ├── app.js           Express app definition
│   │   └── server.js        Process entry point
│   └── tests/
│
├── .env.example              Documents every environment variable
├── .gitignore
└── package.json              Root scripts (dev, build, lint)
```

## Prerequisites

- Node.js 24.x (the configured deployment runtime)
- npm ≥ 9
- SMTP credentials if the contact form should send messages

## Installation

```bash
npm run install:all
```

This installs root, `frontend/`, and `backend/` dependencies.

## Environment Variables

Copy `.env.example` to `frontend/.env` (for `VITE_*` keys) and `backend/.env`
(for everything else), then fill in real values. Never commit either `.env`
file — both are ignored by `.gitignore`.

## Development

Run both frontend and backend together from the root:

```bash
npm run dev
```

Or individually:

```bash
npm run dev:frontend   # Vite dev server → http://localhost:5173
npm run dev:backend    # Express dev server (nodemon) → http://localhost:5000
```

## Build

```bash
npm run build           # Builds the frontend for production
npm run start:backend   # Starts the backend in production mode
```

## Linting & Formatting

```bash
npm run lint
npm run format
```

## API Overview

All endpoints are versioned under `/api/v1` and return a consistent
envelope:

```json
{ "success": true, "data": {}, "message": "Success", "meta": {} }
```

Full endpoint list, database models, and API contracts are documented as
each corresponding phase (3 and onward) is implemented.

## Implemented sections

The site includes Home, About, Services, Projects, Experience, Skills,
Education, Certifications, Blog, and Contact pages. The API serves read-only
portfolio data and accepts validated contact form submissions. Deployment
instructions and the current production checks are in
[docs/DEPLOYMENT_VERCEL.md](docs/DEPLOYMENT_VERCEL.md).

## Deployment

The frontend and Express API deploy as two Vercel projects from this repository.
Follow [the Vercel deployment guide](docs/DEPLOYMENT_VERCEL.md) for project
settings, environment variables, domain setup, and production verification.

The current portfolio data is static and does not require MongoDB. The contact
form needs valid SMTP credentials configured as backend environment variables.
