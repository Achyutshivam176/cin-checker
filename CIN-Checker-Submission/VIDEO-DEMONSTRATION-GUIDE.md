# 5-Minute Video Demonstration Guide — CIN Checker

Use this as a structured outline to explain your project naturally in your own words (like a technical interview walkthrough), not as a word-for-word script.

---

## 0:00–0:40 — Introduction & Problem Statement
- **Screen to show**: The live CIN Checker homepage (`http://localhost:3000` or your deployed Vercel URL).
- **What to demonstrate**: Quick scroll of the clean hero section, input bar, and CIN Format Guide.
- **Key points to explain**:
  - What a CIN is: a 21-character alphanumeric Corporate Identification Number issued by India's Ministry of Corporate Affairs (MCA).
  - The problem: verifying whether a CIN is structurally valid, understanding what each segment means, and looking up official company master data without manually navigating the MCA portal.
  - High-level tech stack: Next.js 14 (App Router), TypeScript, Tailwind CSS, Zod, Vitest, and the FileSure MCA Data API.

## 0:40–1:40 — Live Application Demonstration
- **Screen to show**: The live web app in the browser.
- **What to demonstrate**:
  1. Click one of the sample CIN chips (e.g. `L74110KA2013PLC096530`) — point out the live `21 / 21` counter and loading spinner.
  2. Show the **Valid CIN Structure** summary header and the **6-segment color-coded breakdown bar**.
  3. Show the **Decoded Structure** card and **MCA Registration Details** card.
  4. Click **Copy CIN** and **Copy Report** to show the clipboard confirmation feedback.
  5. Enter an invalid CIN (e.g. `X74110ZZ1800XYZ123456` or a short string) to show clear position-specific error reporting.
- **Key points to explain**: Focus on UX clarity, instant feedback, and graceful handling when live API lookup is unavailable vs. active.

## 1:40–2:40 — CIN Validation & Decoding
- **Screen to show**: Open `src/lib/cin.ts` in your editor.
- **What to demonstrate**: Walk through `normalizeCIN()`, `validateCIN()`, the 6 position validators, and `decodeCIN()`.
- **Technical concepts to explain**:
  - Input normalization (trimming, uppercasing, stripping whitespace).
  - Positional parsing of the 21 characters: Listing (`L`/`U`), 5-char NIC industry code, 2-letter state/UT code (38 mapped codes), 4-digit year (`1900`–current year), 3-letter company category (`PLC`, `PTC`, `GOI`, etc.), and 6-digit ROC registration number.
  - Returning an array of all positional errors at once rather than failing on the first error.

## 2:40–3:40 — Backend Architecture & API Integration
- **Screen to show**: Open `src/app/api/cin/check/route.ts` and `src/lib/filesure.ts`.
- **What to demonstrate**: Trace a `POST /api/cin/check` request from Zod validation → `validateCIN`/`decodeCIN` → `FileSureClient.lookupCompany()`.
- **Technical concepts to explain**:
  - Why the FileSure call runs on the server (`runtime = "nodejs"`): keeps `FILESURE_API_KEY` out of the browser bundle.
  - Defensive networking: `AbortController` timeout (`FILESURE_REQUEST_TIMEOUT_MS`), explicit HTTP status mapping (`401`, `403`, `404`, `429`, `5xx`), and response normalization (`normalizeCompanyData()`).
  - Graceful degradation: if no API key is configured, the API still returns `200` with full structural validation and decoding plus a clear `unavailable` lookup status.

## 3:40–4:30 — Testing & Error Handling
- **Screen to show**: Open `src/lib/__tests__/cin.test.ts` and your terminal running `npm test`, `npx tsc --noEmit`, and `npm run lint`.
- **What to demonstrate**: Run `npm test` live to show all 37 unit tests passing in milliseconds.
- **Technical concepts to explain**:
  - Coverage of normalization edge cases, invalid lengths, invalid state/year/category codes, and mapping completeness.
  - TypeScript strict checking and ESLint verification before production builds.

## 4:30–5:00 — Conclusion
- **Screen to show**: Return to the live app homepage.
- **Key points to mention**:
  - Recap what was built end-to-end: clean full-stack TypeScript app, strict validation/decoding, secure server-side MCA API integration, and automated tests.
  - Mention natural next steps if scaled further (e.g., server-side caching of MCA lookups to reduce API cost, rate limiting, and director DIN lookup).

---

## Likely Technical Interview Questions & Answers (Based on Your Code)

1. **Why did you put the FileSure API call in a Next.js Route Handler instead of calling it directly from React?**
   - Calling it from the browser would expose `FILESURE_API_KEY` in client-side network requests and bundle code, and would also risk CORS issues. Keeping it in `src/app/api/cin/check/route.ts` (`runtime = "nodejs"`) keeps credentials server-only.

2. **How do you handle slow or failing upstream API calls?**
   - `FileSureClient` wraps `fetch` with an `AbortController` timer (`FILESURE_REQUEST_TIMEOUT_MS`, default 10s), clears the timeout in both success and error paths, and maps HTTP status codes (`401`, `403`, `404`, `429`, `5xx`) into user-friendly `LookupResult` statuses (`not_found`, `unavailable`, `error`) without crashing the page.

3. **Why did you use Zod in the API route when you already have `validateCIN()`?**
   - Zod validates the HTTP request contract (`{ cin: string }`) before domain logic runs, returning `400 Bad Request` for malformed JSON or missing fields, while `validateCIN()` handles domain-level CIN rules and returns structured position-by-position errors.

4. **What happens if `FILESURE_API_KEY` is missing in production?**
   - `FileSureClient.isConfigured()` detects the missing key and returns `{ status: "unavailable" }` immediately without making a wasted network call. The UI still displays the full CIN validation and decoded breakdown while clearly noting that live MCA lookup is inactive.

5. **How would you optimize this for high traffic?**
   - Add a short-TTL cache (e.g., Redis or Next.js `unstable_cache`) keyed by normalized CIN so repeated lookups for the same company don't consume FileSure API credits, plus IP-based rate limiting on `/api/cin/check`.
