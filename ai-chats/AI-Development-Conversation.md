# CIN Checker – AI-Assisted Development Conversation

This document captures the development conversation with **Google Antigravity** while building, debugging, refining, testing, and deploying the **CIN Checker** web application (`https://cin-checker-two.vercel.app`).

---

## 1. Initial Project Development

**My Prompt:**

> Build a complete CIN Checker web application for a hiring assignment using Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide React, Next.js API Routes, Zod, and Vitest. The application should allow users to enter an Indian company's 21-character Corporate Identification Number (CIN), validate its structure, decode its components, and retrieve official company registration details using the FileSure MCA Data API specification in `filesure-openapi.json`.

**Antigravity:**

I inspected the workspace and `filesure-openapi.json`, then scaffolded the Next.js 14 App Router project with TypeScript, Tailwind CSS, Zod, and Vitest. Here is what was set up:

- `src/lib/cin.ts` — Implemented `normalizeCIN()`, `validateCIN()`, `decodeCIN()`, six positional validators (listing status, 5-character NIC industry code, 2-letter state code, 4-digit incorporation year, 3-letter company category, and 6-digit ROC registration number), and reference maps covering 38 Indian state/UT codes and 9 company categories.
- `src/lib/filesure.ts` — Built `FileSureClient` to query `GET /v1/companies/{cin}` with the `x-api-key` header, `AbortController` timeout support, HTTP status error mapping, and response normalization.
- `src/app/api/cin/check/route.ts` — Added a Node.js `POST /api/cin/check` route handler that validates incoming payloads with Zod, runs CIN validation and decoding, and queries FileSure on the server.
- `src/app/page.tsx` — Built the initial frontend interface with a CIN input form, validation feedback, decoded structure card, and company registration details card.
- `src/lib/__tests__/cin.test.ts` — Added unit tests covering normalization, validation, decoding, and mapping completeness.
- `.env.example` — Added configuration placeholders for `FILESURE_API_KEY`, `FILESURE_API_BASE_URL`, and `FILESURE_REQUEST_TIMEOUT_MS`.

**My Prompt:**

> How should I run the application locally?

**Antigravity:**

Install dependencies with `npm install`, optionally copy `.env.example` to `.env.local` and set `FILESURE_API_KEY` for live FileSure lookups, and start the development server with `npm run dev` to view the app at `http://localhost:3000`.

---

## 2. Running Locally and Debugging

**My Prompt:**

> Run the application locally and verify that the development server starts properly.

**Antigravity:**

I installed the npm dependencies (`npm install`), resolved a Windows `node_modules` directory lock issue during installation, and started the Next.js development server.

**My Prompt:**

> The page is not visible in the browser. Please investigate why it is not loading and fix the issue.

**Antigravity:**

I checked the running server and found three issues preventing the page from rendering:

1. The earlier development server process had stalled during startup.
2. `src/app/globals.css` used `@import "tailwindcss";` (Tailwind v4 syntax), while the project uses Tailwind CSS v3 (`^3.4.11`). I replaced it with `@tailwind base; @tailwind components; @tailwind utilities;`.
3. `src/app/page.tsx` imported `LinkExternal` from `lucide-react`, which does not exist and was unused. I removed that import.

After restarting `npm run dev`, I verified that `http://localhost:3000` returned HTTP `200` and rendered the page cleanly.

---

## 3. UI Improvements

**My Prompt:**

> Improve the CIN Checker interface with a more professional design, consistent styling, better visual hierarchy, and a responsive layout.

**Antigravity:**

While reviewing `tailwind.config.ts` and `src/app/page.tsx`, I found that several utility classes (`bg-navy`, `text-navy`, `bg-amber/5`) were not defined in the Tailwind configuration, which caused the primary submit button and badges to lose contrast.

I redesigned `src/app/page.tsx` with:
- A consistent slate, blue, and emerald color palette.
- A live `0 / 21` character counter and automatic uppercase input formatting.
- Clickable sample CIN chips (`L74110KA2013PLC096530`, `U72900MH2018PTC312456`, `L17110MH1973PLC019786`) for quick testing.
- A 6-segment color-coded CIN breakdown bar above a two-column results layout (**Decoded Structure** and **MCA Registration Details**).
- **Copy CIN** and **Copy Report** buttons with confirmation feedback, plus a built-in **21-Character CIN Format Guide** section.

---

## 4. Backend and API Development

**My Prompt:**

> When I test a sample CIN, the app shows a build error: `Module not found: Can't resolve '@/lib/cin'` in `src/app/api/cin/check/route.ts`. Please investigate and fix it.

**Antigravity:**

I checked `tsconfig.json` and found that the `@/*` path alias was missing. I added `"baseUrl": "."` and `"paths": { "@/*": ["./src/*"] }` to `tsconfig.json`, restarted the development server, and tested `POST http://localhost:3000/api/cin/check` with `L74110KA2013PLC096530`. The endpoint compiled cleanly and returned HTTP `200` with the full decoded CIN structure.

---

## 5. FileSure API Integration

**My Prompt:**

> The MCA Registration Details card currently shows "Live Lookup Unavailable" because `FILESURE_API_KEY` is not configured. How can I enable live lookups, and is there a free MCA lookup API available?

**Antigravity:**

There is no completely keyless live MCA lookup API because the official MCA portal is gated, but **FileSure itself offers a free Sandbox tier** (`fsk_test_...` keys) with no credit card required, and it works directly with the existing `FileSureClient` in `src/lib/filesure.ts`.

To activate live lookups, create a free sandbox key from the FileSure developer portal and add `FILESURE_API_KEY=fsk_test_...` to `.env.local` (or Vercel Environment Variables). When the key is not set, `FileSureClient.isConfigured()` returns `false` and the app gracefully falls back to showing the full CIN validation and decoded breakdown without errors.

---

## 6. Testing and Quality Assurance

**My Prompt:**

> Audit the complete project, run all automated tests, TypeScript checks, ESLint, and the production build, and fix any issues before final submission.

**Antigravity:**

Running the full verification suite surfaced three configuration and test issues:

1. `vitest.config.ts` imported `@vitejs/plugin-react`, which was not listed in `package.json`. I removed the unused plugin import.
2. `src/lib/__tests__/cin.test.ts` was missing the `validateRegistrationNumber` import and had three mismatched assertions (including an invalid-state test input `"L74111KA2013PLC096530"` where positions 7–8 were still `"KA"`). I fixed the import and corrected those test cases.
3. `npm run lint` prompted interactively because `.eslintrc.json` was missing. I added `.eslintrc.json` extending `next/core-web-vitals`, along with `.gitignore` and a root `README.md`.

After fixing those issues, I re-ran every check:
- `npm test` — **37 / 37 tests passed**
- `npx tsc --noEmit` — **0 errors**
- `npm run lint` — **No ESLint warnings or errors**
- `npm run build` — **Compiled successfully**

I also verified that no `.env` files or hardcoded API keys exist in the repository.

---

## 7. GitHub Push and Vercel Deployment

**My Prompt:**

> Open the application in the side browser window so I can preview it, then push the project to GitHub and deploy it live on Vercel.

**Antigravity:**

I started the local development server and opened `http://localhost:3000` in the browser pane to confirm the UI rendered properly.

For deployment and source control:
- Initialized Git on `main` and committed all 28 project files (with `node_modules/` and `.next/` excluded by `.gitignore`).
- Completed Vercel CLI login via device-code authentication and deployed the production build using `--name cin-checker` (since Vercel requires lowercase project names). The live application is deployed at **https://cin-checker-two.vercel.app**.
- Completed GitHub CLI login via device-code authentication, created the public repository **https://github.com/Achyutshivam176/cin-checker**, and pushed `main`.

---

## 8. Demo Video Preparation

**My Prompt:**

> Help me prepare a natural 5-minute video walkthrough of my CIN Checker project following a clear Start, Middle, and End structure, along with likely technical interview questions based on my actual code.

**Antigravity:**

I created a 5-minute presentation and interview preparation guide in `CIN-Checker-Submission/PRESENTATION-PREP-GUIDE.md` covering:
- A ~600-word conversational walkthrough (introduction, live app demo, `cin.ts` / `route.ts` / `filesure.ts` walkthrough, tech stack and 37 passing tests, and closing).
- Simple explanations of the core architectural concepts.
- 20 technical interview questions and natural answers grounded in the actual codebase.
- A one-page quick revision sheet.

**My Prompt:**

> Here is my recorded demo video link on Google Drive. Please draft a clean final submission message that includes all four deliverables.

**Antigravity:**

I drafted a concise submission message combining the live Vercel URL (`https://cin-checker-two.vercel.app`), the GitHub repository (`https://github.com/Achyutshivam176/cin-checker`), the AI development conversation document, and the Google Drive demonstration video link.
