# CIN Checker — Indian Corporate Identification Number Verifier

A full-stack Next.js web application that validates 21-character Indian Corporate Identification Numbers (CINs), decodes their statutory MCA structure, and retrieves official company registration details via the FileSure MCA Data API.

## Features

- **CIN Structural Validation** (`src/lib/cin.ts`): Validates length (21 chars), listing status (`L`/`U`), 5-character NIC industry code, 2-letter Indian state/UT code (38 valid codes), 4-digit incorporation year (`1900`–current year), 3-letter company category (`PLC`, `PTC`, `GOI`, `SGC`, `GAP`, `GAT`, `FTC`, `FUL`, `ULL`), and 6-digit ROC registration number.
- **CIN Decoding**: Breaks down any valid CIN into human-readable descriptions with a 6-segment color-coded UI breakdown.
- **Live MCA Company Lookup** (`src/lib/filesure.ts`): Server-side integration with the FileSure MCA Data API (`/v1/companies/{cin}`) with timeout handling (`AbortController`), structured error mapping (`401`, `403`, `404`, `429`, `5xx`), and graceful fallback when `FILESURE_API_KEY` is not configured.
- **Interactive UI** (`src/app/page.tsx`): Live `0 / 21` character counter, uppercase normalization, clickable sample CINs, copy-CIN and copy-full-report actions with confirmation feedback, and an inline 21-character CIN Format Guide.

## Tech Stack

- **Framework**: Next.js 14.2.15 (App Router) + React 18 + TypeScript 5.6
- **Styling**: Tailwind CSS 3.4 + Lucide React icons
- **Validation**: Zod 3.24 (API request schema) + custom CIN validator
- **Testing**: Vitest 1.6 + Testing Library + jsdom
- **External API**: FileSure MCA Data API (`https://api.filesure.in`)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set your FileSure API key (free sandbox keys `fsk_test_...` are available at [FileSure Portal](https://api.filesure.in/portal/dashboard/keys)):

```env
FILESURE_API_KEY=fsk_test_your_key_here
FILESURE_API_BASE_URL=https://api.filesure.in
FILESURE_REQUEST_TIMEOUT_MS=10000
```

> The app works even without `FILESURE_API_KEY` — structural validation and decoding remain fully functional, while the MCA Registration Details panel gracefully indicates that live lookup is unavailable.

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Reference

### `POST /api/cin/check`

Validates and decodes a CIN, then queries FileSure if configured.

**Request Body:**
```json
{
  "cin": "L74110KA2013PLC096530"
}
```

**Success Response (`200 OK`):**
```json
{
  "input": "L74110KA2013PLC096530",
  "normalized": "L74110KA2013PLC096530",
  "valid": true,
  "errors": [],
  "structure": {
    "listingStatus": "L",
    "industryCode": "74110",
    "stateCode": "KA",
    "incorporationYear": "2013",
    "companyCategory": "PLC",
    "registrationNumber": "096530"
  },
  "decoded": {
    "listingStatus": "L",
    "industryCode": "74110",
    "stateCode": "KA",
    "incorporationYear": "2013",
    "companyCategory": "PLC",
    "registrationNumber": "096530",
    "listingStatusDescription": "Listed",
    "stateDescription": "Karnataka",
    "categoryDescription": "Public Limited Company"
  },
  "lookup": {
    "found": true,
    "source": "FileSure MCA Data API",
    "status": "success",
    "company": { "..." }
  }
}
```

**Error Response (`400 Bad Request`):** Returned for malformed JSON or missing/empty `cin` field.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server on `http://localhost:3000` |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint (`next/core-web-vitals`) |
| `npm test` | Run Vitest unit test suite (37 tests) |
| `npx tsc --noEmit` | Run TypeScript type check |

## Project Structure

```text
CINCHECKER/
├── src/
│   ├── app/
│   │   ├── api/cin/check/route.ts   # POST /api/cin/check endpoint
│   │   ├── globals.css              # Tailwind CSS directives & theme tokens
│   │   ├── layout.tsx               # Root layout & Inter font
│   │   └── page.tsx                 # Main interactive UI
│   └── lib/
│       ├── cin.ts                   # CIN normalization, validation & decoding
│       ├── filesure.ts              # FileSure MCA Data API client
│       └── __tests__/
│           └── cin.test.ts          # 37 Vitest unit tests
├── CIN-Checker-Submission/          # Hiring submission documentation package
├── .env.example                     # Environment variable template
├── .eslintrc.json                   # ESLint configuration
├── .gitignore                       # Git ignore rules
├── next.config.mjs                  # Next.js configuration
├── package.json                     # Dependencies & scripts
├── tailwind.config.ts               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
└── vitest.config.ts                 # Vitest configuration
```
