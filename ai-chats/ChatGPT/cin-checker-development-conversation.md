**You:**

I have been assigned a project to build a CIN Checker web application for Indian companies. I want users to enter a 21-character Corporate Identification Number (CIN), validate its structure, decode its components, and also fetch official company registration details from the MCA register using the FileSure API. I am planning to use Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide React, Zod, and Vitest. Can you help me plan the project and outline the core features we need to build?

* * *

**ChatGPT:**

Absolutely. We should approach **CIN Checker** as a production-quality web application rather than just a form that checks whether a CIN contains 21 characters.

The application should have three main responsibilities:

1. **Validate:** Determine whether an entered Corporate Identification Number follows the Indian MCA CIN structure.
2. **Decode:** Extract meaningful information from the 21-character CIN.
3. **Verify:** Retrieve company registration information through the FileSure MCA Data API and present the results clearly.

The important distinction is that **structural validation and official company verification are two different operations**. A CIN can have a perfectly valid structure without necessarily corresponding to an existing registered company.

# 1. Project overview

**CIN Checker** · (Project blueprint)

**Indian Company CIN Validation & Verification**

A web application for validating, decoding and retrieving Indian company registration information.

![AI-powered Business Verification Solution | Vespia](https://images.openai.com/static-rsc-4/U4ybe6HErnUXS0s8m5dq3W0yQT7RpgByfSTbSkVn7e_kkR3xsDjw8BDvTibhE8OcxkCyLLiO2MPi-FAf4eemjIN8BLgfPQDXesBLdXsv7HBfaHNVSsJzbRdcui3OhJ1HhKwzWo-kQ0-L7znW3M7Hw4bUdDM3p6onIj_uuTaFyTY?purpose=inline)

**CIN Validation**

21-character structural checks

**CIN Decoder**

Extract encoded components

**Company Lookup**

FileSure MCA API integration

**Company Report**

Organized verification results

**Proposed technology stack**

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 |
| Routing | App Router |
| UI | React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Validation | Zod |
| Testing | Vitest |
| API integration | FileSure MCA Data API |

# 2. Core features

I recommend dividing the application into six functional modules.

## Module 1: CIN input and validation

![PEAK | โปรแกรมบัญชีออนไลน์](https://images.openai.com/static-rsc-4/aQeOAwaV9kAi4Wa_eRURTaGrcQHniUnFzagQBShqqL4dF2Rn7HDd_PMA9QlnUV0wK6dIVWiluXwzGO2YX0tM3SShq6_ulnV5Tr9WUdxmupHFwQSqSfWQvUQd7TIcnp2abTWZyEf4fp3TG4xuc3uVBFi16RHlYsvWPGRBy57Lyjo?purpose=inline)

This is the primary entry point.

**Features:**

- Input field accepting a CIN.
- Automatically convert lowercase characters to uppercase.
- Remove leading, trailing and internal whitespace.
- Validate the exact 21-character length.
- Validate individual character positions.
- Provide meaningful validation errors.
- Prevent API requests for structurally invalid CINs.

Example CIN:

`U72900TN2020PTC123456`

The user should receive immediate feedback without needing to submit the form for every validation check.

## Module 2: CIN decoding engine

This is one of the most important parts of the application.

A standard Indian CIN contains 21 characters.

| Position | Length | Meaning |
| --- | --- | --- |
| 1 | 1 | Listing status |
| 2–6 | 5 | Industry/NIC code |
| 7–8 | 2 | State code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Company type |
| 16–21 | 6 | Registration number |

The decoder should extract these components and translate encoded values into human-readable information.

For example:

| Component | Decoded value |
| --- | --- |
| Listing status | Unlisted |
| NIC code | 72900 |
| State | Tamil Nadu |
| Incorporation year | 2020 |
| Company type | Private Limited |
| Registration number | 123456 |

The decoded information should appear in a visually organized result section.

**Important:** Keep decoding separate from API verification. Decoding interprets the CIN itself; the MCA lookup confirms company details against external records.

## Module 3: FileSure MCA API integration

![Managed Corporation | Ownr](https://images.openai.com/static-rsc-4/GtPVYJxyt_n-wzrL41eZFCuOqVzyt_oL-TM_HQWvHXVHXak7uk4kVSqcKO10g9P4jRCA0qS8QTdBUD825vcf7_WfyXzroMMtAG8rveUITjQCTsT04FEhIrxaAwDje9aZLw7FmgZFLHeYDAtk3jhBgkluXb37gc0oaANvb2e5jZc?purpose=inline)

This module connects the application to the external company registry data provider.

According to the current [FileSure API documentation](https://www.filesure.in/api-platform?utm_source=chatgpt.com), the company master-data endpoint is:

(GET) · **Company master data**

`https://api.filesure.in/v1/companies/{cin}`

---

**Authentication header**

`x-api-key: YOUR_SECRET_TOKEN`

The API accepts CIN, FCIN and LLPIN identifiers. For this project, we will initially support 21-character CINs only.

**Expected functionality:**

1. User enters a CIN.
2. Frontend performs structural validation.
3. Backend receives the valid CIN.
4. Backend makes a request to FileSure.
5. FileSure returns company master data.
6. Backend validates and normalizes the response.
7. Frontend displays the company information.

**Information to display:**

| Field | Description |
| --- | --- |
| Company name | Registered company name |
| CIN | Corporate Identification Number |
| Company status | Active or other reported status |
| Date of incorporation | Registration date |
| Company category | Company limited by shares, etc. |
| Class of company | Private, public, etc. |
| Registered address | Official registered address |
| Authorized capital | Authorized share capital |
| Paid-up capital | Paid-up share capital |
| Directors | Available director information |
| Charges | Available company charge information |

The actual availability of fields depends on the API response.

**Important API considerations:**

- Keep the API key in `.env.local`.
- Never expose the API key in frontend JavaScript.
- Use a Next.js Route Handler as the API intermediary.
- Implement request timeouts.
- Handle HTTP errors and unexpected responses.
- Avoid unnecessary duplicate API requests.
- Display loading, success and failure states.

FileSure currently documents a ₹5 charge for a successful company master-data lookup, and test keys are restricted to sandbox entities. Account for this when testing and deploying. 

[FileSure API](https://api.filesure.in/portal/docs?utm_source=chatgpt.com) · [FileSure API Platform](https://www.filesure.in/api-platform?utm_source=chatgpt.com)

## Module 4: Company verification results

Once the API responds successfully, the application should display a company profile.

I recommend separating the results into four sections.

**Company profile** · (Illustrative UI)

**CARS24 SERVICES PRIVATE LIMITED**

U74999HR2015FTC056386

(Active) · (Private Company)

---

Incorporation date

**08 Dec 2015**

Company class

**Private**

Company category

**Limited by shares**

Data source

**FileSure**

---

**Registered address**

Display the registered address returned by the API.

**Additional information**

- Capital details
- Directors and designation
- Charges and associated information
  Illustrative presentation based on FileSure's documented sandbox example, not a live verification.

Recommended result tabs:

- Overview
- CIN Breakdown
- Directors
- Charges

Only show tabs and fields for which the API provides data.

## Module 5: Error handling and user feedback

A good CIN Checker must explain exactly why an operation failed.

| Situation | Expected message |
| --- | --- |
| Empty input | Please enter a CIN |
| Invalid length | CIN must contain exactly 21 characters |
| Invalid listing status | Must start with L or U |
| Invalid state code | Unrecognized state code |
| Invalid year | Invalid incorporation year |
| Invalid company type | Unrecognized company type code |
| Company not found | No matching company record found |
| Invalid API key | API authentication failed |
| Insufficient balance | API provider balance is insufficient |
| Network timeout | Unable to retrieve company information |

Keep validation errors separate from API errors.

For example, a valid-looking CIN that returns a 404 should not be reported as an invalid CIN structure.

## Module 6: User experience and additional features

These features will make the application more complete:

- Copy CIN to clipboard.
- Copy individual decoded fields.
- Clear search.
- Search history within the current session.
- Responsive mobile layout.
- Loading skeletons.
- Toast notifications.
- Download company information as PDF (optional).
- Accessibility and keyboard navigation.

I would prioritize the first five core modules before implementing PDF export or search history.

---

# 3. CIN validation logic

This deserves particular attention because it is the foundation of the application.

The validation engine should use independent checks rather than one large regular expression.

Based on the established CIN structure, we can define six positional validations. 

[MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf?utm_source=chatgpt.com#page=23) · [MoSPI](https://mospi.gov.in/sites/default/files/publication_reports/Instruction.pdf?utm_source=chatgpt.com#page=3)

| Position | Validation |
| --- | --- |
| 1 | L or U |
| 2–6 | Five-digit NIC industry code |
| 7–8 | Valid Indian state/UT code |
| 9–12 | Four-digit incorporation year |
| 13–15 | Recognized company type code |
| 16–21 | Six-digit registration number |

Suggested validation sequence:

**User enters CIN**

↓

**Normalize CIN**

Trim, remove whitespace, uppercase

↓

**Check length = 21**

↓

**Run six positional validators**

↓

**Valid**

Decode and continue to API lookup

**Invalid**

Return field-specific errors

One important distinction: a five-digit NIC code should be checked against the appropriate code reference, not merely accepted because it contains five digits. Likewise, company type codes should use a maintained mapping.

Also, structural validity does not establish that the company exists. Only the subsequent registry lookup can provide that evidence.

# 4. Recommended application architecture

I recommend a simple three-layer architecture.

**Frontend — Next.js / React**

Input form · Validation feedback · Decoded CIN · Company profile

↓

**Backend — Next.js Route Handlers**

Request validation · API authentication · Error handling · Response normalization

↓

**External service — FileSure**

MCA company master data · Registration details · Directors · Charges

### Suggested project structure

I would organize the codebase like this:

```text
cin-checker/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   └── api/
│   │       └── company/
│   │           └── [cin]/
│   │               └── route.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── cin/
│   │   │   ├── CINInput.tsx
│   │   │   ├── CINValidator.tsx
│   │   │   ├── CINDecoder.tsx
│   │   │   └── CINBreakdown.tsx
│   │   │
│   │   └── company/
│   │       ├── CompanyProfile.tsx
│   │       ├── CompanyOverview.tsx
│   │       ├── DirectorsList.tsx
│   │       └── ChargesList.tsx
│   │
│   ├── lib/
│   │   ├── cin.ts
│   │   ├── cin-mappings.ts
│   │   ├── filesure.ts
│   │   ├── schemas.ts
│   │   └── utils.ts
│   │
│   ├── types/
│   │   ├── cin.ts
│   │   └── company.ts
│   │
│   └── test/
│       ├── cin.test.ts
│       ├── schemas.test.ts
│       └── filesure.test.ts
│
├── .env.local
├── .env.example
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vitest.config.ts
```

### Responsibilities of important files

| File | Responsibility |
| --- | --- |
| `cin.ts` | CIN normalization, validation and decoding |
| `cin-mappings.ts` | State codes, company types and NIC references |
| `schemas.ts` | Zod schemas |
| `filesure.ts` | External API communication |
| `route.ts` | Secure backend API endpoint |
| `CompanyProfile.tsx` | Display company information |
| `cin.test.ts` | CIN validation and decoding tests |

# 5. API implementation design

The frontend should communicate only with your backend.

For example:

**Frontend request**

```http
GET /api/company/U72900TN2020PTC123456
```

**Backend implementation flow**

```typescript
// src/app/api/company/[cin]/route.ts

import { NextRequest, NextResponse } from "next/server";
import { validateAndDecodeCIN } from "@/lib/cin";
import { getCompanyDetails } from "@/lib/filesure";

export async function GET(
  request: NextRequest,
  { params }: { params: { cin: string } }
) {
  const result = validateAndDecodeCIN(params.cin);

  if (!result.isValid) {
    return NextResponse.json(
      { success: false, errors: result.errors },
      { status: 400 }
    );
  }

  try {
    const company = await getCompanyDetails(result.normalizedCIN);

    return NextResponse.json({
      success: true,
      decoded: result.decoded,
      company,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to retrieve company details" },
      { status: 502 }
    );
  }
}
```

This is an architectural example. The actual implementation should additionally validate API response schemas, handle timeouts, distinguish provider error codes and avoid exposing internal exceptions.

**Environment configuration**

```env
FILESURE_API_KEY=your_api_key
FILESURE_BASE_URL=https://api.filesure.in/v1
```

Never prefix the API key with `NEXT_PUBLIC_`.

For FileSure's exact request format and response structure, use its [developer documentation](https://api.filesure.in/portal/docs?utm_source=chatgpt.com).

# 6. Testing strategy using Vitest

Testing is particularly important because the application relies on positional CIN validation.

I recommend dividing testing into three categories.

**A. CIN validation tests**

| Test case | Expected result |
| --- | --- |
| Correct 21-character CIN | Valid |
| 20-character CIN | Invalid |
| 22-character CIN | Invalid |
| Lowercase CIN | Normalized |
| CIN with whitespace | Normalized |
| Invalid listing status | Invalid |
| Invalid state code | Invalid |
| Invalid incorporation year | Invalid |
| Invalid company type | Invalid |
| Non-numeric registration number | Invalid |

**B. Decoder tests**

Verify that each individual component is extracted correctly.

For example:

```typescript
const cin = "U72900TN2020PTC123456";

expect(decoded.listingStatus).toBe("U");
expect(decoded.industryCode).toBe("72900");
expect(decoded.stateCode).toBe("TN");
expect(decoded.incorporationYear).toBe(2020);
expect(decoded.companyType).toBe("PTC");
expect(decoded.registrationNumber).toBe("123456");
```

**C. API integration tests**

Mock FileSure responses and test:

- Successful company lookup.
- Company not found.
- Invalid API credentials.
- Insufficient API balance.
- Network timeout.
- Malformed JSON response.
- Missing optional company fields.

Avoid making paid FileSure requests during automated unit tests.

# 7. Development roadmap

I would build the project in the following sequence.

1. **Phase 1 — Project setup**
  (Foundation)
  - Initialize Next.js 14.
  - Configure TypeScript and Tailwind.
  - Install dependencies.
  - Configure Vitest.
  - Create the folder structure.
2. **Phase 2 — CIN engine**
  (Core logic)
  - Implement normalization.
  - Implement six positional validators.
  - Create mapping dictionaries.
  - Implement CIN decoding.
  - Write unit tests.
3. **Phase 3 — User interface**
  - Build the homepage.
  - Create CIN input and validation feedback.
  - Display decoded components.
  - Implement responsive layouts.
4. **Phase 4 — FileSure integration**
  - Configure API credentials.
  - Implement backend API client.
  - Build Route Handler.
  - Validate API responses.
  - Implement error handling.
5. **Phase 5 — Company profile**
  - Build company overview.
  - Display registration information.
  - Add directors and charges sections.
  - Add copy functionality.
6. **Phase 6 — Quality assurance and deployment**
  - Run unit and integration tests.
  - Test real sandbox API calls.
  - Test mobile responsiveness.
  - Check security and environment configuration.
  - Deploy to Vercel.

# 8. Project completion checklist

These should be the minimum acceptance criteria before calling the application complete.

**Acceptance criteria** · (0/12 completed)

- [ ] User can enter a 21-character CIN.

- [ ] Input is automatically normalized.

- [ ] All six CIN components are validated.

- [ ] Invalid CINs produce meaningful errors.

- [ ] Valid CINs are decoded correctly.

- [ ] FileSure API is called only after validation.

- [ ] API key remains server-side.

- [ ] Company master data is displayed correctly.

- [ ] API failures are handled gracefully.

- [ ] Application works on mobile and desktop.

- [ ] Vitest test suite passes.

- [ ] Application is deployed and publicly accessible.

# 9. My recommendation: What to build first

Don't start by integrating the FileSure API or designing the complete dashboard.

Build the application in this order:

1. Make the CIN validation engine work independently.
2. Make the decoder return accurate structured results.
3. Build the frontend around those results.
4. Integrate FileSure through the backend.
5. Add company profile information.
6. Test the complete application.

This reduces debugging complexity because you can establish that your own CIN logic works before introducing an external dependency.

**One additional technical consideration:** Label the results as registry data retrieved through FileSure, rather than claiming that your application directly connects to the MCA government portal. FileSure documents its data as MCA master data, but it is the intermediary API provider. 

[FileSure API Platform](https://www.filesure.in/api-platform?utm_source=chatgpt.com) · [FileSure API](https://api.filesure.in/portal/docs?utm_source=chatgpt.com)

---

## 10. Let's establish the project implementation baseline

Since you are planning to use Antigravity for development, I suggest treating this blueprint as the master project specification. We can then break implementation into small, sequential development prompts, with each stage producing working code and tests before moving forward.

The first milestone should be:

**Milestone 1: Build and test the complete CIN validation and decoding engine in `src/lib/cin.ts`, with no external API dependency.**

That gives us a reliable foundation for everything else.

I can help you take this from the initial Next.js setup all the way to a tested, deployed CIN Checker application.

* * *

**You:**

That makes sense. Since this is a stateless verification utility without user accounts or saved history, I don't think we need a database. How should I structure the folders and files in Next.js App Router to cleanly separate the pure CIN validation/decoding logic, the FileSure API client, the server-side API route, and the React frontend?

* * *

**ChatGPT:**

You're absolutely right. **CIN Checker does not need a database.** Since it is a stateless verification utility, we can process each request independently without storing user information, search history, or company records.

I recommend a modular architecture using Next.js 14 App Router, with a strict separation between business logic, external API communication, server-side processing, and frontend components.

# 1. Recommended folder structure

I would use the following structure:

```text
cin-checker/
│
├── public/
│   ├── logo.svg
│   └── favicon.ico
│
├── src/
│   │
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   └── api/
│   │       └── company/
│   │           └── [cin]/
│   │               └── route.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── cin/
│   │   │   ├── CINInput.tsx
│   │   │   ├── CINValidator.tsx
│   │   │   ├── CINBreakdown.tsx
│   │   │   └── CINResults.tsx
│   │   │
│   │   ├── company/
│   │   │   ├── CompanyProfile.tsx
│   │   │   ├── CompanyOverview.tsx
│   │   │   ├── DirectorsList.tsx
│   │   │   └── ChargesList.tsx
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Input.tsx
│   │       └── Loader.tsx
│   │
│   ├── lib/
│   │   ├── cin/
│   │   │   ├── normalize.ts
│   │   │   ├── validate.ts
│   │   │   ├── decode.ts
│   │   │   ├── mappings.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── filesure/
│   │   │   ├── client.ts
│   │   │   ├── schemas.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── schemas/
│   │   │   └── api.ts
│   │   │
│   │   └── utils.ts
│   │
│   ├── types/
│   │   ├── cin.ts
│   │   ├── company.ts
│   │   └── api.ts
│   │
│   └── test/
│       ├── cin/
│       │   ├── normalize.test.ts
│       │   ├── validate.test.ts
│       │   └── decode.test.ts
│       │
│       └── filesure/
│           └── client.test.ts
│
├── .env.local
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── vitest.config.ts
```

This structure is intentionally modular without introducing unnecessary complexity.

# 2. Understanding the four main layers

**Layer 1: Frontend**

`src/components/` and `src/app/page.tsx`

Handles user input, interactions, loading states and result presentation.

↓

**Layer 2: CIN business logic**

`src/lib/cin/`

Pure TypeScript functions for normalization, validation, and decoding. No network requests or React dependencies.

↓

**Layer 3: API route**

`src/app/api/company/[cin]/route.ts`

Receives requests, validates input, invokes the API client and returns normalized JSON.

↓

**Layer 4: FileSure integration**

`src/lib/filesure/`

Handles external HTTP requests, authentication, response parsing and provider errors.

One important architectural detail: the CIN engine is independent of the API route. It can be called by both the frontend and backend where appropriate, although the backend must always repeat validation before making an external request.

# 3. Responsibilities of each important file

### A. CIN validation and decoding

Location: `src/lib/cin/`

| File | Responsibility |
| --- | --- |
| `normalize.ts` | Trim, uppercase and remove whitespace |
| `validate.ts` | Validate all six CIN components |
| `decode.ts` | Extract individual CIN components |
| `mappings.ts` | State, NIC and company type mappings |
| `index.ts` | Export public CIN functions |

These should be pure functions.

For example:

```typescript
// normalize.ts

export function normalizeCIN(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, "")
    .toUpperCase();
}
```

```typescript
// index.ts

export { normalizeCIN } from "./normalize";
export { validateCIN } from "./validate";
export { decodeCIN } from "./decode";
```

The goal is to make the CIN engine independently testable without Next.js, React, or FileSure.

### B. FileSure API client

Location: `src/lib/filesure/`

| File | Responsibility |
| --- | --- |
| `client.ts` | HTTP requests to FileSure |
| `schemas.ts` | Zod schemas for API responses |
| `index.ts` | Export API client functions |

Example:

```typescript
// client.ts

import "server-only";

const BASE_URL = process.env.FILESURE_BASE_URL;
const API_KEY = process.env.FILESURE_API_KEY;

export async function getCompanyDetails(cin: string) {
  if (!BASE_URL || !API_KEY) {
    throw new Error("FileSure configuration missing");
  }

  const response = await fetch(
    `${BASE_URL}/companies/${encodeURIComponent(cin)}`,
    {
      method: "GET",
      headers: {
        "x-api-key": API_KEY,
        "Accept": "application/json",
      },
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(`FileSure request failed: ${response.status}`);
  }

  const data: unknown = await response.json();

  // Validate and normalize using Zod here.
  return data;
}
```

The `server-only` import is particularly useful. It prevents accidental imports of this module into client-side components.

The above is a starting implementation; the exact response parsing and error classification should follow FileSure's actual API schema.

### C. Server-side API route

Location:

`src/app/api/company/[cin]/route.ts`

Its job is to coordinate the other layers, not contain all the business logic itself.

Expected flow:

1. Receive CIN.
2. Normalize input.
3. Validate CIN.
4. Decode CIN.
5. Call FileSure.
6. Validate API response.
7. Return JSON.

Example response:

```json
{
  "success": true,
  "data": {
    "cin": "U72900TN2020PTC123456",
    "decoded": {
      "listingStatus": "Unlisted",
      "industryCode": "72900",
      "state": "Tamil Nadu",
      "incorporationYear": 2020,
      "companyType": "Private Limited",
      "registrationNumber": "123456"
    },
    "company": {}
  }
}
```

The empty `company` object is illustrative; the real response should contain the normalized provider fields.

### D. React frontend

Location: `src/components/`

Keep components focused on presentation.

| Component | Responsibility |
| --- | --- |
| `CINInput` | Input and submit button |
| `CINValidator` | Validation feedback |
| `CINBreakdown` | Decoded CIN details |
| `CINResults` | Results layout |
| `CompanyProfile` | Company master data |
| `DirectorsList` | Director information |
| `ChargesList` | Charge information |

I recommend using `"use client"` only where necessary, such as interactive input and result components.

Keep `layout.tsx` and the main page as Server Components wherever possible.

# 4. Request flow: How everything connects

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant R as Next.js API Route
    participant C as CIN Engine
    participant A as FileSure Client
    participant M as FileSure API

    U->>F: Enter CIN
    F->>R: GET /api/company/[cin]
    R->>C: Normalize and validate
    C-->>R: Validation and decoded data
    alt Invalid CIN
        R-->>F: 400 Validation errors
    else Valid CIN
        R->>A: Request company details
        A->>M: Authenticated API request
        M-->>A: Company master data
        A-->>R: Validated company response
        R-->>F: Decoded CIN + company details
    end
    F-->>U: Display results
```

# 5. Environment variables

Keep configuration minimal.

`.env.example`

```env
FILESURE_API_KEY=
FILESURE_BASE_URL=https://api.filesure.in/v1
```

`.env.local` contains the actual credentials and must never be committed to Git.

Also make sure `.gitignore` includes:

```gitignore
.env
.env.local
.env.*.local
```

# 6. Dependencies

These are the main dependencies I would install:

```bash
npm install zod lucide-react server-only
```

Development dependencies:

```bash
npm install -D vitest @vitejs/plugin-react \
  @testing-library/react \
  @testing-library/jest-dom \
  jsdom
```

Next.js, React, TypeScript and Tailwind are included in the initial Next.js project setup.

# 7. Architectural decisions I recommend

| Decision | Recommendation |
| --- | --- |
| Database | Not required |
| Authentication | Not required |
| Search history | Not persisted |
| CIN engine | Pure TypeScript |
| External API | Server-side only |
| API validation | Zod |
| Testing | Vitest |
| API caching | Disabled for verification requests |
| State management | React state |
| Deployment | Vercel |

One security consideration: even without accounts or a database, implement basic rate limiting on the company lookup endpoint. Since FileSure lookups may incur charges, you don't want someone repeatedly calling your API and consuming your balance. Also avoid logging complete provider responses or sensitive configuration.

---

# 8. Recommended implementation order

I would use these development milestones:

| Milestone | Deliverable |
| --- | --- |
| M1 | Next.js setup and folder structure |
| M2 | CIN normalization, validation and decoding |
| M3 | Vitest coverage for CIN engine |
| M4 | FileSure API client and Zod schemas |
| M5 | Next.js API Route Handler |
| M6 | Frontend input and decoded results |
| M7 | Company profile and additional details |
| M8 | Integration testing and deployment |

(Final recommendation)

**Keep `lib/cin` and `lib/filesure` completely independent.** The CIN engine should never know that FileSure exists, and the FileSure client should never be responsible for determining whether a CIN follows the correct Indian CIN structure.

That separation will make your project easier to debug, test, explain during your project review, and extend in the future.

My suggestion is to start with Milestone 1 and then implement `src/lib/cin/` thoroughly before moving to the API integration.

* * *

**You:**

Now let's start implementing the CIN validation and decoding logic in `src/lib/cin.ts`. A standard Indian CIN has 21 characters: position 1 is listing status (L or U), positions 2–6 are the 5-character NIC industry code, positions 7–8 are the 2-letter Indian state/UT code, positions 9–12 are the 4-digit incorporation year, positions 13–15 are the 3-letter company category (like PLC, PTC, GOI), and positions 16–21 are the 6-digit ROC registration number. I want to normalize input first (trim, uppercase, strip spaces) and validate each segment separately so we can return all positional errors at once. How should we write `normalizeCIN()`, `validateCIN()`, and `decodeCIN()`?

* * *

**ChatGPT:**

For `src/lib/cin.ts`, I recommend implementing all three functions as **pure TypeScript functions**, without React, Next.js, FileSure, or database dependencies.

The key design decision is to make `validateCIN()` perform all independent positional checks and return every detected error rather than stopping at the first failure.

We'll implement\:

1. `normalizeCIN()` – clean and standardize the input.
2. `validateCIN()` – validate length and all six segments, collecting errors.
3. `decodeCIN()` – extract meaningful information from a structurally valid CIN.

One important detail: a five-digit NIC code passing a numeric format check does not prove it is an officially assigned NIC code. Similarly, a structurally valid CIN does not prove that the company exists. Those checks belong to separate reference-data and FileSure verification stages.

# 1\. Complete implementation — `src/lib/cin.ts`

The following is a self-contained implementation suitable for your initial project version.

```typescript
// src/lib/cin.ts

// ============================================
// 1. TYPES
// ============================================

export interface CINValidationError {
  field: string;
  position: string;
  code: string;
  message: string;
}

export interface CINValidationResult {
  isValid: boolean;
  normalizedCIN: string;
  errors: CINValidationError[];
}

export interface CINDecoded {
  cin: string;
  listingStatus: string;
  listingStatusLabel: string;
  industryCode: string;
  stateCode: string;
  state: string;
  incorporationYear: number;
  companyType: string;
  companyTypeLabel: string;
  registrationNumber: string;
}

// ============================================
// 2. REFERENCE MAPPINGS
// ============================================

const STATE_CODES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
};

const LISTING_STATUS: Record<string, string> = {
  L: "Listed",
  U: "Unlisted",
};

const COMPANY_TYPES: Record<string, string> = {
  FLC: "Foreign Limited Company",
  FTC: "Foreign Company",
  GOI: "Government of India Company",
  NPL: "Not-for-Profit Company",
  OPC: "One Person Company",
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  SGC: "State Government Company",
};

// ============================================
// 3. NORMALIZE CIN
// ============================================

/**
 * Normalizes a CIN by:
 * - Trimming leading/trailing whitespace
 * - Removing all internal whitespace
 * - Converting characters to uppercase
 */
export function normalizeCIN(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, "")
    .toUpperCase();
}

// ============================================
// 4. VALIDATE CIN
// ============================================

/**
 * Validates all six CIN segments independently.
 * Returns all detected errors instead of stopping
 * after the first failed validation.
 */
export function validateCIN(
  input: string,
  currentYear: number = new Date().getFullYear()
): CINValidationResult {
  const cin = normalizeCIN(input);
  const errors: CINValidationError[] = [];

  // ------------------------------------------
  // Length validation
  // ------------------------------------------

  if (cin.length !== 21) {
    errors.push({
      field: "length",
      position: "1-21",
      code: "INVALID_LENGTH",
      message: `CIN must contain exactly 21 characters. Received ${cin.length}.`,
    });
  }

  // ------------------------------------------
  // Segment 1: Listing status (Position 1)
  // ------------------------------------------

  const listingStatus = cin.slice(0, 1);

  if (!["L", "U"].includes(listingStatus)) {
    errors.push({
      field: "listingStatus",
      position: "1",
      code: "INVALID_LISTING_STATUS",
      message: "Listing status must be L (Listed) or U (Unlisted).",
    });
  }

  // ------------------------------------------
  // Segment 2: NIC code (Positions 2-6)
  // ------------------------------------------

  const industryCode = cin.slice(1, 6);

  if (!/^\d{5}$/.test(industryCode)) {
    errors.push({
      field: "industryCode",
      position: "2-6",
      code: "INVALID_NIC_CODE",
      message: "Industry code must contain exactly 5 numeric digits.",
    });
  }

  // ------------------------------------------
  // Segment 3: State code (Positions 7-8)
  // ------------------------------------------

  const stateCode = cin.slice(6, 8);

  if (!/^[A-Z]{2}$/.test(stateCode)) {
    errors.push({
      field: "stateCode",
      position: "7-8",
      code: "INVALID_STATE_FORMAT",
      message: "State code must contain exactly 2 uppercase letters.",
    });
  } else if (!STATE_CODES[stateCode]) {
    errors.push({
      field: "stateCode",
      position: "7-8",
      code: "UNKNOWN_STATE_CODE",
      message: `Unrecognized Indian state/UT code: ${stateCode}.`,
    });
  }

  // ------------------------------------------
  // Segment 4: Incorporation year (Positions 9-12)
  // ------------------------------------------

  const yearString = cin.slice(8, 12);
  const year = Number(yearString);

  if (!/^\d{4}$/.test(yearString)) {
    errors.push({
      field: "incorporationYear",
      position: "9-12",
      code: "INVALID_YEAR_FORMAT",
      message: "Incorporation year must contain exactly 4 digits.",
    });
  } else if (year < 1900 || year > currentYear) {
    errors.push({
      field: "incorporationYear",
      position: "9-12",
      code: "INVALID_YEAR_RANGE",
      message: `Incorporation year must be between 1900 and ${currentYear}.`,
    });
  }

  // ------------------------------------------
  // Segment 5: Company type (Positions 13-15)
  // ------------------------------------------

  const companyType = cin.slice(12, 15);

  if (!/^[A-Z]{3}$/.test(companyType)) {
    errors.push({
      field: "companyType",
      position: "13-15",
      code: "INVALID_COMPANY_TYPE_FORMAT",
      message: "Company type must contain exactly 3 uppercase letters.",
    });
  }

  // ------------------------------------------
  // Segment 6: Registration number (Positions 16-21)
  // ------------------------------------------

  const registrationNumber = cin.slice(15, 21);

  if (!/^\d{6}$/.test(registrationNumber)) {
    errors.push({
      field: "registrationNumber",
      position: "16-21",
      code: "INVALID_REGISTRATION_NUMBER",
      message: "ROC registration number must contain exactly 6 digits.",
    });
  }

  return {
    isValid: errors.length === 0,
    normalizedCIN: cin,
    errors,
  };
}

// ============================================
// 5. DECODE CIN
// ============================================

/**
 * Decodes a structurally valid CIN into
 * human-readable components.
 *
 * Returns null if structural validation fails.
 */
export function decodeCIN(
  input: string,
  currentYear: number = new Date().getFullYear()
): CINDecoded | null {
  const validation = validateCIN(input, currentYear);

  if (!validation.isValid) {
    return null;
  }

  const cin = validation.normalizedCIN;

  const listingStatus = cin[0];
  const industryCode = cin.slice(1, 6);
  const stateCode = cin.slice(6, 8);
  const incorporationYear = Number(cin.slice(8, 12));
  const companyType = cin.slice(12, 15);
  const registrationNumber = cin.slice(15, 21);

  return {
    cin,
    listingStatus,
    listingStatusLabel: LISTING_STATUS[listingStatus],
    industryCode,
    stateCode,
    state: STATE_CODES[stateCode],
    incorporationYear,
    companyType,
    companyTypeLabel:
      COMPANY_TYPES[companyType] ?? "Unmapped company type",
    registrationNumber,
  };
}
```

# 2\. How to use the functions

You can import all three functions from the same file\:

```typescript
import {
  normalizeCIN,
  validateCIN,
  decodeCIN,
} from "@/lib/cin";
```

### Example 1: Normalization

```typescript
const result = normalizeCIN("  u72900 tn2020 ptc123456  ");

console.log(result);

// U72900TN2020PTC123456
```

### Example 2: Validation

```typescript
const result = validateCIN("U72900TN2020PTC123456");

console.log(result);
```

Expected output\:

```json
{
  "isValid": true,
  "normalizedCIN": "U72900TN2020PTC123456",
  "errors": []
}
```

For an invalid CIN\:

```typescript
const result = validateCIN("X72ABCXX20ABXYZ12ABCD");

console.log(result.errors);
```

The returned errors will identify the individual invalid segments instead of stopping at the first error.

### Example 3: Decoding

```typescript
const decoded = decodeCIN("U72900TN2020PTC123456");

if (decoded) {
  console.log(decoded);
}
```

Expected output\:

```json
{
  "cin": "U72900TN2020PTC123456",
  "listingStatus": "U",
  "listingStatusLabel": "Unlisted",
  "industryCode": "72900",
  "stateCode": "TN",
  "state": "Tamil Nadu",
  "incorporationYear": 2020,
  "companyType": "PTC",
  "companyTypeLabel": "Private Limited Company",
  "registrationNumber": "123456"
}
```

# 3\. Important improvements before finalizing

I would make three considerations before treating this as production-ready.

**1\. Incorporation year**

The example currently uses 1900 as its minimum year. Historically, Indian companies existed before 1900, so this should not be treated as a universal CIN rule. Consider using 1857 as a configurable lower bound or validating only that the year is a plausible four-digit year.

**2\. State code mappings**

The mapping is an initial reference list. Historical CINs and administrative reorganizations require careful handling. Verify accepted codes against actual MCA records, including legacy codes such as OR, DD and DN.

**3\. Company type validation**

The current implementation validates the three-letter format but does not reject every unmapped category. This is intentional: an incomplete mapping should not incorrectly reject a potentially legitimate CIN.

Similarly, five numeric NIC digits are not proof that the NIC code is officially assigned.

# 4\. Suggested Vitest tests

Create `src/test/cin.test.ts`\:

```typescript
import { describe, it, expect } from "vitest";

import {
  normalizeCIN,
  validateCIN,
  decodeCIN,
} from "@/lib/cin";

describe("CIN Normalization", () => {
  it("should uppercase CIN", () => {
    expect(normalizeCIN("u72900tn2020ptc123456"))
      .toBe("U72900TN2020PTC123456");
  });

  it("should remove whitespace", () => {
    expect(normalizeCIN(" U72900 TN2020 PTC123456 "))
      .toBe("U72900TN2020PTC123456");
  });
});

describe("CIN Validation", () => {
  it("should accept a structurally valid CIN", () => {
    expect(validateCIN("U72900TN2020PTC123456").isValid)
      .toBe(true);
  });

  it("should reject incorrect length", () => {
    const result = validateCIN("U72900TN2020PTC12345");

    expect(result.isValid).toBe(false);
    expect(result.errors.some(
      error => error.code === "INVALID_LENGTH"
    )).toBe(true);
  });

  it("should collect multiple positional errors", () => {
    const result = validateCIN("X72ABCXX20ABXYZ12ABCD");

    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(1);
  });
});

describe("CIN Decoding", () => {
  it("should decode a valid CIN correctly", () => {
    const result = decodeCIN("U72900TN2020PTC123456");

    expect(result).not.toBeNull();
    expect(result?.state).toBe("Tamil Nadu");
    expect(result?.incorporationYear).toBe(2020);
    expect(result?.companyType).toBe("PTC");
    expect(result?.registrationNumber).toBe("123456");
  });

  it("should return null for invalid CIN", () => {
    expect(decodeCIN("INVALID")).toBeNull();
  });
});
```

Run\:

```bash
npx vitest run
```

---

# 5\. Definition of done for this milestone

Before moving to FileSure integration, verify\:

- [ ] Normalization works correctly.
- [ ] All six segments are independently validated.
- [ ] Multiple errors are returned together.
- [ ] Valid CINs decode into the correct components.
- [ ] Invalid CINs cannot be decoded.
- [ ] State and company type mappings are maintained.
- [ ] All unit tests pass.

**My recommendation\:** Keep this implementation in one `cin.ts` file for the initial milestone, as requested. Once it becomes larger, you can split it into `normalize.ts`, `validate.ts`, `decode.ts` and `mappings.ts` without changing the public function interfaces.

This gives us a clean, independently testable CIN engine before we introduce the FileSure API.

* * *

**You:**

For `decodeCIN()`, I want to map the 2-letter state codes to full Indian state and union territory names (all 38 codes including KA, MH, DL, TG, LA, JK) and map the 3-letter company categories (`PLC`, `PTC`, `GOI`, `SGC`, `GAP`, `GAT`, `FTC`, `FUL`, `ULL`) to readable descriptions. Also, for the incorporation year validator, should we check dynamically against `new Date().getFullYear()` with a lower bound of 1900?

* * *

**ChatGPT:**

Yes. I would make two adjustments before finalizing the decoder:

1. Use a comprehensive state/UT mapping that includes historical codes and newer codes such as `TG`, `LA`, `OD`, and `UK`.
2. Use `new Date().getFullYear()` dynamically for the upper year limit, but **I would not use 1900 as the lower limit**.

There is an important distinction between validating the CIN's structure and validating whether its encoded information corresponds to a real MCA record.

The Ministry of Statistics and Programme Implementation's CIN documentation confirms the six-part structure and documents company ownership codes including `PLC`, `PTC`, `GOI`, `SGC`, `FTC`, `GAP`, `GAT`, and `ULL`. 

[mahaces.maharashtra.gov.in](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf?utm_source=chatgpt.com#page=25) · [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf?utm_source=chatgpt.com#page=4)

# 1. State and union territory mapping

For the 38-code compatibility mapping, use the following:

| Code | State / UT |
| --- | --- |
| AN | Andaman and Nicobar Islands |
| AP | Andhra Pradesh |
| AR | Arunachal Pradesh |
| AS | Assam |
| BR | Bihar |
| CH | Chandigarh |
| CG | Chhattisgarh |
| DD | Daman and Diu (legacy) |
| DL | Delhi |
| DN | Dadra and Nagar Haveli (legacy) |
| GA | Goa |
| GJ | Gujarat |
| HP | Himachal Pradesh |
| HR | Haryana |
| JH | Jharkhand |
| JK | Jammu and Kashmir |
| KA | Karnataka |
| KL | Kerala |
| LA | Ladakh |
| LD | Lakshadweep |
| MH | Maharashtra |
| ML | Meghalaya |
| MN | Manipur |
| MP | Madhya Pradesh |
| MZ | Mizoram |
| NL | Nagaland |
| OD | Odisha |
| OR | Orissa (legacy) |
| PB | Punjab |
| PY | Puducherry |
| RJ | Rajasthan |
| SK | Sikkim |
| TG | Telangana |
| TN | Tamil Nadu |
| TR | Tripura |
| UK | Uttarakhand |
| UP | Uttar Pradesh |
| WB | West Bengal |

These 38 entries intentionally include historical naming/code variants. MCA publications also use `TS` for Telangana, while other references use `TG`; some references use `UT` for Uttarakhand instead of `UK`. Treat those as compatibility aliases where needed rather than assuming every source uses an identical list. 

[Ministry of Corporate Affairs](https://www.mca.gov.in/bin/dms/getdocument?mds=ufb472J7Xw4%252BNuStNOdCTQ%253D%253D&type=open&utm_source=chatgpt.com#page=21) · [Ministry of Corporate Affairs](https://www.mca.gov.in/bin/dms/getdocument?mds=txTYdsRdDC%252BtNEfohyF1SQ%253D%253D&type=open&utm_source=chatgpt.com#page=23) · [CS Pratik K Shah](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/?utm_source=chatgpt.com) · [Unicommerce Support Portal](https://support.unicommerce.com/index.php/knowledge-base/states-and-state-codes/?utm_source=chatgpt.com)

# 2. Company category mapping

I recommend supporting the commonly documented categories, including a few additional codes beyond your initial list.

| Code | Description |
| --- | --- |
| PLC | Public Limited Indian Non-Government Company |
| PTC | Private Limited Indian Non-Government Company |
| GOI | Union Government Company |
| SGC | State Government Company |
| GAP | Guarantee and Association – Public |
| GAT | Guarantee and Association – Private |
| FTC | Private Limited Foreign Company incorporated in India |
| FLC | Public Limited Foreign Company incorporated in India |
| ULL | Unlimited Liability – Public |
| ULT | Unlimited Liability – Private |
| NPL | Section 25 / Not-for-Profit Company |
| OPC | One Person Company |

**One correction:** You mentioned `FUL`. I could not verify this as a standard CIN category in the government references. You may mean `FLC`. Do not silently interpret `FUL` as `FLC`; preserve unknown codes and verify them against MCA master data. 

[mahaces.maharashtra.gov.in](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf?utm_source=chatgpt.com#page=25) · [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf?utm_source=chatgpt.com#page=4) · [fiuindia.gov.in](https://www.fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf?utm_source=chatgpt.com#page=70)

# 3. Recommended implementation

Update your `src/lib/cin.ts` mappings as follows.

```typescript
// ============================================
// STATE / UNION TERRITORY MAPPINGS
// ============================================

export const STATE_CODES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu (Legacy)",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli (Legacy)",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha (Legacy)",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TG: "Telangana",
  TN: "Tamil Nadu",
  TR: "Tripura",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
};

// Compatibility aliases found in some references.
export const STATE_CODE_ALIASES: Record<string, string> = {
  TS: "TG",
  UT: "UK",
};

// ============================================
// COMPANY CATEGORY MAPPINGS
// ============================================

export const COMPANY_TYPES: Record<string, string> = {
  PLC: "Public Limited Indian Non-Government Company",
  PTC: "Private Limited Indian Non-Government Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  GAP: "Guarantee and Association - Public",
  GAT: "Guarantee and Association - Private",
  FTC: "Private Limited Foreign Company Incorporated in India",
  FLC: "Public Limited Foreign Company Incorporated in India",
  ULL: "Unlimited Liability - Public",
  ULT: "Unlimited Liability - Private",
  NPL: "Section 25 / Not-for-Profit Company",
  OPC: "One Person Company",
};
```

For decoding, resolve aliases without changing the original CIN:

```typescript
const rawStateCode = cin.slice(6, 8);

const canonicalStateCode =
  STATE_CODE_ALIASES[rawStateCode] ?? rawStateCode;

const state = STATE_CODES[canonicalStateCode];
```

This way, you retain the original encoded state code while displaying its corresponding name.

# 4. Incorporation year validation: Should we use 1900?

(Recommended)  Use the current year dynamically, but avoid treating 1900 as an official minimum.

Your current implementation:

```typescript
const currentYear = new Date().getFullYear();

if (year < 1900 || year > currentYear) {
  // Invalid year
}
```

The problem is that companies incorporated before 1900 can have valid historical incorporation years.

I recommend the following configurable approach:

```typescript
// ============================================
// INCORPORATION YEAR VALIDATION
// ============================================

const MIN_INCORPORATION_YEAR = 1850;

export function isValidIncorporationYear(
  yearString: string,
  currentYear: number = new Date().getFullYear()
): boolean {
  if (!/^\d{4}$/.test(yearString)) {
    return false;
  }

  const year = Number(yearString);

  return (
    year >= MIN_INCORPORATION_YEAR &&
    year <= currentYear
  );
}
```

**Why 1850?**

It is a conservative historical sanity boundary, not an official MCA CIN validation rule. The actual format specifies a four-digit incorporation year; government documentation does not establish 1900 as its minimum. 

[mahaces.maharashtra.gov.in](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf?utm_source=chatgpt.com#page=25) · [Directorate of Economics & Statistics](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24)

If you want strict structural validation without imposing a historical policy, you can instead accept any four-digit year greater than zero that does not exceed the current year.

For this project, I would use 1850 as a configurable safeguard and document it clearly.

# 5. Update `decodeCIN()` output

I recommend including both the original code and its description.

For example:

```typescript
{
  cin: "U72900KA2020PTC123456",

  listingStatus: "U",
  listingStatusLabel: "Unlisted",

  industryCode: "72900",

  stateCode: "KA",
  state: "Karnataka",

  incorporationYear: 2020,

  companyType: "PTC",
  companyTypeLabel:
    "Private Limited Indian Non-Government Company",

  registrationNumber: "123456"
}
```

For unknown categories, use a fallback:

```typescript
companyTypeLabel:
  COMPANY_TYPES[companyType] ??
  `Unmapped company category (${companyType})`
```

Do not reject a structurally correct CIN solely because your mapping dictionary does not yet contain its category.

---

# 6. Additional test cases

Add these to your Vitest suite:

| Test | Expected |
| --- | --- |
| `U72900KA2020PTC123456` | Karnataka |
| `U72900MH2020PTC123456` | Maharashtra |
| `U72900DL2020GOI123456` | Delhi |
| `U72900TG2020PTC123456` | Telangana |
| `U72900LA2020PTC123456` | Ladakh |
| `U72900JK2020SGC123456` | Jammu and Kashmir |
| `U72900OD2020GAP123456` | Odisha |
| `U72900TN2020GAT123456` | Tamil Nadu |
| `U72900TN2020FTC123456` | FTC description |
| `U72900TN2020FLC123456` | FLC description |
| `U72900TN1890PTC123456` | Pass year sanity check |
| Future incorporation year | Fail |

For year tests, pass an explicit `currentYear` to avoid tests changing their expected results over time.

**My final recommendation:** Implement the mappings above, preserve unknown codes instead of guessing, and keep the year boundary configurable. This will make your CIN decoder considerably more robust when working with historical company records and real MCA data.

* * *

**You:**

I have the validation and decoding logic ready in `src/lib/cin.ts`. Now I want to build the frontend in `src/app/page.tsx` using React, Tailwind CSS, and Lucide React. I need a clean input form with a live `0 / 21` character counter, automatic uppercase formatting, clickable sample CINs for quick testing, a 6-segment breakdown of the CIN, a Decoded Structure card, and an MCA Registration Details card. How should I structure the React state and UI components?

* * *

**ChatGPT:**

I recommend building the frontend as a **single-page CIN verification dashboard**, with React state controlling the input, validation results, decoded structure, and MCA lookup independently.

Since your `src/lib/cin.ts` is already implemented, we should reuse its functions rather than duplicate validation logic inside React.

The key is to distinguish three states:

- **Input state:** What the user is currently typing.
- **Validation state:** Whether the entered CIN is structurally valid and what its decoded components are.
- **Verification state:** Whether MCA registration details have been successfully retrieved.

This also ensures that editing the CIN clears stale results instead of displaying information belonging to the previous company.

# 1. Recommended frontend layout

I would use a modern, professional dashboard with a dark navy header, a light background, white cards, subtle borders, and green validation indicators.

**CIN Checker** · (MCA verification)

---

**Verify an Indian Company**

Validate, decode and retrieve company registration information using its Corporate Identification Number.

**Enter Corporate Identification Number**

CIN NUMBER · 21-character limit

**U72900TN2020PTC123456**

Example input · 21 / 21 characters

Verify Company

Try a sample CIN

(U72900TN2020PTC123456) · (U72900KA2020PTC123456) · (U72900MH2020PLC123456)

---

**CIN Breakdown** · (6 segments)

**U**

Listing

**72900**

NIC code

**TN**

State

**2020**

Year

**PTC**

Category

**123456**

ROC number

---

**Decoded Structure**

Listing status · **Unlisted**

State · **Tamil Nadu**

Company category · **Private Limited**

---

**MCA Registration Details**

Company name, incorporation date, registration status, registered office and capital details will appear here after successful API verification.

(Awaiting API response)

Illustrative interface, not live company verification.

# 2. React component structure

Even though everything will initially live in `page.tsx`, organize the page into logical components.

| Component | Responsibility |
| --- | --- |
| `CINInput` | Input, character counter, samples |
| `CINBreakdown` | Six-segment visualization |
| `DecodedStructure` | Human-readable decoded fields |
| `MCARegistrationDetails` | Company master data |
| `VerificationStatus` | Loading, success and error states |

You can extract these into separate files later.

# 3. React state management

In `src/app/page.tsx`, use the following state structure:

```typescript
const [cin, setCin] = useState("");

const [verification, setVerification] = useState<
  "idle" | "loading" | "success" | "error"
>("idle");

const [company, setCompany] = useState<CompanyDetails | null>(null);

const [apiError, setApiError] = useState<string | null>(null);
```

The validation and decoded structure should be derived from `cin` using `useMemo`, not stored as separate state.

```typescript
const normalizedCIN = useMemo(
  () => normalizeCIN(cin),
  [cin]
);

const validation = useMemo(
  () => validateCIN(normalizedCIN),
  [normalizedCIN]
);

const decoded = useMemo(
  () => validation.isValid
    ? decodeCIN(normalizedCIN)
    : null,
  [normalizedCIN, validation.isValid]
);
```

This avoids maintaining multiple copies of the same information.

**State transition design:**

| User action | Expected behavior |
| --- | --- |
| Types CIN | Uppercase formatting and counter update |
| CIN becomes valid | Display six segments and decoded structure |
| Clicks sample | Populate input immediately |
| Clicks Verify | Start API request |
| API succeeds | Display MCA details |
| API fails | Display meaningful error |
| Edits CIN | Clear previous company results |

# 4. Complete frontend implementation

For the first version, keep the page in `src/app/page.tsx`. It can be refactored into separate components after the functionality is working.

First, make sure Lucide React is installed:

```bash
npm install lucide-react
```

Then implement the following.

```tsx

"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShieldCheck,
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
  MapPin,
  CalendarDays,
  Landmark,
  Hash,
  BriefcaseBusiness,
  FileText,
} from "lucide-react";

import {
  normalizeCIN,
  validateCIN,
  decodeCIN,
} from "@/lib/cin";

// ============================================
// TYPES
// ============================================

interface CompanyDetails {
  companyName?: string;
  cin?: string;
  status?: string;
  dateOfIncorporation?: string;
  companyCategory?: string;
  companyClass?: string;
  registeredAddress?: string;
  authorizedCapital?: number | string;
  paidUpCapital?: number | string;
  directors?: {
    name?: string;
    designation?: string;
  }[];
}

interface APIResponse {
  success: boolean;
  company?: CompanyDetails;
  message?: string;
}

// ============================================
// SAMPLE CINs
// ============================================

const SAMPLE_CINS = [
  "U72900TN2020PTC123456",
  "U72900KA2020PTC123456",
  "U72900MH2020PLC123456",
];

// ============================================
// MAIN PAGE
// ============================================

export default function Home() {
  const [cin, setCin] = useState("");

  const [verification, setVerification] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [company, setCompany] =
    useState<CompanyDetails | null>(null);

  const [apiError, setApiError] =
    useState<string | null>(null);

  // ------------------------------------------
  // DERIVED STATE
  // ------------------------------------------

  const normalizedCIN = useMemo(
    () => normalizeCIN(cin),
    [cin]
  );

  const validation = useMemo(
    () => validateCIN(normalizedCIN),
    [normalizedCIN]
  );

  const decoded = useMemo(
    () =>
      validation.isValid
        ? decodeCIN(normalizedCIN)
        : null,
    [normalizedCIN, validation.isValid]
  );

  const characterCount = normalizedCIN.length;

  // ------------------------------------------
  // INPUT HANDLER
  // ------------------------------------------

  function handleInput(value: string) {
    const normalized = normalizeCIN(value);

    setCin(normalized);

    // Prevent stale results from previous CIN.
    setCompany(null);
    setApiError(null);
    setVerification("idle");
  }

  // ------------------------------------------
  // SAMPLE CIN HANDLER
  // ------------------------------------------

  function handleSample(value: string) {
    handleInput(value);
  }

  // ------------------------------------------
  // VERIFY COMPANY
  // ------------------------------------------

  async function handleVerify() {
    if (!validation.isValid) return;

    setVerification("loading");
    setCompany(null);
    setApiError(null);

    try {
      const response = await fetch(
        `/api/company/${encodeURIComponent(normalizedCIN)}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const result: APIResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to retrieve company details."
        );
      }

      setCompany(result.company ?? null);
      setVerification("success");

    } catch (error) {
      setVerification("error");

      setApiError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  // ------------------------------------------
  // RESET
  // ------------------------------------------

  function handleReset() {
    setCin("");
    setCompany(null);
    setApiError(null);
    setVerification("idle");
  }

  // ------------------------------------------
  // SIX SEGMENT BREAKDOWN
  // ------------------------------------------

  const segments = decoded
    ? [
        {
          label: "Listing Status",
          value: decoded.listingStatus,
          position: "01",
          description: decoded.listingStatusLabel,
        },
        {
          label: "NIC Industry Code",
          value: decoded.industryCode,
          position: "02–06",
          description: "Industry classification",
        },
        {
          label: "State Code",
          value: decoded.stateCode,
          position: "07–08",
          description: decoded.state,
        },
        {
          label: "Incorporation Year",
          value: String(decoded.incorporationYear),
          position: "09–12",
          description: "Year of registration",
        },
        {
          label: "Company Category",
          value: decoded.companyType,
          position: "13–15",
          description: decoded.companyTypeLabel,
        },
        {
          label: "ROC Number",
          value: decoded.registrationNumber,
          position: "16–21",
          description: "Registration number",
        },
      ]
    : [];

  // ==========================================
  // UI
  // ==========================================

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* NAVBAR */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-950 p-2.5">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                CIN Checker
              </h1>
              <p className="text-xs text-slate-500">
                Indian Company Verification
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            MCA Data Verification
          </div>

        </div>
      </header>

      {/* MAIN CONTENT */}

      <div className="mx-auto max-w-5xl px-5 py-12">

        {/* INTRODUCTION */}

        <section className="mb-9 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800">
            <Building2 className="h-4 w-4" />
            Corporate Identification Number
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Verify an Indian Company
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Validate a CIN, decode its structure and retrieve
            company registration information from MCA data.
          </p>
        </section>

        {/* INPUT CARD */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-5 flex items-center justify-between">
            <label
              htmlFor="cin-input"
              className="text-sm font-semibold text-slate-800"
            >
              Enter Corporate Identification Number
            </label>

            <span className="text-xs text-slate-400">
              Maximum 21 characters
            </span>
          </div>

          <div className="relative">

            <input
              id="cin-input"
              type="text"
              value={cin}
              onChange={(e) => handleInput(e.target.value)}
              placeholder="Example: U72900TN2020PTC123456"
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-4 pr-24 font-mono text-sm font-semibold uppercase tracking-wider outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />

            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <span
                className={`text-xs font-semibold ${
                  characterCount === 21
                    ? "text-emerald-600"
                    : characterCount > 21
                    ? "text-red-600"
                    : "text-slate-400"
                }`}
              >
                {characterCount} / 21
              </span>
            </div>

          </div>

          {/* VALIDATION FEEDBACK */}

          {characterCount > 0 && !validation.isValid && (
            <div className="mt-3 space-y-1">

              {validation.errors.map((error, index) => (
                <div
                  key={`${error.code}-${index}`}
                  className="flex items-start gap-2 text-xs text-red-600"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />

                  <span>
                    {error.position}: {error.message}
                  </span>
                </div>
              ))}

            </div>
          )}

          {validation.isValid && (
            <div className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              CIN structure is valid.
            </div>
          )}

          {/* ACTION BUTTONS */}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">

            <button
              onClick={handleVerify}
              disabled={!validation.isValid || verification === "loading"}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
            >

              {verification === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Fetching Company Details...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Verify Company
                </>
              )}

            </button>

            <button
              onClick={handleReset}
              disabled={!cin && verification === "idle"}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>

          </div>

          {/* SAMPLE CINs */}

          <div className="mt-7 border-t border-slate-100 pt-5">

            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Try sample CINs
            </p>

            <div className="flex flex-wrap gap-2">

              {SAMPLE_CINS.map((sample) => (
                <button
                  key={sample}
                  onClick={() => handleSample(sample)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  {sample}
                </button>
              ))}

            </div>
          </div>

        </section>

        {/* RESULTS */}

        {decoded && (
          <section className="mt-9 space-y-6">

            {/* SIX SEGMENT BREAKDOWN */}

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">
                    CIN Breakdown
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Six components extracted from your CIN.
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Valid CIN
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                {segments.map((segment, index) => (
                  <div
                    key={segment.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500">
                        {segment.label}
                      </span>

                      <span className="text-[10px] text-slate-400">
                        {segment.position}
                      </span>
                    </div>

                    <p className="font-mono text-xl font-bold text-slate-900">
                      {segment.value}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      {segment.description}
                    </p>
                  </div>
                ))}

              </div>

            </div>

            {/* DECODED STRUCTURE */}

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2">
                  <FileText className="h-5 w-5 text-blue-700" />
                </div>

                <div>
                  <h3 className="text-lg font-bold">
                    Decoded Structure
                  </h3>
                  <p className="text-sm text-slate-500">
                    Human-readable CIN information.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-100">

                {[
                  ["Listing Status", decoded.listingStatusLabel],
                  ["Industry Code", decoded.industryCode],
                  ["State / UT", decoded.state],
                  ["Incorporation Year", decoded.incorporationYear],
                  ["Company Category", decoded.companyTypeLabel],
                  ["ROC Registration Number", decoded.registrationNumber],
                ].map(([label, value]) => (

                  <div
                    key={label}
                    className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                  >
                    <span className="text-sm text-slate-500">
                      {label}
                    </span>

                    <span className="text-sm font-semibold text-slate-800 sm:text-right">
                      {value}
                    </span>
                  </div>

                ))}

              </div>

            </div>

            {/* MCA REGISTRATION DETAILS */}

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-lg bg-indigo-50 p-2">
                  <Landmark className="h-5 w-5 text-indigo-700" />
                </div>

                <div>
                  <h3 className="text-lg font-bold">
                    MCA Registration Details
                  </h3>
                  <p className="text-sm text-slate-500">
                    Company master data retrieved through FileSure.
                  </p>
                </div>
              </div>

              {verification === "idle" && (
                <div className="rounded-xl bg-slate-50 p-6 text-center">
                  <Building2 className="mx-auto mb-3 h-8 w-8 text-slate-400" />

                  <p className="font-semibold text-slate-700">
                    Ready for company verification
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Click Verify Company to retrieve registration details.
                  </p>
                </div>
              )}

              {verification === "loading" && (
                <div className="py-10 text-center">
                  <Loader2 className="mx-auto mb-3 h-8 w-8 animate-spin text-blue-700" />

                  <p className="font-semibold">
                    Fetching company information...
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Contacting the FileSure MCA Data API.
                  </p>
                </div>
              )}

              {verification === "error" && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                  <div className="flex items-center gap-2 font-semibold text-red-700">
                    <AlertCircle className="h-5 w-5" />
                    Verification failed
                  </div>

                  <p className="mt-2 text-sm text-red-600">
                    {apiError}
                  </p>
                </div>
              )}

              {verification === "success" && company && (
                <div className="space-y-5">

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 p-4">
                    <div>
                      <p className="text-xs font-medium text-emerald-700">
                        REGISTERED COMPANY
                      </p>

                      <h4 className="mt-1 text-lg font-bold text-slate-900">
                        {company.companyName || "Company name unavailable"}
                      </h4>
                    </div>

                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
                      {company.status || "Status unavailable"}
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">

                    <Detail
                      icon={<Hash />}
                      label="CIN"
                      value={company.cin || decoded.cin}
                    />

                    <Detail
                      icon={<CalendarDays />}
                      label="Date of Incorporation"
                      value={company.dateOfIncorporation}
                    />

                    <Detail
                      icon={<BriefcaseBusiness />}
                      label="Company Category"
                      value={company.companyCategory}
                    />

                    <Detail
                      icon={<Building2 />}
                      label="Company Class"
                      value={company.companyClass}
                    />

                    <Detail
                      icon={<Landmark />}
                      label="Authorized Capital"
                      value={company.authorizedCapital}
                    />

                    <Detail
                      icon={<Landmark />}
                      label="Paid-up Capital"
                      value={company.paidUpCapital}
                    />

                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-500" />

                      <span className="text-sm font-semibold">
                        Registered Address
                      </span>
                    </div>

                    <p className="text-sm leading-6 text-slate-600">
                      {company.registeredAddress || "Not available"}
                    </p>
                  </div>

                  {company.directors &&
                    company.directors.length > 0 && (
                    <div>
                      <h4 className="mb-3 font-semibold">
                        Directors
                      </h4>

                      {company.directors.map((director, index) => (
                        <div
                          key={index}
                          className="mb-2 rounded-lg border border-slate-200 p-3"
                        >
                          <p className="text-sm font-semibold">
                            {director.name || "Name unavailable"}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {director.designation || "Designation unavailable"}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

              {verification === "success" && !company && (
                <div className="rounded-xl bg-amber-50 p-5 text-sm text-amber-800">
                  The lookup completed, but no company data was returned.
                  Please check the API response format.
                </div>
              )}

            </div>

          </section>
        )}

        {/* FOOTER */}

        <footer className="mt-12 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs text-slate-400">
            CIN Checker · Company information retrieved through FileSure.
          </p>
          <p className="mt-2 text-xs text-slate-400">
            CIN structural validation does not independently establish company registration.
          </p>
        </footer>

      </div>

    </main>
  );
}

// ============================================
// REUSABLE DETAIL COMPONENT
// ============================================

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | number;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
      <div className="mt-0.5 text-slate-400">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>

        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value ?? "Not available"}
        </p>
      </div>
    </div>
  );
}

```

# 5. Important integration adjustments

Before running the application, make these small adjustments.

### A. Avoid showing validation errors while the user is still typing

In the implementation, change:

```tsx
{characterCount > 0 && !validation.isValid && (
```

To:

```tsx
{characterCount >= 21 && !validation.isValid && (
```

This keeps the interface clean while retaining all positional errors once the user completes the input.

### B. Import ReactNode explicitly

At the top:

```tsx
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
```

And change the reusable component type:

```tsx
icon: ReactNode;
```

### C. Match the API response contract

The frontend currently expects:

```json
{
  "success": true,
  "company": {
    "companyName": "Example Company",
    "status": "Active",
    "dateOfIncorporation": "2020-01-01"
  }
}
```

Your backend should normalize FileSure's actual response into this structure.

Don't assume FileSure returns these exact property names. Its raw response should be mapped and validated server-side.

### D. Make sure sample CINs are treated as examples

The sample CINs demonstrate structural validation and decoding. They are not guaranteed to correspond to actual registered companies, so their FileSure lookup may fail.

# 6. How the finished frontend should behave

**Expected interaction flow**

1. **Initial screen**
  Empty input, `0 / 21` counter, sample CIN buttons.
2. **User enters CIN**
  Automatically uppercase, update counter and validate.
3. **Structurally valid CIN**
  Display all six segments and the Decoded Structure card.
4. **User clicks Verify Company**
  Show loading animation and call the backend.
5. **API response**
  Display MCA Registration Details or a meaningful error.
6. **User changes CIN**
  Clear old company data and reset verification state.

# 7. Run and test

Start the development server:

```bash
npm run dev
```

Open:

`http://localhost:3000`

Test these scenarios:

| Scenario | Expected behavior |
| --- | --- |
| Empty input | Counter shows 0/21 |
| Lowercase CIN | Automatically uppercase |
| 10-character CIN | No verification |
| Invalid 21-character CIN | Show positional errors |
| Valid 21-character CIN | Show decoded structure |
| Click sample CIN | Populate input |
| Click Verify | Loading state |
| API returns company | MCA details displayed |
| API returns 404 | Error state |
| Edit previously verified CIN | Clear previous company details |

---

**My recommendation for this milestone:** Get the complete frontend working with the CIN engine first, even if the FileSure API is not yet connected. You can temporarily mock the API response during UI development, then connect the real backend afterward.

One architectural improvement worth making before deployment is to extract `CINInput`, `CINBreakdown`, `DecodedStructure`, and `MCARegistrationDetails` into separate components. The code above is a good starting point, but keeping the final page modular will make your project much easier to maintain and demonstrate.

* * *

**You:**

Now let's build the backend API endpoint in `src/app/api/cin/check/route.ts` running on the Node.js runtime (`export const runtime = "nodejs"`). I want to accept a `POST` request with `{ cin }`, validate the request payload with Zod (returning HTTP 400 on malformed JSON or empty input), run `validateCIN()` and `decodeCIN()`, and then call the external company lookup only if the CIN is structurally valid. Can you help me design this route handler?

* * *

**ChatGPT:**

Absolutely. For this endpoint, I recommend making `route.ts` a thin orchestration layer: it should validate the incoming request, execute your existing CIN engine, and call FileSure only after structural validation succeeds.

We'll use:

- **Node.js runtime** explicitly.
- **POST** with `{ cin }` as the request body.
- **Zod** to validate the payload.
- `validateCIN()` and `decodeCIN()` from `src/lib/cin.ts`.
- Your FileSure client for the external lookup.
- Consistent JSON responses and appropriate HTTP status codes.

One important distinction: malformed JSON and empty CIN input should both return HTTP 400, but a structurally invalid CIN should return HTTP 422. This makes it easier for the frontend to distinguish request errors from CIN validation errors.

# 1. Expected request and response contract

**Request**

```http
POST /api/cin/check
Content-Type: application/json
```

```json
{
  "cin": "U72900TN2020PTC123456"
}
```

**Successful response**

```json
{
  "success": true,
  "data": {
    "cin": "U72900TN2020PTC123456",
    "decoded": {
      "listingStatus": "U",
      "listingStatusLabel": "Unlisted",
      "industryCode": "72900",
      "stateCode": "TN",
      "state": "Tamil Nadu",
      "incorporationYear": 2020,
      "companyType": "PTC",
      "companyTypeLabel": "Private Limited Company",
      "registrationNumber": "123456"
    },
    "company": {}
  }
}
```

The `company` object will contain the normalized FileSure response, not necessarily the provider's raw response.

# 2. Recommended route implementation

Create:

`src/app/api/cin/check/route.ts`

Use this implementation:

```typescript

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import {
  normalizeCIN,
  validateCIN,
  decodeCIN,
} from "@/lib/cin";

import { getCompanyDetails } from "@/lib/filesure/client";

// ============================================
// RUNTIME CONFIGURATION
// ============================================

export const runtime = "nodejs";

// Prevent caching of verification responses.
export const dynamic = "force-dynamic";

// ============================================
// REQUEST VALIDATION SCHEMA
// ============================================

const CINRequestSchema = z.object({
  cin: z
    .string({
      required_error: "CIN is required.",
      invalid_type_error: "CIN must be a string.",
    })
    .trim()
    .min(1, "CIN cannot be empty.")
    .max(100, "CIN input is too long."),
});

// ============================================
// RESPONSE HELPERS
// ============================================

function errorResponse(
  message: string,
  status: number,
  errors?: unknown
) {
  return NextResponse.json(
    {
      success: false,
      message,
      ...(errors ? { errors } : {}),
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

// ============================================
// POST HANDLER
// ============================================

export async function POST(request: NextRequest) {
  // ------------------------------------------
  // STEP 1: Parse JSON
  // ------------------------------------------

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return errorResponse(
      "Invalid JSON request body.",
      400
    );
  }

  // ------------------------------------------
  // STEP 2: Validate request payload with Zod
  // ------------------------------------------

  const parsed = CINRequestSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse(
      "Invalid request payload.",
      400,
      parsed.error.flatten().fieldErrors
    );
  }

  // ------------------------------------------
  // STEP 3: Normalize CIN
  // ------------------------------------------

  const normalizedCIN = normalizeCIN(parsed.data.cin);

  // ------------------------------------------
  // STEP 4: Validate CIN structure
  // ------------------------------------------

  const validation = validateCIN(normalizedCIN);

  if (!validation.isValid) {
    return NextResponse.json(
      {
        success: false,
        message: "CIN structure validation failed.",
        cin: normalizedCIN,
        errors: validation.errors,
      },
      {
        status: 422,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  // ------------------------------------------
  // STEP 5: Decode CIN
  // ------------------------------------------

  const decoded = decodeCIN(normalizedCIN);

  if (!decoded) {
    return errorResponse(
      "Unable to decode the validated CIN.",
      500
    );
  }

  // ------------------------------------------
  // STEP 6: Fetch company details
  // ------------------------------------------

  try {
    const company = await getCompanyDetails(normalizedCIN);

    // ----------------------------------------
    // STEP 7: Return successful response
    // ----------------------------------------

    return NextResponse.json(
      {
        success: true,
        message: "Company details retrieved successfully.",
        data: {
          cin: normalizedCIN,
          decoded,
          company,
        },
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } catch (error) {
    // Keep internal API errors and credentials private.
    console.error(
      "Company lookup failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return errorResponse(
      "Unable to retrieve company registration details. Please try again later.",
      502
    );
  }
}

```

# 3. How the route processes requests

The execution order is important:

(1) · **Receive POST request**

/api/cin/check

↓

(2) · **Parse JSON body**

Reject malformed JSON with 400

↓

(3) · **Zod payload validation**

Reject missing or empty CIN with 400

↓

(4) · **Normalize CIN**

Trim, uppercase and remove whitespace

↓

(5) · **validateCIN()**

Check all six CIN segments

↓

(6) · **decodeCIN()**

Extract human-readable components

↓

(7) · **FileSure lookup**

Only execute if structural validation succeeds

↓

(8) · **Return JSON response**

Decoded CIN and company registration details

# 4. HTTP status codes

Use these consistently:

| HTTP status | Situation |
| --- | --- |
| 200 | Successful company lookup |
| 400 | Malformed JSON or invalid payload |
| 422 | CIN structurally invalid |
| 500 | Internal application error |
| 502 | FileSure lookup failure |

If your FileSure client can identify specific provider errors, you can later distinguish company-not-found (404), authentication failures, and insufficient balance instead of returning 502 for every provider failure.

# 5. Update your frontend API call

Your previous frontend used a GET request. Change it to POST.

Replace the existing `handleVerify()` implementation with:

```typescript

async function handleVerify() {
  if (!validation.isValid) return;

  setVerification("loading");
  setCompany(null);
  setApiError(null);

  try {
    const response = await fetch("/api/cin/check", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cin: normalizedCIN,
      }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Company verification failed."
      );
    }

    setCompany(result.data.company);
    setVerification("success");

  } catch (error) {
    setVerification("error");

    setApiError(
      error instanceof Error
        ? error.message
        : "Unexpected verification error."
    );
  }
}

```

Notice the response path is now `result.data.company`, because the backend wraps the decoded CIN and company details inside `data`.

# 6. Vitest testing recommendations

Create `src/test/api/cin-check.test.ts`.

Test these scenarios:

| Test | Expected status |
| --- | --- |
| Malformed JSON | 400 |
| Empty request body | 400 |
| Missing `cin` property | 400 |
| Empty CIN string | 400 |
| CIN with wrong data type | 400 |
| Structurally invalid CIN | 422 |
| Valid CIN, FileSure success | 200 |
| Valid CIN, FileSure failure | 502 |

Most importantly, mock `getCompanyDetails()` and verify that it is **never called** for invalid CINs.

Example test assertion:

```typescript
expect(getCompanyDetails).not.toHaveBeenCalled();
```

Also test that whitespace and lowercase inputs are normalized before the FileSure lookup.

# 7. Final architecture

Your backend now has a clean separation:

```text
src/
│
├── app/
│   └── api/
│       └── cin/
│           └── check/
│               └── route.ts
│
└── lib/
    ├── cin.ts
    │
    └── filesure/
        └── client.ts
```

Responsibilities:

- `cin.ts`: Pure CIN normalization, validation and decoding.
- `filesure/client.ts`: Secure external API communication.
- `route.ts`: Request validation and orchestration.

**Two additional production safeguards:**

1. Add rate limiting to `/api/cin/check`, since each successful lookup may incur FileSure charges.
2. Ensure `getCompanyDetails()` validates and normalizes the provider response before returning it. Never expose API credentials or raw internal exceptions to the frontend.

(Backend milestone)

Once this endpoint works, you will have the complete core verification pipeline: **POST request → Zod validation → CIN validation → CIN decoding → FileSure lookup → structured JSON response.**

The next logical milestone is integrating this endpoint with your React frontend and testing the complete flow using both valid and invalid sample CINs.

* * *

**You:**

Next, I want to integrate the FileSure MCA Data API (\`GET [https://api.filesure.in/v1/companies/{cin](https://api.filesure.in/v1/companies/{cin)}\`) in \`src/lib/filesure.ts\`. I need to send the \`x-api-key\` header from \`process.env.FILESURE_API_KEY\` strictly on the server, add a configurable timeout using \`AbortController\` (defaulting to 10 seconds), map HTTP error codes (401, 403, 404, 429, 5xx) to clean messages, and normalize the nested \`data.masterData.companyData\` response. Also, if \`FILESURE_API_KEY\` is not set yet, I want the app to degrade gracefully with a \`status: "unavailable"\` response instead of crashing. How should we implement \`FileSureClient\`?

* * *

**ChatGPT:**

For this implementation, I recommend building `FileSureClient` as a dedicated server-only TypeScript module with a predictable response contract.

There are two important requirements\:

1. **Missing API credentials must not crash the application.** Return `status: "unavailable"` without attempting a network request.
2. **Provider responses must be normalized before reaching the API route.** Your frontend should never need to understand FileSure's nested response structure.

I've checked the current urlFileSure Developer Portalturn354190search2\. Its documented company endpoint is `GET /v1/companies/{cin}`, authenticated using `x-api-key`\. Successful responses use a `{ data, meta }` envelope, with company information under `data.masterData.companyData`\. 

# 1\. Recommended file structure

For your current implementation, use\:

```text
src/
├── app/
│   └── api/
│       └── cin/
│           └── check/
│               └── route.ts
│
├── lib/
│   ├── cin.ts
│   └── filesure.ts
│
└── types/
    └── company.ts
```

We will keep the integration in one `filesure.ts` file initially.

# 2\. Define the FileSure response contract

Before implementing the HTTP client, establish what it returns.

I recommend this normalized structure\:

```typescript
export interface FileSureCompany {
  cin: string;
  companyName: string | null;
  companyStatus: string | null;
  companyCategory: string | null;
  companyClass: string | null;
  dateOfIncorporation: string | null;
  registeredAddress: string | null;
  authorizedCapital: number | null;
  paidUpCapital: number | null;
  directors: unknown[];
  charges: unknown[];
}

export type FileSureResult =
  | {
      status: "success";
      company: FileSureCompany;
    }
  | {
      status: "unavailable";
      message: string;
    }
  | {
      status: "error";
      message: string;
      code?: string;
    };
```

This gives us three distinct outcomes\:

| Status | Meaning |
|--------|--------|
| `success` | Company data successfully retrieved |
| `unavailable` | FileSure integration not configured |
| `error` | Provider returned an error or request failed |

Importantly, missing credentials are a configuration condition, not a failed company verification.

# 3\. Implement `FileSureClient`

Create `src/lib/filesure.ts`\.

This implementation includes\:

- Server-only protection.
- Environment-based API authentication.
- Configurable timeout (10 seconds by default).
- `AbortController` cancellation.
- HTTP error mapping.
- Graceful handling of missing credentials.
- Nested response extraction.
- Normalized company information.

```typescript

import "server-only";

// ============================================
// TYPES
// ============================================

export interface FileSureCompany {
  cin: string;
  companyName: string | null;
  companyStatus: string | null;
  companyCategory: string | null;
  companyClass: string | null;
  dateOfIncorporation: string | null;
  registeredAddress: string | null;
  authorizedCapital: number | null;
  paidUpCapital: number | null;
  directors: unknown[];
  charges: unknown[];
}

export type FileSureResult =
  | {
      status: "success";
      company: FileSureCompany;
    }
  | {
      status: "unavailable";
      message: string;
    }
  | {
      status: "error";
      message: string;
      code?: string;
    };

// ============================================
// CONFIGURATION
// ============================================

interface FileSureClientOptions {
  apiKey?: string;
  baseUrl?: string;
  timeoutMs?: number;
}

const DEFAULT_BASE_URL = "https://api.filesure.in/v1";
const DEFAULT_TIMEOUT_MS = 10_000;

// ============================================
// ERROR MESSAGES
// ============================================

const HTTP_ERROR_MESSAGES: Record<number, string> = {
  400: "The CIN was rejected by the company data provider.",
  401: "FileSure authentication failed. Check the API credentials.",
  402: "FileSure account has insufficient balance for this lookup.",
  403: "Access denied. The CIN may not be available under this API key.",
  404: "No matching company registration record was found.",
  429: "FileSure rate limit exceeded. Please try again later.",
};

// ============================================
// RESPONSE HELPERS
// ============================================

function asRecord(value: unknown): Record<string, unknown> {
  if (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  ) {
    return value as Record<string, unknown>;
  }

  return {};
}

function readString(
  source: Record<string, unknown>,
  ...keys: string[]
): string | null {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }

    if (typeof value === "number") {
      return String(value);
    }
  }

  return null;
}

function readNumber(
  source: Record<string, unknown>,
  ...keys: string[]
): number | null {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }

    if (typeof value === "string" && value.trim()) {
      const parsed = Number(value.replace(/,/g, ""));

      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return null;
}

function readArray(
  source: Record<string, unknown>,
  ...keys: string[]
): unknown[] {
  for (const key of keys) {
    if (Array.isArray(source[key])) {
      return source[key];
    }
  }

  return [];
}

// ============================================
// RESPONSE NORMALIZATION
// ============================================

function normalizeCompanyResponse(
  payload: unknown,
  requestedCIN: string
): FileSureCompany | null {
  const root = asRecord(payload);
  const data = asRecord(root.data);
  const masterData = asRecord(data.masterData);
  const companyData = asRecord(masterData.companyData);

  // FileSure's documented company response.
  if (Object.keys(companyData).length === 0) {
    return null;
  }

  return {
    cin:
      readString(data, "cin") ?? requestedCIN,

    companyName:
      readString(companyData, "company", "companyName") ??
      readString(data, "company"),

    companyStatus:
      readString(
        companyData,
        "companyStatus",
        "llpStatus",
        "status"
      ),

    companyCategory:
      readString(companyData, "companyCategory"),

    companyClass:
      readString(companyData, "classOfCompany"),

    dateOfIncorporation:
      readString(companyData, "dateOfIncorporation"),

    registeredAddress:
      readString(
        companyData,
        "registeredAddress",
        "registeredOfficeAddress",
        "address"
      ),

    authorizedCapital:
      readNumber(
        companyData,
        "authorizedCapital",
        "authorisedCapital"
      ),

    paidUpCapital:
      readNumber(
        companyData,
        "paidUpCapital"
      ),

    directors:
      readArray(masterData, "directorData"),

    charges:
      readArray(masterData, "indexChargesData"),
  };
}

// ============================================
// FILESURE CLIENT
// ============================================

export class FileSureClient {
  private readonly apiKey?: string;
  private readonly baseUrl: string;
  private readonly timeoutMs: number;

  constructor(options: FileSureClientOptions = {}) {
    this.apiKey = options.apiKey ?? process.env.FILESURE_API_KEY;

    this.baseUrl = (
      options.baseUrl ??
      process.env.FILESURE_BASE_URL ??
      DEFAULT_BASE_URL
    ).replace(/\/+$/, "");

    this.timeoutMs =
      options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  // ------------------------------------------
  // FETCH COMPANY DETAILS
  // ------------------------------------------

  async getCompanyDetails(
    cin: string
  ): Promise<FileSureResult> {

    // STEP 1: Check API configuration.

    if (!this.apiKey) {
      return {
        status: "unavailable",
        message:
          "Company lookup is currently unavailable. FileSure API credentials are not configured.",
      };
    }

    // STEP 2: Create timeout controller.

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      this.timeoutMs
    );

    try {
      // STEP 3: Send authenticated request.

      const url =
        `${this.baseUrl}/companies/` +
        `${encodeURIComponent(cin)}?idType=cin`;

      const response = await fetch(url, {
        method: "GET",

        headers: {
          "x-api-key": this.apiKey,
          Accept: "application/json",
        },

        signal: controller.signal,
        cache: "no-store",
      });

      // STEP 4: Parse response.

      let payload: unknown;

      try {
        payload = await response.json();
      } catch {
        return {
          status: "error",
          code: "INVALID_RESPONSE",
          message: "FileSure returned an invalid response.",
        };
      }

      // STEP 5: Handle HTTP errors.

      if (!response.ok) {
        const errorBody = asRecord(payload);
        const providerError = asRecord(errorBody.error);

        const message =
          HTTP_ERROR_MESSAGES[response.status] ??
          (response.status >= 500
            ? "FileSure is temporarily unavailable. Please try again later."
            : "Unable to retrieve company registration details.");

        return {
          status: "error",
          code:
            readString(providerError, "code") ??
            `HTTP_${response.status}`,
          message,
        };
      }

      // STEP 6: Normalize nested company data.

      const company = normalizeCompanyResponse(
        payload,
        cin
      );

      if (!company) {
        return {
          status: "error",
          code: "INVALID_COMPANY_DATA",
          message:
            "FileSure returned a successful response, but company master data was missing.",
        };
      }

      // STEP 7: Return normalized result.

      return {
        status: "success",
        company,
      };

    } catch (error) {

      // STEP 8: Handle timeout and network errors.

      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return {
          status: "error",
          code: "TIMEOUT",
          message:
            `FileSure request timed out after ${this.timeoutMs / 1000} seconds.`,
        };
      }

      return {
        status: "error",
        code: "NETWORK_ERROR",
        message:
          "Unable to connect to FileSure. Please check your connection and try again.",
      };

    } finally {
      // Always release the timeout.

      clearTimeout(timeout);
    }
  }
}

// ============================================
// DEFAULT CLIENT INSTANCE
// ============================================

export const fileSureClient = new FileSureClient();

// Convenience function for route handlers.

export async function getCompanyDetails(cin: string) {
  return fileSureClient.getCompanyDetails(cin);
}
```

# 4\. Environment configuration

In your project root, configure `.env.local`\:

```env
FILESURE_API_KEY=fsk_test_your_actual_test_key
FILESURE_BASE_URL=https://api.filesure.in/v1
```

Keep `.env.local` out of Git.

You can also add this to `.env.example`\:

```env
FILESURE_API_KEY=
FILESURE_BASE_URL=https://api.filesure.in/v1
```

Install the server-only guard if it isn't already installed\:

```bash
npm install server-only
```

Restart your development server after modifying environment variables.

# 5\. Update your API route

There is one important change from our previous implementation.

Previously, the route assumed `getCompanyDetails()` either returned company data or threw an exception.

Now it returns a discriminated union, so the route must explicitly handle all three outcomes.

Replace the FileSure lookup portion in `src/app/api/cin/check/route.ts` with\:

```typescript
const lookup = await getCompanyDetails(normalizedCIN);

// FileSure not configured.
// CIN validation and decoding can still succeed.
if (lookup.status === "unavailable") {
  return NextResponse.json({
    success: true,
    data: {
      cin: normalizedCIN,
      decoded,
      companyLookup: {
        status: "unavailable",
        message: lookup.message,
      },
    },
  });
}

// Provider lookup failed.
if (lookup.status === "error") {
  const statusCode =
    lookup.code === "HTTP_404" ? 404 :
    lookup.code === "HTTP_429" ? 503 :
    lookup.code === "TIMEOUT" ? 504 :
    502;

  return NextResponse.json(
    {
      success: false,
      data: {
        cin: normalizedCIN,
        decoded,
      },
      companyLookup: {
        status: "error",
        message: lookup.message,
        code: lookup.code,
      },
    },
    { status: statusCode }
  );
}

// Successful company lookup.
return NextResponse.json({
  success: true,
  data: {
    cin: normalizedCIN,
    decoded,
    companyLookup: {
      status: "success",
      company: lookup.company,
    },
  },
});
```

This lets your application display decoded CIN information even when FileSure credentials haven't been configured.

Update the frontend to read\:

```typescript
result.data.companyLookup.status
```

rather than assuming every successful CIN validation has a successful company lookup.

# 6\. HTTP error handling

The client now handles these situations\:

| HTTP code | Application message |
|--------|--------|
| 400 | CIN rejected by provider |
| 401 | Authentication failed |
| 402 | Insufficient account balance |
| 403 | Access denied / sandbox restriction |
| 404 | Company record not found |
| 429 | Rate limit exceeded |
| 500–599 | Provider temporarily unavailable |
| Timeout | Request timed out |
| Network error | Unable to connect |

FileSure also documents request IDs and rate-limit information. I recommend capturing the `X-Request-ID` and `Retry-After` headers in a future enhancement so you can troubleshoot provider failures and handle retries intelligently. 

# 7\. Test scenarios

Before integrating the real API, test the following\:

| Scenario | Expected result |
|--------|--------|
| API key missing | `unavailable` |
| Valid sandbox CIN and key | `success` |
| Invalid API key | Authentication error |
| Unknown CIN | Not-found error |
| Non-sandbox CIN with test key | Access-denied error |
| Insufficient wallet balance | Balance error |
| Rate limit exceeded | Rate-limit error |
| API takes longer than 10 seconds | Timeout error |
| FileSure returns malformed JSON | Invalid response error |
| Company data missing | Invalid company data error |

**One particularly useful test\:** Instantiate the client with a custom timeout\:

```typescript
const testClient = new FileSureClient({
  apiKey: "test-key",
  timeoutMs: 2000,
});
```

This allows you to test timeout behavior without waiting 10 seconds.

---

# 8\. Final architecture

**React Frontend**

POST /api/cin/check

**Next.js Route Handler**

Zod → normalizeCIN → validateCIN → decodeCIN

**FileSureClient**

Credentials → Timeout → HTTP request → Error mapping → Response normalization

**FileSure MCA Data API**

GET /v1/companies/

**My final recommendation\:** Keep FileSure integration isolated in `src/lib/filesure.ts`\. The rest of your application should only consume the normalized `FileSureResult` type, never the raw API response.

One final consideration: the current implementation uses defensive field extraction. Before deployment, compare the capital, address, director and charges mappings against the complete urlFileSure API schemahttps://api.filesure.in/portal/docs, because those fields may have additional nested structures.

This gives you graceful degradation, secure API authentication, controlled network requests and a clean contract between your backend and frontend.

* * *

**You:**

I tried running the app locally with `npm run dev`, but the page is not rendering properly. I noticed two things: `src/app/globals.css` has `@import "tailwindcss";` even though `package.json` uses Tailwind CSS v3 (`^3.4.11`), and `src/app/page.tsx` has an unused `LinkExternal` import from `lucide-react` that is throwing an error. Can you confirm the exact fixes needed for Tailwind v3 and Lucide React?

* * *

**ChatGPT:**

Yes, both issues have straightforward fixes. Your project uses **Tailwind CSS v3.4.11**, so you should use the v3 CSS directives, not the Tailwind v4 import syntax.

## 1\. Fix `src/app/globals.css`

**Current incorrect configuration\:**

```css
@import "tailwindcss";
```

Replace it with\:

```css

@tailwind base;
@tailwind components;
@tailwind utilities;

/* Global styles */

html {
  scroll-behavior: smooth;
}

body {
  background-color: #f8fafc;
  color: #0f172a;
}
```

These are the official Tailwind v3 directives for Next.js App Router. 

## 2\. Verify `tailwind.config.ts`

Make sure your configuration includes the correct source paths\:

```typescript

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
```

## 3\. Verify `postcss.config.js`

For Tailwind v3, use\:

```javascript

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

If you already have this configuration, don't change it.

## 4\. Fix the Lucide React import

In `src/app/page.tsx`, locate\:

```tsx
import {
  Search,
  ShieldCheck,
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
  MapPin,
  CalendarDays,
  Landmark,
  Hash,
  BriefcaseBusiness,
  FileText,
  LinkExternal,
} from "lucide-react";
```

Remove `LinkExternal`\.

Use\:

```tsx
import {
  Search,
  ShieldCheck,
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
  MapPin,
  CalendarDays,
  Landmark,
  Hash,
  BriefcaseBusiness,
  FileText,
} from "lucide-react";
```

Lucide React uses individually exported icon components. Import only the icons you actually use. 

If you actually need an external-link icon later, use `ExternalLink`\:

```tsx
import { ExternalLink } from "lucide-react";
```

## 5\. Verify package versions

Run\:

```bash
npm list tailwindcss lucide-react
```

You should see Tailwind 3.4.x.

If necessary, reinstall the correct Tailwind dependencies\:

```bash
npm install -D tailwindcss@^3.4.11 postcss autoprefixer
```

## 6\. Restart the development server

Stop the existing server with `Ctrl + C`, then run\:

```bash
npm run dev
```

If the previous build is cached and the problem persists, clear the Next.js build cache\:

**PowerShell\:**

```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

---

## Final verification checklist

- [ ] `globals.css` uses three Tailwind v3 directives.
- [ ] `tailwind.config.ts` includes `src/app`\.
- [ ] `postcss.config.js` uses Tailwind and Autoprefixer.
- [ ] `LinkExternal` removed from imports and JSX references.
- [ ] Tailwind version verified.
- [ ] Development server restarted.
- [ ] CIN Checker page renders correctly.

**My recommendation\:** Don't upgrade to Tailwind v4 just to fix this issue. Your existing v3.4.11 setup is perfectly suitable for CIN Checker. Keep the dependency versions stable while completing the project.

* * *

**You:**

The homepage loads now, but when I click a sample CIN to test it, I am getting a Next.js build error: `Module not found: Can't resolve '@/lib/cin'` in `src/app/api/cin/check/route.ts`. Why is this happening and how can I fix it in `tsconfig.json` without changing the imports?

* * *

**ChatGPT:**

This error occurs because Next.js cannot resolve the `@/` import alias to your `src` directory.

Your route imports:

```typescript
import {
  normalizeCIN,
  validateCIN,
  decodeCIN,
} from "@/lib/cin";
```

But TypeScript may not currently know that `@/*` should point to `src/*`.

You can fix this entirely in `tsconfig.json` without changing any imports.

## 1. Update `tsconfig.json`

Open your project's root `tsconfig.json` and ensure these settings are present:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.ts",
    "**/*.tsx"
  ],
  "exclude": ["node_modules"]
}
```

**The two important settings are:**

```json
"baseUrl": ".",
"paths": {
  "@/*": ["./src/*"]
}
```

This tells TypeScript:

- `@/lib/cin` → `src/lib/cin`
- `@/components/...` → `src/components/...`
- `@/app/...` → `src/app/...`

## 2. Verify your file locations

Make sure your project actually contains:

```text
cin-checker/
│
├── src/
│   ├── app/
│   │   └── api/
│   │       └── cin/
│   │           └── check/
│   │               └── route.ts
│   │
│   └── lib/
│       ├── cin.ts
│       └── filesure.ts
│
└── tsconfig.json
```

**Important:** If your CIN implementation is `src/lib/cin.ts`, the import `@/lib/cin` is correct. If the file is instead located at `src/lib/cin/index.ts`, the same import also works.

## 3. Restart Next.js

Stop the development server using `Ctrl + C`.

Then run:

```bash
npm run dev
```

If the error persists, clear the Next.js cache in PowerShell:

```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

## 4. Verify the configuration

Run:

```bash
npx tsc --noEmit
```

This checks whether TypeScript can resolve your imports and whether your project has type errors.

(Expected result)

Your existing imports remain unchanged:

```typescript
import { validateCIN, decodeCIN } from "@/lib/cin";
import { getCompanyDetails } from "@/lib/filesure";
```

**One final recommendation:** Keep the `@/*` alias pointing to `./src/*` throughout the project. It provides consistent imports across your frontend, backend routes, and shared utilities.

* * *

**You:**

That fixed the API route and the decoded CIN structure is now returning properly! In the MCA Registration Details card, it currently shows "Live Lookup Unavailable" because I haven't added `FILESURE_API_KEY` yet. Is there a free way to test live MCA lookups with FileSure or another free API on the internet?

* * *

**ChatGPT:**

Yes! **You can test real MCA company lookups through FileSure without paying anything.** In fact, I would recommend staying with FileSure rather than switching providers at this stage.

I checked its current developer documentation and pricing. FileSure explicitly provides a free sandbox with test API keys (`fsk_test_*`), real sample company records, and no wallet deduction. 

[FileSure API Platform](https://www.filesure.in/api-platform?utm_source=chatgpt.com) · [FileSure API](https://api.filesure.in/pricing.html?utm_source=chatgpt.com)

## 1. Best option: FileSure free sandbox

**FileSure MCA Data API** · (Free sandbox)

![Complete Guide to MCA Company Search in India Using Filesure](https://images.openai.com/static-rsc-4/EqddM6j3xQGZDEJChMdMf0XAyIOH9_JjMCEjKy7OmVdWWioOFpB5IPpw8W59ZRpwedduTXLIx-JbvYNO4klKF49fOyAm37X-czwdlRzBC2Hsj9FWxmuYbVnPlE1LLBLULRmuu9t8h8tGkbhRkuoTOVllAmS17ZCC15LTHRE6cO4?purpose=inline)

**What you get**

- Free test API key.
- Real sample MCA company records.
- Same endpoint and response structure as production.
- No credit card required to start.
- No wallet deduction for sandbox requests.
  ---
  Sandbox lookup · **₹0**
  Production company lookup · **₹5 / successful call**
  Get a free FileSure API key
  Official developer portal and self-service signup.

Source: [FileSure pricing](https://api.filesure.in/pricing.html?utm_source=chatgpt.com) and [Sandbox documentation](https://api.filesure.in/portal/docs?utm_source=chatgpt.com).

## 2. How to get your free API key

1. Open the [FileSure developer portal](https://api.filesure.in/?utm_source=chatgpt.com).
2. Create your developer account.
3. Generate a test API key.
4. Look for a key beginning with `fsk_test_`.
5. Add it to your local `.env.local`.

Your configuration should look like:

```env
FILESURE_API_KEY=fsk_test_your_actual_test_key
FILESURE_BASE_URL=https://api.filesure.in/v1
```

Restart your development server:

```bash
npm run dev
```

**Important:** Test keys only work with FileSure's sandbox-whitelisted company identifiers. They do not work with every CIN in the MCA database. Other CINs can return `403 SANDBOX_ONLY`. 

[FileSure API](https://api.filesure.in/portal/docs?utm_source=chatgpt.com) · [FileSure API](https://api.filesure.in/legal/terms.html?utm_source=chatgpt.com)

## 3. Use an officially documented sandbox CIN

Your current sample CINs:

```text
U72900TN2020PTC123456
U72900KA2020PTC123456
U72900MH2020PLC123456
```

are useful for testing your structural validation, but they are not guaranteed to exist in FileSure's sandbox.

Instead, use the example explicitly provided in FileSure's documentation:

(Official documentation example)

**CARS24 SERVICES PRIVATE LIMITED**

**U74999HR2015FTC056386**

Company status · **Active**

State · **Haryana**

Incorporation · **08/12/2015**

Copy sandbox CIN

Example response documented by FileSure; not a guarantee that your account has been provisioned successfully.

Source: [FileSure company master-data API example](https://www.filesure.in/api-platform?utm_source=chatgpt.com).

## 4. Test the API independently

Before testing through your React frontend, verify that the credentials work directly.

```bash
curl -X GET \
  "https://api.filesure.in/v1/companies/U74999HR2015FTC056386?idType=cin" \
  -H "x-api-key: YOUR_TEST_API_KEY" \
  -H "Accept: application/json"
```

You should receive a successful JSON response containing:

```text
data
 ├── cin
 ├── company
 ├── masterData
 │    └── companyData
 │         ├── company
 │         ├── companyCategory
 │         ├── classOfCompany
 │         ├── dateOfIncorporation
 │         └── llpStatus
meta
 └── priceChargedPaisa
```

The sandbox should not deduct from your wallet.

## 5. Do you need another free MCA API?

My recommendation is no, at least for this project.

| Option | Free testing | Recommendation |
| --- | --- | --- |
| FileSure sandbox | Yes | (Best choice) |
| MCA official portal | Public website access | Manual verification, not a drop-in JSON API |
| Other commercial MCA API providers | Depends on provider | Check individual trial restrictions |

I would avoid scraping the MCA website to simulate an API. It introduces maintenance, reliability and access-policy issues.

## 6. One improvement to your CIN Checker

I suggest adding a separate sample-testing section containing two categories:

- **Structural samples:** Your existing three CINs, used for testing validation and decoding.
- **API sandbox samples:** FileSure-approved CINs, used for testing actual company lookups.

This prevents confusion when a structurally valid CIN is not included in the sandbox whitelist.

Your existing `FileSureClient` already supports the missing-key scenario, so you shouldn't need to change its architecture.

---

**What I recommend doing now:** Get the `fsk_test_` key from FileSure, add it to `.env.local`, and test `U74999HR2015FTC056386` through your existing application.

Once this works, you'll have tested the complete pipeline without spending anything. You can switch to a live key when you're ready to deploy.

* * *

**You:**

The core functionality works now, so I want to polish the UI in `src/app/page.tsx`. Some of the custom color classes like `bg-navy` and `bg-amber/5` weren't defined in `tailwind.config.ts`, making the submit button look broken. How can I refine the design with a clean slate/blue/emerald palette, add Copy CIN and Copy Report buttons with confirmation feedback, and include a built-in 21-Character CIN Format Guide on the page?

* * *

**ChatGPT:**

The cleanest approach is to give CIN Checker a consistent visual system rather than fixing individual broken classes one by one.

I'd use **Slate for the foundation, Blue for primary actions, and Emerald for successful validation and MCA lookup results**. Amber should be reserved for warnings, while red indicates errors.

You can achieve this without changing your CIN validation engine, FileSure integration, or API route.

## 1. Define your Tailwind color palette

Open `tailwind.config.ts` and extend the theme. Merge this into your existing configuration rather than replacing other settings.

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F172A",
          dark: "#0B1220",
          light: "#1E293B",
        },
        slate: {
          25: "#FCFDFE",
        },
        brand: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          light: "#EFF6FF",
        },
        emerald: {
          DEFAULT: "#059669",
          light: "#ECFDF5",
          dark: "#047857",
        },
      },
      boxShadow: {
        soft: "0 4px 24px rgba(15, 23, 42, 0.06)",
        card: "0 2px 12px rgba(15, 23, 42, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
```

**Important:** Tailwind already provides many standard slate, blue, emerald, and amber shades. This configuration adds the custom `navy`, `brand`, and `soft` utilities while preserving those defaults.

Restart your development server after changing the configuration.

## 2. Establish consistent design rules

Use these class combinations throughout `src/app/page.tsx`.

| UI element | Suggested styling |
| --- | --- |
| Main background | `bg-slate-50` |
| Main content card | `bg-white border border-slate-200 shadow-soft` |
| Primary button | `bg-blue-600 hover:bg-blue-700 text-white` |
| Secondary button | `bg-white border border-slate-200 text-slate-700` |
| Successful result | `bg-emerald-50 border-emerald-200 text-emerald-800` |
| Warning | `bg-amber-50 border-amber-200 text-amber-800` |
| Error | `bg-red-50 border-red-200 text-red-700` |
| Main heading | `text-slate-900` |
| Supporting text | `text-slate-500` |

For your main submit button, replace the undefined classes with:

```tsx
className="
  inline-flex items-center justify-center gap-2
  rounded-xl bg-blue-600 px-6 py-3
  font-semibold text-white
  shadow-sm transition-all duration-200
  hover:bg-blue-700 hover:shadow-md
  focus:outline-none focus:ring-4 focus:ring-blue-100
  disabled:cursor-not-allowed disabled:opacity-50
"
```

For cards, use:

```tsx
className="
  rounded-2xl border border-slate-200
  bg-white p-6 shadow-soft
"
```

This gives the application a more polished SaaS dashboard appearance.

## 3. Add Copy CIN and Copy Report buttons

Use Lucide's `Copy` and `Check` icons. Add these imports if they aren't already present:

```tsx
import { Copy, Check, FileText } from "lucide-react";
```

Inside your existing page component, add a state variable:

```tsx
const [copied, setCopied] = useState<"cin" | "report" | null>(null);
```

Then add these two functions:

```tsx
const copyToClipboard = async (
  text: string,
  type: "cin" | "report"
) => {
  try {
    await navigator.clipboard.writeText(text);

    setCopied(type);

    window.setTimeout(() => {
      setCopied((current) =>
        current === type ? null : current
      );
    }, 2000);
  } catch (error) {
    console.error("Clipboard copy failed:", error);
    setApiError("Unable to copy. Please copy the text manually.");
  }
};

const generateReport = () => {
  if (!decoded) return "";

  const lines = [
    "CIN CHECKER - VALIDATION REPORT",
    "================================",
    `CIN: ${normalizedCIN}`,
    `Validation Status: ${validation.isValid ? "Valid" : "Invalid"}`,
    "",
    "DECODED CIN STRUCTURE",
    "---------------------",
    `Listing Status: ${decoded.listingStatus}`,
    `Industry Code: ${decoded.industryCode}`,
    `State Code: ${decoded.stateCode}`,
    `Incorporation Year: ${decoded.incorporationYear}`,
    `Company Category: ${decoded.companyCategory}`,
    `ROC Number: ${decoded.rocNumber}`,
  ];

  if (company) {
    lines.push(
      "",
      "MCA REGISTRATION DETAILS",
      "------------------------",
      `Company Name: ${company.companyName ?? "Not available"}`,
      `Company Status: ${company.companyStatus ?? "Not available"}`,
      `Company Class: ${company.companyClass ?? "Not available"}`,
      `Incorporation Date: ${company.dateOfIncorporation ?? "Not available"}`,
      `Registered Address: ${company.registeredAddress ?? "Not available"}`,
      `Authorized Capital: ${company.authorizedCapital ?? "Not available"}`,
      `Paid-up Capital: ${company.paidUpCapital ?? "Not available"}`
    );
  } else {
    lines.push(
      "",
      "MCA REGISTRATION DETAILS",
      "------------------------",
      "Live company information was not available during this lookup."
    );
  }

  lines.push(
    "",
    "Note: Structural CIN validation does not independently establish that a company is active or registered.",
    "Generated by CIN Checker."
  );

  return lines.join("\n");
};
```

This assumes your existing `decoded`, `validation`, `normalizedCIN`, and `company` variables are available in the page component. If your decoded object uses different property names, keep your actual names.

### Add the buttons to your decoded result card

Place this below the CIN or decoded information heading:

```tsx
<div className="flex flex-wrap items-center gap-3">
  <button
    type="button"
    onClick={() => copyToClipboard(normalizedCIN, "cin")}
    className="
      inline-flex items-center gap-2 rounded-lg
      border border-slate-200 bg-white px-4 py-2
      text-sm font-medium text-slate-700
      transition hover:bg-slate-50
    "
  >
    {copied === "cin" ? (
      <Check className="h-4 w-4 text-emerald-600" />
    ) : (
      <Copy className="h-4 w-4" />
    )}

    {copied === "cin" ? "Copied CIN!" : "Copy CIN"}
  </button>

  <button
    type="button"
    onClick={() => copyToClipboard(generateReport(), "report")}
    disabled={!decoded}
    className="
      inline-flex items-center gap-2 rounded-lg
      bg-blue-600 px-4 py-2 text-sm font-medium
      text-white transition hover:bg-blue-700
      disabled:cursor-not-allowed disabled:opacity-50
    "
  >
    {copied === "report" ? (
      <Check className="h-4 w-4" />
    ) : (
      <FileText className="h-4 w-4" />
    )}

    {copied === "report" ? "Report Copied!" : "Copy Report"}
  </button>
</div>
```

The buttons provide immediate confirmation and automatically return to their original labels after two seconds.

Note that `company` should be the successfully retrieved company object, not simply the fact that the CIN was decoded. That way, the report won't accidentally present unavailable MCA information as verified information.

## 4. Add a built-in 21-character CIN Format Guide

I'd place this directly below the CIN input section, before the decoded results. It helps users understand the structure without needing to leave the application.

A CIN has six logical segments:

**Understanding the 21-character CIN**

**U 72900 TN 2020 PTC 123456**

**U**

1 · **72900**

2–6 · **TN**

7–8 · **2020**

9–12 · **PTC**

13–15 · **123456**

16–21

Illustrative format only — not necessarily a registered company CIN.

| Position | Segment | Meaning |
| --- | --- | --- |
| 1 | U / L | Unlisted / Listed status |
| 2–6 | 5 digits | NIC industry code |
| 7–8 | 2 letters | State or UT code |
| 9–12 | 4 digits | Incorporation year |
| 13–15 | 3 letters | Company category |
| 16–21 | 6 digits | ROC registration number |

Total: 21 characters. Spaces are shown only to make the segments easier to understand.

### Copy-ready React component

Create this component inside `src/app/page.tsx`, outside your main page function:

```tsx
function CINFormatGuide() {
  const segments = [
    {
      position: "01",
      code: "L / U",
      title: "Listing Status",
      description: "Indicates whether the company is listed or unlisted.",
      example: "U",
      color: "bg-blue-50 text-blue-700",
    },
    {
      position: "02–06",
      code: "5 Digits",
      title: "Industry Code",
      description: "Represents the company's NIC industry classification.",
      example: "72900",
      color: "bg-indigo-50 text-indigo-700",
    },
    {
      position: "07–08",
      code: "2 Letters",
      title: "State Code",
      description: "Identifies the state or union territory of registration.",
      example: "TN",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      position: "09–12",
      code: "4 Digits",
      title: "Incorporation Year",
      description: "The year in which the company was incorporated.",
      example: "2020",
      color: "bg-amber-50 text-amber-700",
    },
    {
      position: "13–15",
      code: "3 Letters",
      title: "Company Category",
      description: "Identifies the company's legal classification.",
      example: "PTC",
      color: "bg-pink-50 text-pink-700",
    },
    {
      position: "16–21",
      code: "6 Digits",
      title: "ROC Number",
      description: "The company's registration number assigned by the ROC.",
      example: "123456",
      color: "bg-slate-100 text-slate-700",
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-slate-900">
            CIN Format Guide
          </h2>
        </div>

        <p className="mt-2 text-sm text-slate-500">
          Understand how India's 21-character Corporate Identification
          Number is structured.
        </p>
      </div>

      <div className="mb-6 rounded-xl bg-slate-50 p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Example CIN Structure
        </p>

        <div className="flex flex-wrap gap-2">
          {segments.map((segment) => (
            <div
              key={segment.position}
              className={`rounded-lg px-3 py-2 ${segment.color}`}
            >
              <div className="font-mono text-lg font-bold">
                {segment.example}
              </div>
              <div className="mt-1 text-[10px] font-medium opacity-75">
                {segment.position}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {segments.map((segment) => (
          <div
            key={segment.position}
            className="rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">
                POSITION {segment.position}
              </span>

              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                {segment.code}
              </span>
            </div>

            <h3 className="font-semibold text-slate-900">
              {segment.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {segment.description}
            </p>

            <div className="mt-3 font-mono text-sm font-semibold text-blue-600">
              Example: {segment.example}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm font-medium text-blue-900">
          Remember
        </p>
        <p className="mt-1 text-sm text-blue-800">
          A CIN always contains 21 characters. Its segments help
          identify the company's listing status, industry, registration
          state, incorporation year, category and ROC number.
        </p>
      </div>
    </section>
  );
}
```

Then render it inside your page:

```tsx
<CINFormatGuide />
```

Place it after your input form and before your result cards, or below the results if you want the page to focus on checking a CIN first.

## 5. Fix the undefined color classes

Search your `page.tsx` for the following and replace them:

| Existing class | Replacement |
| --- | --- |
| `bg-navy` | `bg-slate-900` or `bg-navy` after adding the config |
| `bg-amber/5` | `bg-amber-50` |
| `text-navy` | `text-slate-900` |
| `border-navy` | `border-slate-200` |
| `bg-emerald/10` | `bg-emerald-50` |
| `text-emerald` | `text-emerald-700` |
| `bg-blue` | `bg-blue-600` |
| `text-blue` | `text-blue-600` |

Avoid using incomplete color names such as `bg-blue` or `text-emerald`. Use actual Tailwind shade classes.

## 6. Final design structure

I'd organize the homepage in this order:

**CIN CHECKER** · (Online)

**Verify. Decode. Understand.**

Indian Corporate Identification Number verification

**01. Enter CIN**

Enter your 21-character CIN

**U72900TN2020PTC123456**

21 / 21 characters

Verify CIN

**02. Validation Results**

(Structurally valid)

Six CIN segments decoded

(Copy CIN) · (Copy Report)

**03. Decoded Structure**

Six segments with their meanings

**04. MCA Registration Details**

(Live lookup successful)

Company details returned by FileSure

**05. CIN Format Guide**

Interactive-looking six-part reference guide

Suggested homepage layout, not a screenshot of your live application.

**My recommendation:** Keep the input area visually prominent, make the results cards compact, and place the format guide below them. The user should be able to verify a CIN immediately, while the guide remains available for learning.

One final technical point: clipboard access requires a secure browser context (normally HTTPS or localhost). Also, if you change the Tailwind configuration and styles still don't appear, restart the server and clear `.next` before testing again.

* * *

**You:**

Now I want to run automated unit tests with Vitest (`npm test`), TypeScript checks (`npx tsc --noEmit`), and ESLint (`npm run lint`). When I ran `npm test`, `vitest.config.ts` failed because it imported `@vitejs/plugin-react` which isn't installed, and `src/lib/__tests__/cin.test.ts` had a missing `validateRegistrationNumber` import plus a few mismatched assertions. Also, `npm run lint` prompted interactively because `.eslintrc.json` wasn't created yet. What is the cleanest way to fix these test and lint configs?

* * *

**ChatGPT:**

The cleanest fix is to **separate your unit-testing setup from Next.js's React build setup**. Your CIN validation engine is plain TypeScript, so Vitest doesn't need `@vitejs/plugin-react` at all.

I'd configure the project so all three checks run non-interactively:

- `npm test` — runs Vitest once and exits.
- `npx tsc --noEmit` — checks TypeScript without generating files.
- `npm run lint` — runs ESLint using Next.js rules without prompting.

The following setup assumes your existing Next.js 14 project and `src/lib/cin.ts` implementation.

## 1. Fix `vitest.config.ts`

First, remove the `@vitejs/plugin-react` import and any `react()` plugin usage.

Replace the configuration with:

```typescript

import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  test: {
    environment: "node",
    globals: true,
    include: ["src/**/*.test.ts", "src/**/*.spec.ts"],
    coverage: {
      provider: "v8",
      include: ["src/lib/**/*.ts"],
      exclude: ["src/lib/**/*.test.ts"],
    },
  },
});

```

This configuration:

- Supports your existing `@/lib/cin` imports.
- Uses Node for utility tests.
- Finds tests inside `src`.
- Doesn't require React plugins.
- Provides optional coverage configuration.

If you don't have the coverage provider installed, either install it or remove the `coverage` section for now.

Install the necessary dependencies:

```bash
npm install -D vitest @vitest/coverage-v8
```

You do not need `@vitejs/plugin-react` for these CIN utility tests.

## 2. Fix the CIN unit tests

The missing `validateRegistrationNumber` import is likely caused by the tests expecting a function that your current `src/lib/cin.ts` doesn't export.

Your CIN engine already validates the registration number as part of `validateCIN()`. You don't need a separate function just to test that segment.

Open:

`src/lib/__tests__/cin.test.ts`

Replace the tests with this baseline suite:

```typescript

import { describe, it, expect } from "vitest";
import {
  normalizeCIN,
  validateCIN,
  decodeCIN,
} from "@/lib/cin";

describe("normalizeCIN", () => {
  it("converts lowercase input to uppercase", () => {
    expect(normalizeCIN("u72900tn2020ptc123456")).toBe(
      "U72900TN2020PTC123456"
    );
  });

  it("removes leading, trailing, and internal whitespace", () => {
    expect(normalizeCIN(" U72900 TN2020 PTC123456 ")).toBe(
      "U72900TN2020PTC123456"
    );
  });
});

describe("validateCIN", () => {
  const validCIN = "U72900TN2020PTC123456";

  it("accepts a structurally valid CIN", () => {
    const result = validateCIN(validCIN, 2026);

    expect(result.isValid).toBe(true);
    expect(result.normalizedCIN).toBe(validCIN);
    expect(result.errors).toHaveLength(0);
  });

  it("normalizes the CIN before validating", () => {
    const result = validateCIN("u72900tn2020ptc123456", 2026);

    expect(result.isValid).toBe(true);
    expect(result.normalizedCIN).toBe(validCIN);
  });

  it("rejects a CIN with an incorrect length", () => {
    const result = validateCIN("U72900TN2020PTC12345", 2026);

    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("rejects an invalid listing status", () => {
    const result = validateCIN("X72900TN2020PTC123456", 2026);

    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("rejects an invalid incorporation year", () => {
    const result = validateCIN("U72900TN2099PTC123456", 2026);

    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("rejects an invalid ROC registration number", () => {
    const result = validateCIN("U72900TN2020PTC12A456", 2026);

    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});

describe("decodeCIN", () => {
  it("decodes a structurally valid CIN", () => {
    const result = decodeCIN("U72900TN2020PTC123456", 2026);

    expect(result).not.toBeNull();

    if (!result) return;

    expect(result.listingStatus).toBe("U");
    expect(result.industryCode).toBe("72900");
    expect(result.stateCode).toBe("TN");
    expect(result.incorporationYear).toBe(2020);
    expect(result.companyCategory).toBe("PTC");
    expect(result.rocNumber).toBe("123456");
  });

  it("returns null for an invalid CIN", () => {
    const result = decodeCIN("INVALID", 2026);

    expect(result).toBeNull();
  });
});

```

**A note about these assertions:** This assumes your `decodeCIN()` returns the field names shown in the example and uses a numeric incorporation year. If your actual `CINDecoded` interface uses different names or keeps the year as a string, update those assertions to match the interface rather than changing working production code just to satisfy a test.

Also, this tests structural validity, not whether the illustrative CIN belongs to a real company.

## 3. Create `.eslintrc.json`

Your interactive prompt appears because Next.js cannot find an ESLint configuration.

Create this file in the project root, alongside `package.json` and `tsconfig.json`:

`./.eslintrc.json`

```json

{
  "extends": [
    "next/core-web-vitals",
    "next/typescript"
  ]
}

```

This gives you Next.js-specific rules and TypeScript linting.

Install the dependencies if they aren't already present:

```bash
npm install -D eslint eslint-config-next
```

You don't need to run `next lint --init` or answer the interactive configuration questions.

## 4. Update `package.json` scripts

Open `package.json` and update the `scripts` section. Preserve your existing `dev`, `build`, and `start` scripts.

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage"
}
```

Now:

- `npm test` runs tests once.
- `npm run test:watch` watches files during development.
- `npm run test:coverage` generates a coverage report.
- `npm run lint` checks the project without prompting.

## 5. Check your TypeScript configuration

Since you previously configured the `@/*` alias, retain it.

Your `tsconfig.json` should include these important options:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "skipLibCheck": true
  }
}
```

Don't replace your entire existing configuration with this shortened example. Preserve the other Next.js settings and your existing `include` and `exclude` entries.

## 6. Run all checks

Run these commands from your project root, in this order:

**Step 1 — Unit tests**

```bash
npm test
```

---

**Step 2 — TypeScript**

```bash
npx tsc --noEmit
```

---

**Step 3 — ESLint**

```bash
npm run lint
```

If everything passes, you should see:

**Expected verification results**

Unit tests · (PASS)

TypeScript · (PASS)

ESLint · (PASS)

## 7. One additional recommendation

For CIN Checker, I'd eventually expand your unit tests to cover:

- All supported state and UT codes.
- All recognized company categories.
- Invalid NIC formats.
- Future incorporation years.
- Missing and malformed CIN inputs.
- Multiple simultaneous validation errors.
- Legacy state-code aliases, if supported.
- Unknown company categories and fallback descriptions.

Keep FileSure API integration tests separate from these unit tests. Mock the external API in route tests so `npm test` doesn't depend on an internet connection, API key, or paid lookup.

**My recommendation:** First get the three commands passing with the baseline setup above. If any test fails because of a mismatch in the actual `cin.ts` exports or decoded object shape, share your current `src/lib/cin.ts` and `src/lib/__tests__/cin.test.ts`; I can align the tests with your real implementation without introducing unnecessary changes to the CIN engine.

* * *

**You:**

After removing the unused Vite React plugin from `vitest.config.ts`, fixing the test assertions in `cin.test.ts`, and adding `.eslintrc.json`, all 37 unit tests in `npm test` are passing, `npx tsc --noEmit` and `npm run lint` pass with 0 errors, and `npm run build` compiles cleanly. What additional tests would you recommend if I expand the test suite later (for example, testing `FileSureClient` with mocked `fetch` calls)?

* * *

**ChatGPT:**

That's a strong milestone: **37 passing tests, zero TypeScript errors, clean ESLint, and a successful production build** means your core CIN Checker implementation is in good shape.

The next step should be testing the boundaries between your components, especially the FileSure integration. I'd expand the suite in layers, prioritizing tests that catch real production failures rather than simply increasing the test count.

## Recommended testing roadmap

**Priority 1 — CIN validation engine** · (High)

Add edge cases for every individual CIN segment, aliases, malformed input, and multiple simultaneous errors.

---

**Priority 2 — FileSureClient** · (High)

Mock `fetch` and test success, authentication failures, missing keys, timeouts, network errors, and unexpected response shapes.

---

**Priority 3 — API route** · (High)

Test request parsing, validation, HTTP status mapping, and whether invalid CINs avoid external API calls.

---

**Priority 4 — Frontend** · (Medium)

Test form interactions, loading states, clipboard feedback, and unavailable MCA results.

---

**Priority 5 — End-to-end** · (Medium)

Test a complete user journey with Playwright.

## 1. FileSureClient tests with mocked fetch

This is the most valuable next addition because your application depends on an external service that can fail independently of your own code.

Create:

`src/lib/__tests__/filesure.test.ts`

The following examples assume your `FileSureClient` accepts `{ apiKey, baseUrl, timeoutMs }` and exposes `getCompanyDetails(cin)`. Adjust the import or response fixtures if your implementation differs.

### Suggested test cases

| Scenario | Expected behaviour |
| --- | --- |
| Valid API response | Returns `status: "success"` and normalized company data |
| Missing API key | Returns `status: "unavailable"` without calling `fetch` |
| HTTP 401 | Returns an authentication error |
| HTTP 403 | Returns an access or sandbox restriction error |
| HTTP 404 | Returns a company-not-found error |
| HTTP 429 | Returns a rate-limit error |
| HTTP 500 | Returns a provider error |
| Network failure | Returns a network error |
| Request timeout | Returns a timeout error |
| Invalid JSON response | Handles malformed provider response safely |
| Missing company data | Doesn't incorrectly report a successful lookup |
| Unexpected nested fields | Handles missing optional fields without crashing |

### Example Vitest implementation

```typescript
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// If your FileSure module imports server-only and Vitest
// resolves its default throwing entry point, mock it:
vi.mock("server-only", () => ({}));

import { FileSureClient } from "@/lib/filesure";

describe("FileSureClient", () => {
  let fetchMock: ReturnType<typeof vi.fn>;
  let client: FileSureClient;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    client = new FileSureClient({
      apiKey: "test-api-key",
      baseUrl: "https://api.filesure.in/v1",
      timeoutMs: 10000,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("returns unavailable when the API key is missing", async () => {
    const noKeyClient = new FileSureClient({
      apiKey: "",
      baseUrl: "https://api.filesure.in/v1",
    });

    const result = await noKeyClient.getCompanyDetails(
      "U72900TN2020PTC123456"
    );

    expect(result.status).toBe("unavailable");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the correct request for a valid CIN", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          data: {
            masterData: {
              companyData: {
                company: "Example Technologies Private Limited",
                companyStatus: "Active",
                companyCategory: "Indian Non-Government Company",
                classOfCompany: "Private",
                dateOfIncorporation: "2020-01-01",
                registeredAddress: "Chennai, Tamil Nadu",
                authorizedCapital: 1000000,
                paidUpCapital: 500000,
              },
              directorData: [],
              indexChargesData: [],
            },
          },
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      )
    );

    const result = await client.getCompanyDetails(
      "U72900TN2020PTC123456"
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, options] = fetchMock.mock.calls[0];

    expect(String(url)).toContain(
      "/companies/U72900TN2020PTC123456"
    );
    expect(options.headers["x-api-key"]).toBe("test-api-key");
    expect(options.method).toBe("GET");

    expect(result.status).toBe("success");

    if (result.status === "success") {
      expect(result.company.companyName).toBe(
        "Example Technologies Private Limited"
      );
      expect(result.company.companyStatus).toBe("Active");
    }
  });

  it.each([
    [401, "Authentication"],
    [403, "Access"],
    [404, "not found"],
    [429, "rate"],
    [500, "provider"],
  ])("handles HTTP %i correctly", async (status) => {
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({ message: "Test provider error" }),
        { status }
      )
    );

    const result = await client.getCompanyDetails(
      "U72900TN2020PTC123456"
    );

    expect(["error", "unavailable"]).toContain(result.status);
  });

  it("handles network failures", async () => {
    fetchMock.mockRejectedValueOnce(
      new TypeError("Network connection failed")
    );

    const result = await client.getCompanyDetails(
      "U72900TN2020PTC123456"
    );

    expect(result.status).toBe("error");

    if (result.status === "error") {
      expect(result.code).toBe("NETWORK_ERROR");
    }
  });

  it("handles malformed JSON responses", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response("This is not JSON", { status: 200 })
    );

    const result = await client.getCompanyDetails(
      "U72900TN2020PTC123456"
    );

    expect(result.status).not.toBe("success");
  });
});
```

**Two adjustments to make against your actual implementation:**

1. Your error messages and codes may differ, so assert the actual stable error codes rather than matching message wording.
2. The example success fixture assumes the nested response shape previously discussed. Use a real, sanitized FileSure sandbox response as your canonical fixture. That will catch incorrect field mappings.

For the HTTP status test, I'd eventually assert the precise expected result and code for each status, rather than accepting either `"error"` or `"unavailable"` as the example does. That broad assertion is just a starting point.

## 2. Expand `cin.test.ts` with boundary tests

Your existing 37 tests are a good foundation. I'd add these cases without duplicating tests that already exist.

| Area | Additional test |
| --- | --- |
| Normalization | Empty string, tabs, newlines, spaces between every segment |
| Length | 20 characters, 22 characters, and empty input |
| Listing status | Lowercase input and unsupported characters |
| NIC code | Alphabetic characters, mixed alphanumeric, incorrect length |
| State code | Every supported code and unsupported codes |
| Incorporation year | Current year, future year, lower boundary, non-numeric year |
| Company category | Every recognized category and unknown category |
| ROC number | All zeroes, letters, mixed characters, incorrect length |
| Error aggregation | Multiple invalid segments in one CIN |
| Aliases | Legacy codes and aliases such as `TS`/`TG`, if your implementation supports them |

One particularly valuable test is deterministic year validation:

```typescript
it("accepts the supplied current year", () => {
  const result = validateCIN(
    "U72900TN2026PTC123456",
    2026
  );

  expect(result.isValid).toBe(true);
});

it("rejects a year after the supplied current year", () => {
  const result = validateCIN(
    "U72900TN2027PTC123456",
    2026
  );

  expect(result.isValid).toBe(false);
});
```

Passing `currentYear` explicitly makes these tests reproducible in future years.

Also test that an unknown but correctly formatted company category is handled according to your intended policy. If your engine allows unknown categories with a fallback description, the test should confirm that behaviour rather than expecting every unknown category to fail.

## 3. Test the API route independently

Your route is the boundary between the frontend, CIN engine and FileSure. It deserves its own test file:

`src/app/api/cin/check/route.test.ts`

I'd cover these scenarios:

| Request | Expected result |
| --- | --- |
| Valid CIN and successful provider response | 200 |
| Valid CIN but no API key | 200 with lookup unavailable |
| Structurally invalid CIN | 422 |
| Missing CIN | 400 |
| Empty CIN | 400 |
| Invalid JSON | 400 |
| Unsupported HTTP method | 405 |
| Provider timeout | 504, if that is your route's mapping |
| Provider server failure | 502 |
| Provider rate limit | Your documented mapped status |

Most importantly, test that invalid CINs never trigger an external lookup.

A representative test structure:

```typescript
import { describe, it, expect, vi } from "vitest";
import { POST } from "@/app/api/cin/check/route";
import { getCompanyDetails } from "@/lib/filesure";

vi.mock("@/lib/filesure", () => ({
  getCompanyDetails: vi.fn(),
}));

describe("POST /api/cin/check", () => {
  it("rejects invalid CIN without calling FileSure", async () => {
    const request = new Request(
      "http://localhost:3000/api/cin/check",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cin: "INVALID" }),
      }
    );

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(422);
    expect(body.success).toBe(false);
    expect(getCompanyDetails).not.toHaveBeenCalled();
  });

  it("rejects an empty CIN", async () => {
    const request = new Request(
      "http://localhost:3000/api/cin/check",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cin: "" }),
      }
    );

    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(getCompanyDetails).not.toHaveBeenCalled();
  });
});
```

This assumes the route imports `getCompanyDetails` from `@/lib/filesure`. If it imports a different export, mock that actual export instead.

## 4. Test timeout and abort handling

Timeout handling is particularly important because your FileSure client uses `AbortController`.

You can simulate a provider that never responds:

```typescript
it("handles a request timeout", async () => {
  fetchMock.mockImplementationOnce(
    (_url: string, options: RequestInit) =>
      new Promise((_resolve, reject) => {
        options.signal?.addEventListener("abort", () => {
          reject(new DOMException("Aborted", "AbortError"));
        });
      })
  );

  const timeoutClient = new FileSureClient({
    apiKey: "test-api-key",
    baseUrl: "https://api.filesure.in/v1",
    timeoutMs: 100,
  });

  const resultPromise = timeoutClient.getCompanyDetails(
    "U72900TN2020PTC123456"
  );

  await vi.waitFor(() => {
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  await vi.advanceTimersByTimeAsync(100);

  const result = await resultPromise;

  expect(result.status).toBe("error");

  if (result.status === "error") {
    expect(result.code).toBe("TIMEOUT");
  }
});
```

For this test, add `vi.useFakeTimers()` before starting the request and restore real timers in `afterEach`. If your implementation uses a different timeout mechanism, adapt the test to that mechanism.

## 5. Frontend tests

For the React UI, I'd use React Testing Library with Vitest and `jsdom`, or Playwright for browser-level tests.

Useful interactions to test:

- Typing lowercase CIN automatically converts it to uppercase.
- Character counter updates correctly.
- Verify button is disabled for invalid or incomplete input.
- Loading indicator appears during the request.
- Validation errors appear when appropriate.
- Successful lookup renders company information.
- Unavailable FileSure lookup doesn't hide decoded CIN data.
- Copy CIN copies the normalized CIN.
- Copy Report includes decoded information and the lookup status.
- Copy confirmation disappears after the feedback interval.
- Reset clears old results and errors.

One detail worth checking: when a user changes the CIN after a successful lookup, the old company details should disappear immediately. This prevents stale MCA data from appearing against a different CIN.

## 6. Add Playwright end-to-end tests

(Next phase)

Once the unit and route tests are reliable, add Playwright for the complete user journey.

**Example end-to-end journey**

1. Open the CIN Checker homepage.
2. Enter a valid structural CIN.
3. Click Verify CIN.
4. Check that all six decoded segments appear.
5. Verify the MCA lookup result or unavailable state.
6. Click Copy CIN and verify clipboard feedback.
7. Click Copy Report and verify the report contents.
8. Enter an invalid CIN and verify the error state.

You can also test mobile layout, browser console errors and accessibility basics.

---

## 7. Suggested test folder structure

As the project grows, I'd organize it like this:

```text
src/
├── app/
│   └── api/
│       └── cin/
│           └── check/
│               ├── route.ts
│               └── route.test.ts
│
├── lib/
│   ├── __tests__/
│   │   ├── cin.test.ts
│   │   └── filesure.test.ts
│   │
│   ├── cin.ts
│   └── filesure.ts
│
└── components/
    └── __tests__/
        └── ...
```

For FileSure, you could also keep a `fixtures/` directory containing sanitized sample provider responses. That makes it much easier to test changes to your response normalizer.

## 8. My recommended order of implementation

**Testing expansion checklist** · **0/7**

- [ ] 

**Add FileSure success and error-response tests**

High priority

- [ ] 

**Add network and timeout tests**

High priority

- [ ] 

**Add API route tests and verify invalid CINs don't call FileSure**

High priority

- [ ] 

**Expand CIN state, category and boundary coverage**

High priority

- [ ] 

**Add frontend interaction tests**

Medium priority

- [ ] 

**Add Playwright end-to-end tests**

Medium priority

- [ ] 

**Add coverage reporting and thresholds**

Later priority

**One final quality recommendation:** Don't aim for 100% coverage just for the number. Prioritize critical behaviour: correct CIN decoding, no unnecessary external API calls, graceful provider failures, no API-key exposure, and no stale company data. Those tests will protect the actual value of CIN Checker as you add features.

For your next development step, I'd start with `filesure.test.ts` and use a real sanitized sandbox response as the success fixture. That gives you the greatest confidence in the integration without spending money on repeated live API calls.

* * *

**You:**

Now I am ready to push the project to GitHub. What should I include in `.gitignore` and `README.md` so that `node_modules/`, `.next/`, and `.env.local` are never committed, and reviewers can easily understand the setup, API contract, and test commands?

* * *

**ChatGPT:**

Before pushing CIN Checker, I'd prepare two things: a strict `.gitignore` to protect local dependencies, build artifacts and secrets, and a professional `README.md` that lets a reviewer install, run, test and understand the application without asking you for instructions.

I'd also include a `.env.example` file. This is important because reviewers need to know which environment variables to configure, but must never receive your actual FileSure API key.

## 1\. Recommended `.gitignore`

Create or update `.gitignore` in your project root\:

```gitignore

# Dependencies
node_modules/
.pnp/
.pnp.js

# Next.js
.next/
out/
build/

# Environment variables and secrets
.env
.env.*
!.env.example

# Logs
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*
*.log

# Deployment
.vercel/

# TypeScript
*.tsbuildinfo
next-env.d.ts

# Testing and coverage
coverage/
.nyc_output/

# IDE and editor
.vscode/*
!.vscode/extensions.json
.idea/
*.swp
*.swo

# Operating system
.DS_Store
Thumbs.db
```

**Important details\:**

- `.env.*` ignores `.env.local`, `.env.development.local` and other environment-specific files.
- `!.env.example` explicitly allows your safe example configuration.
- `.next/`, `node_modules/` and coverage outputs should not be committed.
- Don't ignore your source files, `package-lock.json`, `vitest.config.ts` or Tailwind configuration.

## 2\. Create `.env.example`

This file should be committed to GitHub.

```dotenv

# FileSure MCA Data API
FILESURE_API_KEY=your_filesure_test_or_live_api_key
FILESURE_BASE_URL=https://api.filesure.in/v1
```

The reviewer can copy it\:

```powershell
Copy-Item .env.example .env.local
```

Then replace the placeholder with their own API key.

Your actual `.env.local` must remain untracked.

## 3\. Create the README.md

The README should answer five questions immediately\:

1. What does CIN Checker do?
2. What technologies does it use?
3. How can someone run it locally?
4. How does the API work?
5. How can someone verify the project works?

Here's a complete draft you can use.

:::writing{variant="document" id="63821"}
# CIN Checker

**Validate, Decode and Verify Indian Corporate Identification Numbers.**

CIN Checker is a web application that validates and decodes 21-character Indian Corporate Identification Numbers (CINs). It also integrates with the FileSure MCA Data API to retrieve company registration information.

The application helps users understand the structure of a CIN, identify its individual components, and retrieve available company master data through an external API.

## Features

- **CIN Validation:** Validates the 21-character structure and individual CIN segments.
- **Automatic Normalization:** Converts input to uppercase and removes unnecessary whitespace.
- **CIN Decoding:** Extracts listing status, industry code, state code, incorporation year, company category and ROC registration number.
- **MCA Data Lookup:** Retrieves company information through the FileSure MCA Data API.
- **Graceful API Handling:** Supports unavailable credentials, network failures, timeouts and provider errors.
- **Copy CIN:** Copies the normalized CIN to the clipboard.
- **Copy Report:** Generates a text report containing validation, decoded information and available company details.
- **CIN Format Guide:** Provides an explanation of the six CIN segments.
- **Responsive Interface:** Built with Tailwind CSS for desktop and mobile devices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | Application framework |
| React 18 | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Zod | Request validation |
| FileSure MCA API | Company master data |
| Vitest | Unit testing |
| ESLint | Code quality |

## CIN Structure

A Corporate Identification Number contains 21 characters.

| Positions | Length | Description |
|---|---:|---|
| 1 | 1 | Listing status (`L` or `U`) |
| 2–6 | 5 | NIC industry code |
| 7–8 | 2 | State or UT code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Company category |
| 16–21 | 6 | ROC registration number |

Example format:

`U72900TN2020PTC123456`

This is an illustrative CIN used to demonstrate the format, not a claim that a registered company exists with this number.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_DIRECTORY
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local environment file by copying the example:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Configure the following variables:

```env
FILESURE_API_KEY=your_filesure_api_key
FILESURE_BASE_URL=https://api.filesure.in/v1
```

You can obtain API credentials through the FileSure developer portal.

**Important:** The FileSure API key must remain server-side. Never expose it through a `NEXT_PUBLIC_` environment variable or commit `.env.local` to GitHub.

The application supports CIN validation and decoding even when FileSure credentials are unavailable. Live MCA lookup requires valid provider credentials and access to the relevant company records.

### 4. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

## API Documentation

### CIN Verification Endpoint

**Endpoint:**

`POST /api/cin/check`

**Request Content-Type:**

`application/json`

#### Request Body

```json
{
  "cin": "U72900TN2020PTC123456"
}
```

#### Processing Flow

1. Receives the CIN from the client.
2. Validates the request payload.
3. Normalizes the CIN.
4. Performs structural validation.
5. Decodes the CIN into its six components.
6. Calls FileSure only when the CIN is structurally valid.
7. Returns decoded information and the company lookup result.

#### Successful Response

A successful lookup follows this general response structure:

```json
{
  "success": true,
  "data": {
    "cin": "U72900TN2020PTC123456",
    "decoded": {
      "listingStatus": "U",
      "industryCode": "72900",
      "stateCode": "TN",
      "incorporationYear": 2020,
      "companyCategory": "PTC",
      "rocNumber": "123456"
    },
    "companyLookup": {
      "status": "success",
      "company": {
        "companyName": "Example Technologies Private Limited",
        "companyStatus": "Active"
      }
    }
  }
}
```

The company information above is illustrative. Actual fields depend on the FileSure response and the application's response normalizer.

#### Lookup Unavailable Response

When the CIN is structurally valid but the FileSure API key is unavailable:

```json
{
  "success": true,
  "data": {
    "cin": "U72900TN2020PTC123456",
    "decoded": {},
    "companyLookup": {
      "status": "unavailable",
      "message": "Live company lookup is unavailable."
    }
  }
}
```

The decoded object in this example is abbreviated. The application returns the actual decoded CIN fields.

#### Error Handling

| HTTP Status | Meaning |
|---|---|
| 400 | Invalid request or malformed JSON |
| 422 | Structurally invalid CIN |
| 502 | External provider failure |
| 504 | Provider timeout |

Provider rate-limit and other errors are mapped according to the route implementation.

## Testing

The project uses Vitest for unit testing.

### Run all unit tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Generate test coverage

```bash
npm run test:coverage
```

### TypeScript validation

```bash
npx tsc --noEmit
```

### ESLint

```bash
npm run lint
```

### Production build

```bash
npm run build
```

### Current Verification Status

The project has successfully passed the following checks:

- 37 unit tests passing.
- TypeScript validation with zero errors.
- ESLint with zero errors.
- Successful Next.js production build.

These results reflect the current development verification and should be rerun after future changes.

## Security Considerations

- API credentials are stored in server-side environment variables.
- `.env.local` and other environment-specific files are excluded from Git.
- FileSure requests are handled server-side.
- Invalid CINs are rejected before external API calls.
- API responses are handled with appropriate error states.
- The application does not require a user account or database for its core functionality.

## Important Notes

**Structural validation is not proof of company registration.**

A CIN can satisfy all structural checks without necessarily belonging to an existing or active company.

The live MCA lookup is a separate operation. Its availability depends on FileSure credentials, sandbox restrictions, provider availability and company data access.

The CIN decoder should also be treated as a structural interpretation of the CIN, not an authoritative legal determination.

## Project Structure

```text
cin-checker/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── cin/
│   │   │       └── check/
│   │   │           └── route.ts
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   └── lib/
│       ├── __tests__/
│       │   └── cin.test.ts
│       ├── cin.ts
│       └── filesure.ts
│
├── public/
├── .env.example
├── .gitignore
├── eslint configuration
├── package.json
├── package-lock.json
├── tailwind.config.ts
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

## Future Improvements

- Expanded FileSure integration testing.
- Additional CIN edge-case validation.
- Improved API rate limiting.
- End-to-end browser testing.
- Additional company information and validation features.

## License

Specify the license applicable to this project before publishing or distributing it.
:::

## 4\. Important GitHub security checks

Before your first push, do these checks from PowerShell.

**A. Check that secrets are ignored**

```powershell
git check-ignore -v .env.local
git check-ignore -v node_modules/
git check-ignore -v .next/
```

All three should report the matching `.gitignore` rule.

**B. Check for previously tracked environment files**

```powershell
git ls-files .env.local
```

If this returns `.env.local`, it is already tracked. Remove it from Git's index\:

```powershell
git rm --cached .env.local
```

This does not delete your local file. If an actual API key was committed previously, rotate it with FileSure as well; removing it from the latest commit does not remove it from Git history.

**C. One adjustment to the earlier `.gitignore`**

I recommend removing this line from the earlier example\:

```gitignore
next-env.d.ts
```

Keep `next-env.d.ts` tracked if your Next.js project generates it and includes it in your TypeScript setup. It is not a secret.

## 5\. First GitHub push

Once everything is ready\:

```powershell
git status
git add .
git status
git commit -m "Initial release: CIN Checker"
git push -u origin main
```

If you haven't connected the GitHub repository yet\:

```powershell
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git branch -M main
git push -u origin main
```

**Final pre-push checklist**

- [ ] `.env.local` is ignored.
- [ ] `node_modules/` is ignored.
- [ ] `.next/` is ignored.
- [ ] `.env.example` is committed.
- [ ] `package-lock.json` is committed.
- [ ] `README.md` is committed.
- [ ] No real API key appears in source files or Git history.
- [ ] `npm test` passes.
- [ ] `npx tsc --noEmit` passes.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.

**My recommendation\:** Keep the README honest and reproducible. In particular, distinguish structural CIN validation from live MCA verification, and clearly document that FileSure credentials are optional for local decoding but required for live lookups. That will make the repository much easier for technical reviewers to evaluate.

* * *

**You:**

I want to deploy the Next.js app to Vercel so reviewers can test a live URL. When I tried deploying from my local `CINCHECKER` folder, Vercel rejected the uppercase project name. How should I deploy it cleanly with a lowercase project name (`cin-checker`), configure `FILESURE_API_KEY` in Vercel Environment Variables, and make sure Deployment Protection doesn't block reviewers from opening the live URL?

* * *

**ChatGPT:**

You can deploy CIN Checker directly from your existing `CINCHECKER` folder. **You do not need to rename the local Windows folder**—Vercel's project name is separate from your folder name.

I'd use `cin-checker` as the Vercel project name, connect your GitHub repository, configure FileSure credentials in Vercel, and make the production deployment publicly accessible to reviewers.

## 1\. Create the Vercel project with a lowercase name

Vercel project names must be lowercase and can contain letters, numbers, periods, underscores and hyphens. `cin-checker` is valid. 

**Recommended deployment identity**

Local folder **CINCHECKER**

GitHub repository **cin-checker**

Vercel project (cin-checker)

Production URL **cin-checker.vercel.app**

### Recommended: Deploy through GitHub

1. Push your latest working code to GitHub.
2. Open urlVercel — Add New Projecthttps://vercel.com/new\.
3. Sign in using GitHub.
4. Select **Import Git Repository**\.
5. Find and import your CIN Checker repository.
6. Set the project name to\:

```text
cin-checker
```

7. Confirm the framework is detected as **Next.js**\.
8. Keep the root directory as `./` if `package.json` is in your repository root.
9. Keep the default build command (`next build`\).
10. Select Deploy.

This is preferable to repeatedly deploying from your local folder because future GitHub pushes can trigger automatic deployments. 

## 2\. Configure FileSure environment variables

This is important: your FileSure API key must be configured on Vercel, not placed in `page.tsx`, committed to GitHub, or added with a `NEXT_PUBLIC_` prefix.

After importing the project\:

1. Open your Vercel project.
2. Go to **Settings → Environment Variables**\.
3. Add the following variables.

**Environment variable configuration**

Variable 1 — Name

**FILESURE\_API\_KEY**

[Copy]

Value

`fsk_test_your_actual_test_key`

---

Variable 2 — Name

**FILESURE\_BASE\_URL**

[Copy]

Value

`https://api.filesure.in/v1`

---

**Environment selection**

- [x] Production
- [ ] Preview (optional)
- [ ] Development (optional)

For your first public demonstration, a FileSure sandbox key is fine, provided it works for the sandbox CINs you intend to demonstrate.

Select **Production** for the production deployment. You can also configure a separate sandbox key for Preview deployments if you want to test changes independently.

Vercel encrypts environment-variable values at rest. Changes only apply to new deployments, so save the variables and redeploy. 

**Do not use\:**

```env
NEXT_PUBLIC_FILESURE_API_KEY=...
```

Your existing server-side `process.env.FILESURE_API_KEY` implementation is the correct approach.

## 3\. Configure Deployment Protection so reviewers can access the app

This is the most important setting for your reviewer experience.

Open\:

**Vercel Dashboard → cin-checker → Settings → Deployment Protection**

Vercel offers different protection scopes. Standard Protection protects preview and deployment URLs while leaving production domains accessible publicly. All Deployments protection also blocks public access to production. 

**Recommended setting for CIN Checker**

**Production deployment** (Public)

Reviewers can open your production URL without signing into Vercel.

---

**Deployment Protection**

(Standard Protection)

- Production domain: public.
- Preview deployments: protected.
- Unique deployment URLs: protected.

This is the recommended arrangement when reviewers need one stable public application URL.

### What if your production URL still asks reviewers to log in?

Check the following\:

1. Open **Settings → Deployment Protection**\.
2. Check whether **All Deployments** is enabled.
3. Change the scope to **Standard Protection**, or disable protection for the production deployment if that is the available configuration.
4. Save your settings.
5. Open the production URL in an incognito/private browser window.

Don't send reviewers a protected preview URL. Send them the production domain instead.

Standard Protection is available across Vercel plans. Password Protection has separate plan restrictions, so you don't need it for this public reviewer setup. 

## 4\. If you prefer deploying from your local CINCHECKER folder

You can also use Vercel CLI without renaming the Windows folder.

Open PowerShell inside `CINCHECKER`\:

```powershell
npm install -g vercel
vercel login
```

If this folder was previously linked to an incorrectly named project, remove its local Vercel link\:

```powershell
Remove-Item -Recurse -Force .vercel
```

Then run\:

```powershell
vercel link
```

When prompted\:

1. Select your Vercel account/team.
2. Choose to create a new project, if it doesn't already exist.
3. Enter `cin-checker` as the project name.
4. Confirm the project settings.

Then deploy\:

```powershell
vercel deploy --prod
```

The CLI supports project creation and linking independently of your local folder name. 

## 5\. Final deployment verification

Once deployment succeeds, open the production URL in an incognito window and test these scenarios.

**CIN Checker production checklist**

Deployment verification **/**

If the homepage works but the MCA lookup is unavailable, check the Vercel Function logs and confirm that `FILESURE_API_KEY` is configured for Production. Also confirm that the deployed code reads the variable server-side.

## 6\. Share these links with your reviewers

Once the deployment is successful, provide\:

| Resource | What reviewers use it for |
|--------|--------|
| `https://cin-checker.vercel.app` | Live application |
| Your GitHub repository URL | Source code |
| Repository `README.md` | Setup, architecture and API documentation |

The exact Vercel URL depends on whether `cin-checker.vercel.app` is available to your account. Confirm the assigned production domain in **Settings → Domains** before sharing it.

Useful official references\:

- urlVercel project naming rulesturn777613search0
- urlVercel environment variablesturn777613search7
- urlVercel Deployment Protectionturn777613search3

**My recommendation\:** Use GitHub integration, keep the project name `cin-checker`, configure your FileSure sandbox credentials for Production, and use Standard Protection so your production domain is publicly accessible. That gives reviewers one stable URL without requiring them to create Vercel accounts.

* * *

**You:**

The app is now live on Vercel and pushed to GitHub. Before I submit it, what final checks should I run on the live deployment, and what are the most practical production improvements I should keep in mind if this project grows (like caching FileSure lookups or adding rate limiting)?

* * *

**ChatGPT:**

Congratulations! At this point, CIN Checker has moved beyond a local project: you have a working application, automated tests, a clean production build, a GitHub repository and a live Vercel deployment.

For submission, I would focus on **proving that the deployed application works reliably**, rather than adding lots of new features at the last minute.

There are two parts to this final review:

1. A production smoke-test checklist for the live URL.
2. A practical improvement roadmap for making CIN Checker production-ready as usage grows.

# 1. Final checks on the live deployment

## A. Core functionality

Test these scenarios directly on the production URL, preferably in an incognito browser.

| Test | Expected result |
| --- | --- |
| Open homepage | Loads without authentication |
| Enter lowercase CIN | Automatically converts to uppercase |
| Enter CIN with spaces | Normalizes correctly |
| Enter valid structural CIN | Validation succeeds |
| Enter invalid-length CIN | Displays validation error |
| Enter invalid state code | Displays appropriate error |
| Enter future incorporation year | Rejects the CIN |
| Decode valid CIN | All six segments appear correctly |
| Copy CIN | Copies normalized CIN |
| Copy Report | Copies complete report |
| Reset input | Clears previous results |

## B. FileSure integration

This is especially important because the live application uses an external provider.

Test at least these cases:

- A FileSure-approved sandbox CIN returns company details.
- An unsupported sandbox CIN produces a graceful lookup error.
- A missing API key does not break CIN decoding.
- A provider timeout does not leave the interface loading indefinitely.
- A provider error does not erase the successfully decoded CIN.

**Important distinction**

CIN structural validation · (Independent)

Live MCA company lookup · (External dependency)

A FileSure outage should never prevent your application from validating and decoding the CIN.

## C. Production and security checks

| Check | What to verify |
| --- | --- |
| API key | Not visible in browser JavaScript or Network responses |
| API endpoint | Only the intended POST endpoint is exposed |
| HTTP errors | Correct 400, 422, 502 and 504 responses |
| Deployment Protection | Production URL is publicly accessible |
| Environment variables | Production has the correct FileSure credentials |
| HTTPS | Browser uses HTTPS |
| Mobile layout | No horizontal overflow or broken cards |
| Browser console | No critical errors |
| Vercel logs | No repeated server exceptions |

Also test the application on Chrome and one other browser. Your reviewers might use different devices.

Next.js's official [production checklist](https://nextjs.org/docs/14/app/building-your-application/deploying/production-checklist?utm_source=chatgpt.com) covers deployment, performance, security and accessibility considerations.

## D. Final automated checks

Run these locally one last time before submitting:

```bash
npm test
npx tsc --noEmit
npm run lint
npm run build
```

Then confirm that the latest GitHub commit is the same code deployed to Vercel.

One useful extra check: open the production deployment's Vercel Function logs while performing a test lookup. Confirm that errors are understandable and that API credentials are never printed.

---

# 2. Practical production improvements

I would prioritize these six improvements. You don't need all of them before submitting.

## 1. Cache FileSure lookups

(High priority as usage grows)

This is probably the most useful improvement because repeated requests for the same CIN can create unnecessary external API calls and potentially increase your provider costs.

For example:

- Reviewer A checks a company.
- Reviewer B checks the same company.
- Reviewer C checks the same company.

Without caching, you could make three FileSure requests.

With caching, the first request retrieves the data and subsequent requests reuse the stored result until it expires.

**Recommended initial policy:**

| Data | Suggested TTL |
| --- | --- |
| Successful company lookup | 6–24 hours |
| Company not found | 5–15 minutes |
| Provider timeout/error | Don't cache |
| Missing API key | Don't cache |

These are suggested starting values, not FileSure freshness guarantees. Adjust them according to provider terms and how current the displayed company data needs to be.

### Recommended architecture

**User submits CIN**

↓

**Next.js API route**

↓

**Shared cache lookup**

Key: normalized CIN

(Cache hit)

Return cached data

(Cache miss)

Call FileSure

↓

**Store successful result with expiry**

For a Vercel deployment, use a shared external cache such as [Upstash Redis](https://upstash.com/?utm_source=chatgpt.com) rather than a JavaScript `Map`.

Why? Vercel functions can run in different instances. An in-memory cache is not reliably shared between them and can disappear when an instance restarts.

A simplified cache key could be:

```ts
const cacheKey = `cin:${normalizedCIN}`;
```

Store only the normalized company response, not API credentials or raw provider error details.

**Important:** Your current FileSure request uses `cache: "no-store"`. Keep that initially. Implement caching explicitly in your application rather than accidentally enabling caching on the external fetch. Next.js documents the distinction in its [caching guide](https://nextjs.org/docs/14/app/building-your-application/caching?utm_source=chatgpt.com).

## 2. Add API rate limiting

(High priority before public growth)

Because your endpoint can trigger an external API call, unrestricted public access could lead to unnecessary requests or provider charges.

I recommend starting with a limit such as:

- 10 lookup requests per IP per minute.
- A separate daily usage budget for your FileSure integration.
- HTTP `429 Too Many Requests` when the limit is exceeded.

These are initial example limits; tune them after observing legitimate traffic and provider quotas.

Example response:

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later."
  }
}
```

### Suggested implementation

Use a shared rate-limiting service such as:

- [Upstash Rate Limit SDK](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview?utm_source=chatgpt.com)
- [Vercel rate limiting documentation](https://vercel.com/docs/security/rate-limiting?utm_source=chatgpt.com)

A simple in-memory counter is not sufficient for a scaled deployment because different function instances won't necessarily share the same counter. Next.js also specifically warns about this limitation in its [backend security guidance](https://nextjs.org/docs/app/guides/backend-for-frontend?utm_source=chatgpt.com).

I'd implement rate limiting before calling FileSure, not after it.

Also consider a daily provider-call budget. An IP limit alone doesn't prevent many different IPs from collectively exhausting your API quota.

## 3. Improve error handling and observability

Currently, your application handles provider errors gracefully. The next step is making it easier to diagnose failures.

I recommend recording structured events such as:

| Event | Information to record |
| --- | --- |
| `cin_validation_failed` | Error category |
| `filesure_lookup_started` | Request correlation ID |
| `filesure_lookup_success` | Duration and cache status |
| `filesure_lookup_failed` | Sanitized error code |
| `rate_limit_triggered` | Limit category |

Example:

```ts
console.info("FileSure lookup completed", {
  requestId,
  durationMs,
  status: result.status,
});
```

Avoid logging:

- API keys.
- Authorization headers.
- Full environment-variable values.
- Unnecessary personal or request data.

You could later integrate [Sentry](https://sentry.io/?utm_source=chatgpt.com) for exception monitoring and alerting.

## 4. Add stronger API protection

As usage grows, I would add:

- Request body size limits.
- Strict JSON content-type checks.
- Server-side CIN validation before external requests.
- Request timeouts.
- CORS restrictions if you introduce separate frontend domains.
- Security headers.
- A controlled retry policy.

One important detail: retries can be expensive if FileSure charges for successful lookups. Avoid retrying authentication failures, invalid CINs and other permanent errors. For transient errors, use a small retry budget and respect provider rate-limit instructions.

Also, do not assume that CORS protects your API. A public endpoint can still be called directly outside a browser.

## 5. Improve cache and API consistency

As your application develops, I'd introduce a dedicated service layer rather than putting more logic directly into the route.

A future structure could look like:

```text
src/
├── app/
│   └── api/
│       └── cin/
│           └── check/
│               └── route.ts
│
├── lib/
│   ├── cin.ts
│   └── filesure.ts
│
├── services/
│   ├── cin-service.ts
│   ├── company-cache.ts
│   └── rate-limit.ts
│
├── types/
│   └── company.ts
│
└── lib/
    └── __tests__/
```

Responsibilities:

- `cin.ts`: structural validation and decoding.
- `filesure.ts`: external API communication.
- `cin-service.ts`: combines validation, caching and provider lookup.
- `company-cache.ts`: shared cache access and expiry.
- `rate-limit.ts`: request limits.
- `route.ts`: HTTP request and response handling.

This makes each component independently testable.

## 6. Add accessibility and usability improvements

These won't reduce API costs, but they make the product more professional.

I'd consider:

- Proper labels for the CIN input.
- Keyboard navigation for all buttons.
- Visible focus indicators.
- Accessible success and error announcements using `aria-live`.
- Better mobile spacing.
- A clear indication of when company details were retrieved.
- A distinction between structural validation and live company verification.

For example, show:

`Last retrieved: 27 December 2026, 11:42 PM IST`

Only display this if you actually track the retrieval timestamp; don't use the current time as a substitute.

---

# 3. What I would implement first

You don't need to introduce Redis, monitoring services or a database immediately. CIN Checker is currently a relatively small, stateless application.

Here's the roadmap I'd follow:

| Improvement | Priority | When |
| --- | --- | --- |
| Production smoke tests | Critical | Before submission |
| API key protection | Critical | Already implemented; verify |
| Shared rate limiting | High | Before public growth |
| FileSure response caching | High | When repeated lookups increase |
| Structured logging | Medium | As usage grows |
| Sentry monitoring | Medium | When monitoring real users |
| Separate service layer | Medium | When backend complexity increases |
| Playwright E2E tests | Medium | Next testing phase |
| Database and user accounts | Low | Only if product requirements need them |

## 4. Additional tests to protect these improvements

When you implement caching and rate limiting, add these tests:

**Caching**

- First request calls FileSure.
- Second request for the same CIN uses cached data.
- Different CINs use different cache keys.
- Expired entries trigger a new lookup.
- Failed provider responses aren't cached.
- Concurrent requests don't create unnecessary duplicate lookups.

**Rate limiting**

- Requests below the threshold succeed.
- Requests above the threshold return 429.
- Counters expire correctly.
- Different users/IPs are handled independently.
- The rate limiter still works across different Vercel function instances.

**Security**

- API key never appears in frontend responses.
- Malformed JSON is rejected.
- Oversized requests are rejected.
- Invalid CINs never reach FileSure.

---

# 5. My final submission checklist

**CIN Checker — Release readiness**

Overall completion · **0/19**

**Live functionality**

- [ ] Homepage loads publicly

- [ ] CIN normalization and validation work

- [ ] Six-segment decoding is correct

- [ ] FileSure sandbox lookup works

- [ ] Provider failure is handled gracefully

- [ ] Copy CIN and Copy Report work

- [ ] Mobile layout is correct

---

**Deployment and security**

- [ ] Production deployment is the latest GitHub commit

- [ ] Production environment variables are configured

- [ ] No API key is exposed in the browser

- [ ] No Vercel login is required for reviewers

- [ ] HTTPS works

- [ ] No critical errors in Vercel logs

---

**Project quality**

- [ ] 37+ unit tests pass

- [ ] TypeScript checks pass

- [ ] ESLint passes

- [ ] Production build passes

- [ ] README setup instructions are accurate

- [ ] .env.local and node_modules are ignored

## My final recommendation

For your current submission, I would **not make major architectural changes**. Your application already has the important foundations: validation, decoding, an external API integration, graceful error handling, tests and deployment.

Prioritize these three things:

1. Verify the production URL using the checklist.
2. Keep the FileSure API key secure and monitor provider usage.
3. Document caching and rate limiting as planned improvements rather than rushing to implement them without evidence of demand.

The strongest technical story for CIN Checker is that it separates structural CIN validation from external MCA data retrieval, handles provider failures independently, and has automated tests protecting its core behaviour.

That's a good, defensible engineering project—not just a frontend connected to an API.

Useful references for your next development phase: [Next.js backend security guidance](https://nextjs.org/docs/app/guides/backend-for-frontend?utm_source=chatgpt.com), [Next.js caching documentation](https://nextjs.org/docs/14/app/building-your-application/caching?utm_source=chatgpt.com), and [Next.js production checklist](https://nextjs.org/docs/14/app/building-your-application/deploying/production-checklist?utm_source=chatgpt.com).

* * *

**You:**

![Image 1](https://chatgpt.com/backend-api/estuary/content?id=file_00000000be009211b08ee50ab9beabe1&ts=499565&p=fs&cid=1&sig=df7e0df106178712ca6dfc0b361fd321f2b66a0e23399d560a97712587f76f52&v=0)

we have already added a ai chat that i have conversed with the gemini and now what they want t

* * *

**ChatGPT:**

Achyut, this is an additional submission requirement. **They want the actual, complete AI conversation exports inside your GitHub repository, not just a link to one AI conversation.**

Looking at your screenshot, here's what it means.

## 1. What you have submitted vs. what they now want

**Already submitted**

**One AI chat link**

Your Gemini conversation link was included in the submission.

---

**Additional requirement**

**Complete AI chat exports**

They want the full conversation records added to an `ai-chats` folder in your GitHub repository.

## 2. What you should do

Create this folder in your existing `cin-checker` repository:

```text
cin-checker/
│
├── ai-chats/
│   ├── Gemini/
│   │   └── gemini-cin-checker-conversation.pdf
│   │
│   ├── ChatGPT/
│   │   └── chatgpt-cin-checker-conversation.pdf
│   │
│   └── README.md
│
├── src/
├── public/
├── package.json
├── README.md
└── ...
```

These are suggested filenames and organization, not a confirmed required format.

### What should be included?

- The complete Gemini conversation used for building CIN Checker.
- Relevant ChatGPT conversations used during planning, coding, debugging and testing, if those were part of the project work.
- Both your prompts and the AI's responses.
- Any relevant follow-up discussions and debugging conversations.

Don't submit only selected screenshots or short summaries if they specifically request complete exports.

## 3. How to export your Gemini conversation

1. Open your Gemini conversation.
2. Check the conversation's sharing or export options.
3. See whether you can export or print the complete conversation.
4. Save it as PDF or another format specified in their email.
5. Place the exported file inside `ai-chats/Gemini/`.

For ChatGPT, similarly use the conversation export or available sharing/export options to obtain the relevant full conversations.

**Important:** The screenshot says to see your email for instructions. We should follow that email's specified export format, naming convention and scope rather than assume PDF is mandatory.

## 4. Push the folder to GitHub

Once the exports are ready:

```bash
git add ai-chats/
git commit -m "Add complete AI conversation exports"
git push origin main
```

Then verify that the folder and its files are visible in your GitHub repository.

## 5. Deadline

(Additional submission requirement)

**Wednesday, 30 December**

**12:34 AM IST**

As stated in your submission screenshot.
