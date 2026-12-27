# Project Architecture & Audit — CIN Checker

## 1. Technology Stack

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| Frontend Framework | Next.js (App Router) | `14.2.15` | Full-stack React framework & API routes |
| UI Library | React / React DOM | `18.3.1` | Interactive client UI |
| Language | TypeScript | `5.6.0` | Static type safety across client, API, and domain logic |
| Styling | Tailwind CSS | `3.4.11` | Utility-first responsive UI |
| Icons | Lucide React | `0.468.0` | Crisp UI iconography |
| Request Validation | Zod | `3.24.1` | Runtime validation of API request payloads |
| External Data Source | FileSure MCA Data API | `v1` | Official Indian MCA company master data lookup |
| Testing | Vitest + jsdom | `1.6.1` | Automated unit testing |
| Linting | ESLint (`next/core-web-vitals`) | `8.57.0` | Code quality checks |
| Database | None | — | Stateless architecture; no database required |

## 2. System Architecture & Data Flow

```mermaid
flowchart LR
    User["User Browser (React UI)"] -->|"POST /api/cin/check { cin }"| API["Next.js Route Handler (Node.js runtime)"]
    API -->|"1. Schema Check"| Zod["Zod Validator"]
    API -->|"2. Normalize & Validate"| CIN["src/lib/cin.ts (validateCIN / decodeCIN)"]
    API -->|"3. Live Lookup (if valid & key set)"| FSClient["src/lib/filesure.ts (FileSureClient)"]
    FSClient -->|"GET /v1/companies/{cin} + x-api-key"| FileSure["FileSure MCA Data API"]
    FileSure -->|"Company Master JSON"| FSClient
    FSClient -->|"Normalized LookupResult"| API
    API -->|"JSON: valid, decoded, lookup"| User
```

### Security Design
- **Server-side API key isolation**: `FILESURE_API_KEY` is read exclusively in `src/app/api/cin/check/route.ts` (`runtime = "nodejs"`). It is never prefixed with `NEXT_PUBLIC_` and never exposed to the browser.
- **Timeout protection**: `FileSureClient` uses `AbortController` with a configurable `FILESURE_REQUEST_TIMEOUT_MS` (default `10000ms`) to prevent hanging requests.
- **Input sanitization**: `normalizeCIN()` trims, uppercases, and strips whitespace; `encodeURIComponent(cin)` protects the upstream URL.

## 3. Implementation Status Audit

| Feature | Status | Implementation Details |
| --- | --- | --- |
| CIN Normalization | **Implemented** | `normalizeCIN()` in `src/lib/cin.ts` |
| 21-Char CIN Structural Validation | **Implemented** | `validateCIN()` + 6 position validators in `src/lib/cin.ts` |
| CIN Component Decoding | **Implemented** | `decodeCIN()` maps listing status, 38 Indian state/UT codes, and 9 company categories |
| Backend API Route | **Implemented** | `POST /api/cin/check` with Zod validation and structured error responses |
| FileSure API Client | **Implemented** | `FileSureClient` in `src/lib/filesure.ts` with `x-api-key`, timeout, HTTP status mapping, and response normalization |
| Live MCA Lookup | **Partially Implemented (Config Required)** | Code is complete; requires `FILESURE_API_KEY` in `.env.local` (or Vercel env vars) to return live company records |
| Responsive Frontend UI | **Implemented** | `src/app/page.tsx` with live `0/21` counter, sample CINs, 6-segment breakdown, copy actions, and CIN Format Guide |
| Unit Tests | **Implemented** | 37 passing Vitest tests in `src/lib/__tests__/cin.test.ts` |
| Database / Persistence | **Unimplemented (Not Required)** | Stateless lookup utility; no search history or user accounts |
| Cloud Deployment | **Unimplemented (Manual Step)** | Not yet deployed to Vercel; instructions provided in `DEPLOYMENT-GUIDE.md` |
