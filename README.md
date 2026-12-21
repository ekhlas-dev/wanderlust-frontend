# Wanderlust

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Better_Auth-1.7-000000?style=for-the-badge" alt="Better Auth" />
  <img src="https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel" alt="Vercel" />
</p>

A travel booking web application for discovering destinations and managing bookings. Browse curated destinations, view destination details, book a departure date, and manage your trips from a personal bookings page.

**Live website:** [https://wanderlast-fontend.vercel.app/](https://wanderlast-fontend.vercel.app/)

**Backend API repository:** companion repository `wanderlust-backend` (Express.js API this frontend connects to).

## Table of Contents

- [Project Overview](#project-overview)
- [Main Features](#main-features)
- [Technology Stack](#technology-stack)
- [Authentication System](#authentication-system)
- [JWT Security Architecture](#jwt-security-architecture)
- [API Overview](#api-overview)
- [MongoDB Database](#mongodb-database)
- [Project Folder Structure](#project-folder-structure)
- [Installation Instructions](#installation-instructions)
- [Environment Variables Setup](#environment-variables-setup)
- [Frontend Development Setup](#frontend-development-setup)
- [Backend Development Setup](#backend-development-setup)
- [Available NPM Commands](#available-npm-commands)
- [Deployment Instructions](#deployment-instructions)
- [Security Notes](#security-notes)
- [Future Improvements](#future-improvements)
- [Author Information](#author-information)

## Project Overview

Wanderlust is a full-stack travel booking application split into two repositories:

- **Frontend (this repository)** — Next.js 16 App Router application deployed on Vercel.
- **Backend (`wanderlust-backend`)** — Express.js REST API, also deployed on Vercel, backed by MongoDB Atlas.

Visitors can explore destinations without an account. Signing in unlocks booking a destination, viewing personal bookings, cancelling a booking, and managing destination catalogue entries (add / edit / delete). Authentication is handled by [Better Auth](https://www.better-auth.com/) with a MongoDB adapter, and protected API calls between frontend and backend use short-lived JWTs verified through a published JWKS endpoint.

## Main Features

- **Home page** — hero banner with destination search (location, date, budget, people), featured destinations carousel, "Why Choose" highlights, traveller testimonials, and call-to-action section.
- **Destinations listing** — searchable/filterable grid of travel packages fetched from the API, with rating, price, duration, and country.
- **Destination details** — full overview, highlights, a booking card with departure-date selection, pricing, and edit/delete actions for signed-in users.
- **Booking flow** — signed-in users book a departure date; bookings appear under **My Bookings** and can be viewed in detail or cancelled.
- **Add destination** — signed-in users can add new travel packages through a dedicated form.
- **Accounts** — sign up / sign in with email and password, profile page showing account details and member-since date, sign-out from the navbar user menu.
- **Newsletter signup** in the footer (public API endpoint).
- **Informational pages** — Help Center (FAQ), Terms of Service, Privacy Policy.
- Fully responsive layout with a custom editorial design (Playfair Display headings, square-corner shadcn/ui components).

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, partial prerendering) |
| UI | React 19, Tailwind CSS 4, shadcn/ui (Base UI), lucide-react icons |
| Authentication | Better Auth 1.7 (email & password, MongoDB adapter, JWT plugin) |
| API calls | Fetch with Bearer JWT (custom client/server helpers) |
| Backend | Express 5 REST API (`wanderlust-backend` repository) |
| Database | MongoDB Atlas via the official MongoDB Node driver |
| Deployment | Vercel (frontend and backend) |

## Authentication System

- **Provider:** Better Auth with email-and-password sign-in enabled (`src/lib/auth.ts`).
- **Storage:** Better Auth MongoDB adapter — users, sessions, accounts, and JWKS keys live in MongoDB Atlas.
- **Session:** cookie-based session with a JWT cookie cache (7-day max age). The browser talks only to same-origin `/api/auth/*` routes (`src/app/api/auth/[...all]/route.ts`); the auth client (`src/lib/auth-client.ts`) intentionally sets no `baseURL`.
- **Route protection:** `src/proxy.js` performs an optimistic session-cookie check for `/myBookings`, `/my-bookingDetails/*`, and `/addTravelPackageForm`, redirecting guests to `/signin`. Real verification always happens server-side via `auth.api.getSession(...)` in the protected pages.
- **Trusted origins:** configured explicitly in `auth.ts` (canonical app origin + the deployment's own Vercel URL for previews + localhost in development). Foreign origins are rejected by Better Auth (`403 Invalid origin`).

Sign-up collects name, email, password (minimum 8 characters), and an optional profile image URL. Email verification is currently not enabled.

## JWT Security Architecture

1. After sign-in, the frontend requests a JWT from Better Auth (`GET /api/auth/token`, via the `jwtClient` plugin).
2. Better Auth signs tokens with an **Ed25519 (EdDSA)** key pair. The public keys are published at **`/api/auth/jwks`** on the frontend origin; the private key never leaves the server.
3. Token payload includes the user record plus `sub` (user id), `iat`, `exp`, and the configured `iss`/`aud` — both set to the app's canonical URL (`BETTER_AUTH_URL`) in `src/lib/auth.ts`.
4. Client-side API calls attach the token as `Authorization: Bearer <token>` (`src/lib/api-client.js`); server-side calls do the same from server components (`src/lib/api-server.js`, marked `server-only`). A fresh token is fetched per request.
5. The Express backend verifies tokens with `jose`'s `createRemoteJWKSet` + `jwtVerify`, enforcing signature, issuer, audience, and expiry (see the backend repository). Identity for booking queries (e.g. `GET /my-booking`) is derived **from the verified JWT claims**, never from client-supplied headers.
6. Secrets (`BETTER_AUTH_SECRET`, `MONGODB_URI`) are server-only environment variables — never prefixed with `NEXT_PUBLIC_` — and no secret values are present in client bundles.

## API Overview

This frontend consumes the Express backend API. The backend base URL is configured with `NEXT_PUBLIC_API_URL` (browser) / `API_URL` (server).

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/destinations` | Public | List all destinations |
| GET | `/destinations/:id` | Public | Get one destination |
| GET | `/feture-destination` | Public | Featured destinations (homepage carousel) |
| POST | `/travel-packages` | JWT | Create a destination |
| PATCH | `/destinations/:id` | JWT | Update a destination |
| DELETE | `/destinations/:id` | JWT | Delete a destination |
| POST | `/booking` | JWT | Create a booking for the signed-in user |
| GET | `/my-booking` | JWT | List the signed-in user's bookings |
| DELETE | `/book-cancel/:id` | JWT | Cancel (delete) an owned booking |
| POST | `/newsletter` | Public | Newsletter signup |
| GET | `/health` | Public | Backend liveness check |

Full request/response details are documented in the backend repository's README.

## MongoDB Database

- **Cluster:** MongoDB Atlas (connection via `MONGODB_URI`, server-only).
- **Database:** `practice-wanderlust-server`.
- **Better Auth collections:** `user`, `session`, `account`, `verification`, `jwks`.
- **Backend collections:** `users` (destination documents — legacy collection name), `booking-collection`, `newsletter-collection`.

Destination documents store fields such as `name`/`destinationName`, `country`, `category`, `price`, `duration`, `departureDate`, `imageUrl`, and `description`. Bookings store the signed-in user's email (taken from the JWT), the selected departure date, the destination id, and a snapshot of the booked destination (`destinationInfo`).

## Project Folder Structure

```text
practice-wander-project/
├── public/
│   ├── .well-known/security.txt
│   ├── assets/                 # Banner, CTA, testimonial and fallback images
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── (auth)/signin/      # Sign-in page (+ metadata layout)
│   │   ├── (auth)/signup/      # Sign-up page (+ metadata layout)
│   │   ├── addTravelPackageForm/
│   │   ├── api/auth/[...all]/  # Better Auth catch-all route handler
│   │   ├── destinations/       # Destination listing + search filters
│   │   ├── destinationsDetails/[id]/
│   │   ├── help/  privacy/  terms/
│   │   ├── my-bookingDetails/[id]/
│   │   ├── myBookings/
│   │   ├── profile/
│   │   ├── layout.jsx          # Root layout, fonts, metadata
│   │   ├── page.jsx            # Home page
│   │   ├── sitemap.js
│   │   └── globals.css
│   ├── components/
│   │   ├── booking/            # Booking card, my-bookings, cancel dialog
│   │   ├── fetures/            # Destination cards, edit/delete actions
│   │   ├── home/               # Banner, testimonials, CTA, why-choose
│   │   ├── shared/             # Navbar, footer, newsletter, carousel
│   │   └── ui/                 # shadcn/ui primitives
│   ├── lib/
│   │   ├── auth.ts             # Better Auth server configuration
│   │   ├── auth-client.ts      # Better Auth browser client
│   │   ├── api-client.js       # JWT-authenticated browser fetch helper
│   │   ├── api-server.js       # JWT-authenticated server fetch helper
│   │   ├── image-url.js        # Destination/profile image validation
│   │   └── utils.js            # cn() class helper
│   └── proxy.js                # Optimistic auth gate for private routes
├── .env.example
├── components.json
├── next.config.mjs
├── package.json
└── tsconfig.json
```

## Installation Instructions

Prerequisites: Node.js 20+ and npm. You also need the backend API running (see next section) and a MongoDB Atlas connection string for Better Auth.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/wanderlust-frontend.git
cd wanderlust-frontend

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
# then edit .env.local (see "Environment Variables Setup")

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables Setup

Copy `.env.example` to `.env.local` for development (the file is git-ignored; never commit real values).

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes | Backend API base URL for browser calls, no trailing slash (local dev: `http://localhost:5000`) |
| `API_URL` | Yes | Backend API base URL for server-side calls, no trailing slash |
| `BETTER_AUTH_URL` | Yes | Canonical app origin. Local: `http://localhost:3000`. Production: your deployed origin (no trailing slash) — required in production |
| `BETTER_AUTH_SECRET` | Yes | Better Auth signing secret, at least 32 random characters. Generate with `openssl rand -base64 32`. Server-only — never add a `NEXT_PUBLIC_` prefix |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string for the Better Auth adapter. Server-only |

```bash
# Generate a secret
openssl rand -base64 32
```

## Frontend Development Setup

```bash
npm install
npm run dev        # http://localhost:3000 (Turbopack)
```

The frontend expects the backend API to be reachable at `API_URL` / `NEXT_PUBLIC_API_URL`. For local development, run the backend (next section) or point both variables at the deployed backend.

## Backend Development Setup

The API lives in the companion **`wanderlust-backend`** repository (Express.js + MongoDB). Clone it, configure its `.env` (its README has the full list), and run:

```bash
npm install
npm run dev        # nodemon, http://localhost:5000
# or
npm start          # plain node
```

Then set this project's `API_URL` / `NEXT_PUBLIC_API_URL` to `http://localhost:5000` (no trailing slash) and `BETTER_AUTH_URL` to `http://localhost:3000`.

## Available NPM Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server (Turbopack) on http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Deployment Instructions

This project is designed for [Vercel](https://vercel.com):

1. Import the frontend repository into Vercel.
2. Set the environment variables listed above for the Production environment. In particular, `BETTER_AUTH_URL` must be the production origin (no trailing slash), and `API_URL` / `NEXT_PUBLIC_API_URL` must point at the deployed backend origin (no trailing slash).
3. Deploy. Preview deployments automatically trust their own preview origin; production authentication only trusts the canonical origin.
4. Deploy the backend repository separately and point the variables above at its URL.

## Security Notes

- Passwords are hashed and managed by Better Auth; sessions use secure, httpOnly cookies with a signed JWT cookie cache.
- JWTs are short-lived, EdDSA-signed, and verified by the backend against the JWKS endpoint with issuer/audience/expiry enforcement.
- Trusted origins are explicit — sign-in requests from foreign origins are rejected.
- Security headers are set in `next.config.mjs` (HSTS, `nosniff`, referrer/permissions policies, frame denial, and a Content-Security-Policy restricting scripts and backend connections).
- Destination image URLs are validated before rendering (local assets or `images.unsplash.com` for `next/image`; https-only for profile avatars).
- Booking ownership is enforced server-side from JWT claims; booking details also fail closed on the frontend.
- `.env*` files are git-ignored; only placeholder values appear in `.env.example`. Rotate any credential that was ever committed or shared.

## Future Improvements

- Attach a custom domain and update `BETTER_AUTH_URL` accordingly.
- Enable email verification and password reset flows.
- Move CSP to nonce-based policies.
- Add automated tests (unit/integration) and CI.
- Add rate limiting on public endpoints (e.g. newsletter) at the API layer.
- Add pagination/infinite scroll to the destinations listing.

## Author Information

Maintained by the owner of this repository. Questions or contributions are welcome via GitHub issues and pull requests on this repository.
