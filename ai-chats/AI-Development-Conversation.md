# AI Development Conversation — CIN Checker

This document records the **AI-assisted development history** of the **CIN Checker** web application, curated from the actual Google Antigravity development sessions used to plan, build, debug, test, refine, and deploy the project.

Where informal original prompts have been edited for clarity and readability, both the original prompt and a **Professionally Refined Version of Original Prompt** are provided. Lengthy AI responses are condensed and explicitly labeled as **AI Response (Summary)**. No prompts, debugging sessions, or implementation details have been fabricated.

---

## 1. Project Overview

- **Project Name:** CIN Checker
- **Live Application:** https://cin-checker-two.vercel.app
- **GitHub Repository:** https://github.com/Achyutshivam176/cin-checker
- **Purpose:** Validate 21-character Indian Corporate Identification Numbers (CINs), decode their statutory Ministry of Corporate Affairs (MCA) structure, and retrieve official company registration details via the FileSure MCA Data API.
- **Verified Technology Stack:** Next.js `14.2.15` (App Router), React `18.3.1`, TypeScript `5.6.0`, Tailwind CSS `3.4.11`, Lucide React `0.468.0`, Zod `3.24.1`, Vitest `1.6.1`, and FileSure MCA Data API (`v1`).

---

## 2. AI Tool Used

- **Tool:** Google Antigravity (AI-assisted coding environment)
- **Accessible Development Sessions:**
  1. **Session 1** (`314965c4-1434-48e9-b4a8-b3e0ed9cc07b`, December 25–26, 2026): Initial architecture, CIN validation/decoding engine, FileSure API client, backend API route, initial frontend UI, and unit test suite.
  2. **Session 2** (`1bf55d16-617e-46c2-bab3-e5dffd203148`, December 26–27, 2026): Running the application locally, fixing CSS/icon/path-alias build errors, UI redesign, FileSure free sandbox research, fixing Vitest/ESLint configuration, production build verification, GitHub push, and Vercel deployment.

---

## 3. Initial Project Planning and Requirements

- **Development Stage:** Project Planning & Scaffolding (Session 1)
- **Objective:** Define the full-stack architecture, technology stack, and core requirements for CIN validation, CIN decoding, MCA company lookup, and automated testing.
- **Original Prompt (Excerpt):**
  > "Build a complete, professional and fully functional CIN Checker web application as part of a company hiring assignment. Create an application that allows users to enter an Indian company's 21-character Corporate Identification Number (CIN), validate it, decode its components and retrieve actual company registration information. Technology stack: Next.js with App Router, React, TypeScript, Tailwind CSS, Lucide React, Next.js API Routes, Zod for validation, Vitest for automated testing."
- **Professionally Refined Version of Original Prompt:**
  > "Design and scaffold a full-stack CIN Checker web application using Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide React, Zod, and Vitest. Implement 21-character Indian CIN validation and decoding, integrate server-side MCA company lookup, and include automated unit tests."
- **AI Response (Summary):**
  The assistant inspected the workspace (including `filesure-openapi.json`), scaffolded the Next.js 14 App Router project (`package.json`, `next.config.mjs`, `tailwind.config.ts`, `tsconfig.json`, `vitest.config.ts`, `.env.example`), and organized the application into modular layers: `src/lib/cin.ts` for pure domain logic, `src/lib/filesure.ts` for external API integration, `src/app/api/cin/check/route.ts` for the backend endpoint, and `src/app/page.tsx` for the UI.
- **Outcome / Implementation Change:**
  Established the stateless Next.js full-stack architecture with clean separation between domain validation, external API client, server route handler, and React client UI.

---

## 4. CIN Validation and Decoding

- **Development Stage:** Core Domain Logic (Session 1)
- **Objective:** Implement deterministic normalization, positional validation, and human-readable decoding for 21-character Indian CINs.
- **Professionally Refined Version of Original Prompt:**
  > "Implement a CIN validation and decoding module that normalizes user input, validates all six statutory segments of a 21-character CIN (listing status, 5-character NIC industry code, 2-letter state code, 4-digit incorporation year, 3-letter company category, and 6-digit ROC registration number), and returns structured positional errors alongside decoded descriptions."
- **AI Response (Summary):**
  Implemented `src/lib/cin.ts` containing `normalizeCIN()`, `validateCIN()`, `decodeCIN()`, six individual position validators (`validateListingStatus`, `validateIndustryCode`, `validateStateCode`, `validateIncorporationYear`, `validateCompanyCategory`, `validateRegistrationNumber`), and reference dictionaries (`LISTING_STATUSES`, 38 `STATE_CODES`, and 9 `COMPANY_CATEGORIES`).
- **Outcome / Implementation Change:**
  Created [src/lib/cin.ts](../src/lib/cin.ts) supporting full multi-error positional reporting and human-readable decoding without external dependencies.

---

## 5. Frontend Development and UI Refinements

- **Development Stage:** Initial UI & Professional Redesign (Session 1 & Session 2)
- **Objective:** Build an intuitive, responsive, compliance-grade interface for checking CINs and inspecting decoded and MCA registration details.
- **Original Prompt (Session 2):**
  > "please make the page more professional"
- **Professionally Refined Version of Original Prompt:**
  > "Upgrade the CIN Checker user interface to a clean, professional, regulatory-grade design. Fix any broken styling tokens, improve visual hierarchy, and enhance usability for testing valid and invalid CINs."
- **AI Response (Summary):**
  Audited `tailwind.config.ts` and `src/app/page.tsx` and identified that undefined color classes (`bg-navy`, `text-navy`, `bg-amber/5`) were causing low-contrast and invisible button states. Redesigned `src/app/page.tsx` with a consistent slate/blue/emerald palette, a live `0 / 21` character counter, automatic uppercase normalization, clickable sample CIN buttons (`L74110KA2013PLC096530`, `U72900MH2018PTC312456`, `L17110MH1973PLC019786`), a 6-segment color-coded CIN breakdown bar, a two-column results layout (**Decoded Structure** and **MCA Registration Details**), clipboard copy buttons with confirmation feedback, and an inline **21-Character CIN Format Guide**.
- **Outcome / Implementation Change:**
  Updated [src/app/page.tsx](../src/app/page.tsx) and verified HTTP `200` rendering on `http://localhost:3000`.

---

## 6. Backend Architecture and API Development

- **Development Stage:** API Route Implementation (Session 1)
- **Objective:** Expose a secure server-side endpoint that validates incoming requests, executes CIN domain logic, and orchestrates company lookup.
- **AI Response (Summary):**
  Created `src/app/api/cin/check/route.ts` configured with `export const runtime = "nodejs"`. The `POST` handler parses JSON safely (returning `400` on malformed JSON), validates `{ cin: string }` using Zod (`checkSchema`), runs `normalizeCIN()`, `validateCIN()`, and `decodeCIN()`, and invokes `FileSureClient.lookupCompany()` only when the CIN is structurally valid.
- **Outcome / Implementation Change:**
  Created [src/app/api/cin/check/route.ts](../src/app/api/cin/check/route.ts) with strict request contract validation and server-side secret isolation.

---

## 7. FileSure MCA Data API Integration

- **Development Stage:** External API Client & Sandbox Research (Session 1 & Session 2)
- **Objective:** Integrate the FileSure MCA Data API safely and understand free/sandbox options for live company lookups.
- **Original Prompts (Session 2):**
  > "please do this also" *(referring to the "Live Lookup Unavailable" banner in the MCA Registration Details card)*  
  > "can there is some free one available on the internet"
- **Professionally Refined Version of Original Prompts:**
  > "How can we activate live MCA registration lookups in the Company Details card, and are there free or sandbox MCA API options available?"
- **AI Response (Summary):**
  Reviewed `src/lib/filesure.ts`, which sends `GET /v1/companies/{cin}` with `x-api-key`, enforces a configurable `AbortController` timeout (`FILESURE_REQUEST_TIMEOUT_MS`, default `10000ms`), maps HTTP status codes (`401`, `403`, `404`, `429`, `5xx`), and normalizes nested responses in `normalizeCompanyData()`. Confirmed that unauthenticated live MCA lookup APIs are not publicly available, and verified that FileSure itself provides a free Sandbox tier (`fsk_test_...` keys) with no credit card required, while `data.gov.in` provides static bulk datasets.
- **Outcome / Implementation Change:**
  Preserved graceful degradation in [src/lib/filesure.ts](../src/lib/filesure.ts) and `.env.example` so the app remains fully functional for validation and decoding without an API key and activates live lookups automatically once `FILESURE_API_KEY` is configured.

---

## 8. Debugging and Problem Resolution

### Issue A: Blank / Unrendered Page on Local Startup
- **Development Stage:** Local Execution & Debugging (Session 2)
- **Original Prompt:**
  > "the page is not visible please correct it"
- **Professionally Refined Version of Original Prompt:**
  > "Investigate why the application page is not rendering on localhost, identify the root causes, and resolve them."
- **AI Response (Summary):**
  Identified three root causes:
  1. A previously started dev server task was stuck during startup.
  2. `src/app/globals.css` used Tailwind v4 syntax (`@import "tailwindcss";`) despite the project using `tailwindcss@^3.4.11`.
  3. `src/app/page.tsx` imported a non-existent icon (`LinkExternal`) from `lucide-react`.
- **Outcome / Implementation Change:**
  Replaced `@import "tailwindcss";` with `@tailwind base; @tailwind components; @tailwind utilities;` in [src/app/globals.css](../src/app/globals.css), removed the invalid `LinkExternal` import in [src/app/page.tsx](../src/app/page.tsx), restarted `npm run dev`, and verified HTTP `200` on `http://localhost:3000`.

### Issue B: API Route Module Resolution Error (`@/lib/cin`)
- **Development Stage:** Runtime Debugging (Session 2)
- **Original Prompt:**
  > "this is what happening when i'm checking the sample cin" *(accompanied by a Next.js Build Error screenshot: `Module not found: Can't resolve '@/lib/cin'` in `src/app/api/cin/check/route.ts`)*
- **Professionally Refined Version of Original Prompt:**
  > "Resolve the Next.js build error `Module not found: Can't resolve '@/lib/cin'` occurring when submitting a sample CIN to `/api/cin/check`."
- **AI Response (Summary):**
  Inspected `tsconfig.json` and found that `"baseUrl"` and `"paths"` for `@/*` were missing. Added `"baseUrl": "."` and `"paths": { "@/*": ["./src/*"] }`, restarted the dev server, and verified `POST /api/cin/check` with `L74110KA2013PLC096530` returned HTTP `200` with the full decoded CIN payload.
- **Outcome / Implementation Change:**
  Fixed [tsconfig.json](../tsconfig.json) so path aliases resolve consistently across Next.js and TypeScript.

---

## 9. Testing and Quality Assurance

- **Development Stage:** Automated Testing, Linting, Type-Checking & Build Verification (Session 2)
- **Objective:** Run all quality gates, fix any test or configuration defects, and verify a clean production build before submission.
- **AI Response (Summary):**
  Running `npm test`, `npx tsc --noEmit`, and `npm run lint` surfaced three issues:
  1. `vitest.config.ts` imported `@vitejs/plugin-react`, which was not installed in `package.json`.
  2. `src/lib/__tests__/cin.test.ts` was missing the `validateRegistrationNumber` import and had three assertion mismatches (including an invalid-state test input `"L74111KA2013PLC096530"` that still had `"KA"` at positions 7–8).
  3. `npm run lint` prompted interactively because `.eslintrc.json` was missing.
- **Outcome / Implementation Change:**
  - Cleaned [vitest.config.ts](../vitest.config.ts), fixed [src/lib/__tests__/cin.test.ts](../src/lib/__tests__/cin.test.ts), and added [.eslintrc.json](../.eslintrc.json).
  - Re-ran all checks with verified passing results:
    - `npm test`: **37 / 37 unit tests passed**
    - `npx tsc --noEmit`: **0 errors**
    - `npm run lint`: **No ESLint warnings or errors**
    - `npm run build`: **Compiled successfully**

---

## 10. Final Improvements and Deployment

- **Development Stage:** Repository Preparation, GitHub Push & Vercel Deployment (Session 2)
- **Original Prompt:**
  > "push it to the github and deploy it on the verce;"
- **Professionally Refined Version of Original Prompt:**
  > "Initialize the Git repository cleanly, push the source code to GitHub without exposing secrets, and deploy the production build to Vercel."
- **AI Response (Summary):**
  Created `.gitignore` and root `README.md`, scanned `src/` to confirm zero hardcoded API keys or `.env` files, initialized Git on `main`, authenticated via interactive device-code flows for both Vercel CLI and GitHub CLI, deployed the production build to Vercel (`cin-checker`), and pushed the repository to GitHub.
- **Outcome / Implementation Change:**
  - **Live URL:** https://cin-checker-two.vercel.app
  - **GitHub Repo:** https://github.com/Achyutshivam176/cin-checker

---

## 11. Key Learnings from AI-Assisted Development

1. **Always verify AI-generated configuration against installed versions:** Catching the Tailwind v4 vs. v3 directive mismatch, missing `tsconfig.json` `@/*` alias, and unused `@vitejs/plugin-react` import reinforced the importance of running `npm test`, `tsc`, `lint`, and `npm run build` rather than assuming generated files are error-free.
2. **Design for graceful degradation:** Separating pure CIN validation/decoding (`src/lib/cin.ts`) from the external FileSure client (`src/lib/filesure.ts`) ensured the application remains useful and resilient even when `FILESURE_API_KEY` is unconfigured or an upstream request times out.
3. **Keep credentials strictly server-side:** Routing external API calls through Next.js Route Handlers (`runtime = "nodejs"`) protects API keys from client exposure and simplifies error handling.
4. **Iterative refinement pays off:** Using AI assistance effectively meant inspecting real errors, reviewing screenshots, and verifying every fix against live HTTP requests and automated tests.
