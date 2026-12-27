# CIN Checker – AI-Assisted Development Log

This is a chronological log of the actual conversations I had with **Google Antigravity** while building, debugging, improving, testing, and deploying the **CIN Checker** project (`https://cin-checker-two.vercel.app`).

My original prompts are kept as I wrote them. Longer AI replies are condensed and labeled as summaries so the log stays easy to read.

---

## Session 1 – Initial Project Development (Dec 25–26, 2026)

**My prompt:**

> Act as a Senior Full-Stack Developer, Software Architect, UI/UX Designer and QA Engineer.
>
> Build a complete, professional and fully functional CIN Checker web application as part of a company hiring assignment.
>
> PROJECT OBJECTIVE:
> Create an application that allows users to enter an Indian company's 21-character Corporate Identification Number (CIN), validate it, decode its components and retrieve actual company registration information.
>
> TECHNOLOGY STACK:
> - Next.js with App Router
> - React
> - TypeScript
> - Tailwind CSS
> - Lucide React
> - Next.js API Routes
> - Zod for validation
> - Vitest for automated testing
>
> *(Followed by detailed requirements for 21-character CIN validation, CIN decoding, FileSure MCA Data API integration using `filesure-openapi.json`, responsive UI, and Vitest unit tests.)*

**Antigravity (summary):**

Inspected the workspace and `filesure-openapi.json`, then scaffolded the Next.js 14 App Router project with TypeScript, Tailwind CSS, Zod, and Vitest. Created:
- `src/lib/cin.ts` — `normalizeCIN()`, `validateCIN()`, `decodeCIN()`, six positional validators, and state/category lookup maps.
- `src/lib/filesure.ts` — `FileSureClient` for calling `GET /v1/companies/{cin}` with `x-api-key`, timeout handling via `AbortController`, and HTTP error mapping.
- `src/app/api/cin/check/route.ts` — `POST /api/cin/check` endpoint using Zod to validate the request body, run CIN validation/decoding, and call FileSure on the server.
- `src/app/page.tsx` — Initial CIN Checker UI with input form, decoded info card, and company details card.
- `src/lib/__tests__/cin.test.ts` — Unit tests for normalization, validation, decoding, and mappings.
- `.env.example` — Template for `FILESURE_API_KEY`, `FILESURE_API_BASE_URL`, and `FILESURE_REQUEST_TIMEOUT_MS`.

**Follow-up:**

> how should i run it

**Antigravity (summary):**

Explained how to install dependencies with `npm install`, optionally copy `.env.example` to `.env.local` with a FileSure API key, and start the app with `npm run dev` on `http://localhost:3000`.

---

## Session 2 – Running Locally, Debugging, and UI Improvements (Dec 26–27, 2026)

**My prompt:**

> run this application

**Antigravity (summary):**

Installed npm packages (`npm install`), resolved a Windows `node_modules` cleanup issue during installation, and started the Next.js dev server.

**Follow-up:**

> the page is not visible please correct it

**Antigravity (summary):**

Checked why `localhost` was timing out and found three bugs:
1. The earlier dev server process had hung during startup.
2. `src/app/globals.css` had `@import "tailwindcss";` (Tailwind v4 syntax), whereas `package.json` uses Tailwind v3 (`^3.4.11`). Replaced it with `@tailwind base; @tailwind components; @tailwind utilities;`.
3. `src/app/page.tsx` had an unused `LinkExternal` import from `lucide-react` that does not exist. Removed it.

Restarted `npm run dev` on `http://localhost:3000` and verified the page returned HTTP `200`.

---

### Improving the UI

**My prompt:**

> please make the page more professional

**Antigravity (summary):**

Checked `tailwind.config.ts` and noticed that `page.tsx` was using undefined color classes like `bg-navy`, `text-navy`, and `bg-amber/5`, which made the primary submit button invisible. Rewrote `src/app/page.tsx` with:
- A clean slate/blue/emerald color palette.
- A live `0 / 21` character counter and automatic uppercase input.
- Clickable sample CIN chips (`L74110KA2013PLC096530`, `U72900MH2018PTC312456`, `L17110MH1973PLC019786`).
- A 6-segment color-coded CIN breakdown bar above two cards (**Decoded Structure** and **MCA Registration Details**).
- Copy CIN / Copy Report buttons with `Copied` confirmation feedback and a built-in **21-Character CIN Format Guide**.

---

### Debugging the API Route

**My prompt:**

> this is what happening when i'm checking the sample cin
> *(Shared screenshot of Next.js Build Error: `Module not found: Can't resolve '@/lib/cin'` in `src/app/api/cin/check/route.ts`)*

**Antigravity:**

Found that `tsconfig.json` was missing `"baseUrl": "."` and `"paths": { "@/*": ["./src/*"] }`. Added the `@/*` path alias to `tsconfig.json`, restarted the dev server, and tested `POST http://localhost:3000/api/cin/check` with `L74110KA2013PLC096530` — it returned HTTP `200` with the decoded CIN JSON.

---

### Checking FileSure API & Free Options

**My prompt:**

> please do this also
> *(Shared screenshot of the MCA Registration Details card showing "Live Lookup Unavailable — FileSure API key is not configured.")*

**Antigravity (summary):**

Explained that live MCA lookups require a real `FILESURE_API_KEY` in `.env.local`, and offered two options: add a FileSure key for live data, or add a demo fallback for the sample CINs.

**Follow-up:**

> can there is some free one available on the internet

**Antigravity (summary):**

Checked available options and explained that there is no keyless live MCA lookup API, but **FileSure itself offers a free Sandbox tier** (`fsk_test_...` keys, no credit card required) which works directly with the existing integration, while `data.gov.in` only offers static bulk MCA datasets.

---

### Testing, Fixes, and Submission Prep

**My prompt:**

> I need to prepare my CIN Checker project for final submission to the company as part of its hiring process. The company has requested FOUR deliverables: 1. LIVE APPLICATION, 2. COMPLETE SOURCE CODE, 3. AI DEVELOPMENT CHATS, 4. APPROXIMATELY 5-MINUTE PROJECT DEMONSTRATION VIDEO...

**Antigravity (summary):**

Audited the project and ran `npm test`, `npx tsc --noEmit`, `npm run lint`, and `npm run build`. Found and fixed a few issues:
- Removed the unused `@vitejs/plugin-react` import from `vitest.config.ts` (package wasn't installed).
- Fixed `src/lib/__tests__/cin.test.ts` (added the missing `validateRegistrationNumber` import and corrected 3 test assertions, including an invalid-state test case that still had `"KA"` at positions 7–8).
- Added `.eslintrc.json` and `.gitignore`, plus a root `README.md`.
- Re-ran all checks: **37/37 Vitest tests passed**, `tsc --noEmit` passed with 0 errors, `npm run lint` passed with 0 errors, and `npm run build` compiled cleanly.
- Created submission documentation inside `CIN-Checker-Submission/`.

---

### GitHub Push & Vercel Deployment

**My prompt:**

> push it to the github and deploy it on the verce;

**Antigravity (summary):**

Initialized Git on `main`, committed all 28 project files (with `node_modules/` and `.next/` ignored), and checked `gh` and `vercel` CLI login status (both were logged out).

**Follow-up:**

> jusr open in the side window

**Antigravity (summary):**

Started `npm run dev` and opened `http://localhost:3000` in the built-in browser pane so I could preview the app directly.

**Follow-up:**

> just push it on the github and vercel

**Antigravity (summary):**

Started the interactive device-code login flow for Vercel (`vercel deploy`), then after I approved it, deployed the app to production as `cin-checker` (passing `--name cin-checker` because the local folder name `CINCHECKER` was uppercase). Live URL: `https://cin-checker-two.vercel.app`.

Then started the GitHub CLI device-code login (`gh auth login`), and after I approved it, created the public repository `https://github.com/Achyutshivam176/cin-checker` and pushed `main`.

---

### Demo Video Preparation

**My prompt:**

> Start: Who you are → What you built → Why you built it.
> Middle: Demonstrate the application → Explain how it works → Explain the technology and testing.
> End: What you achieved → What you learned → Thank the reviewers.
> Don't memorize every sentence. Understand the flow and speak naturally. please give me the content in this way , it should be worth 5 min of video

**Antigravity (summary):**

Prepared a 5-minute speaking flow, beginner-friendly technical explanations, 20 interview Q&As based on the actual code, and a one-page revision sheet in `CIN-Checker-Submission/PRESENTATION-PREP-GUIDE.md`.

**Follow-up:**

> https://drive.google.com/file/d/1CG6q3MynqOnirM4ameJeKwwAq48pM_eX/view?usp=sharing this is the video link and please , form me a message with this link and all the things that is required

**Antigravity (summary):**

Drafted the final submission message combining the Vercel live URL, GitHub repository URL, AI development chats link, and Google Drive video link.
