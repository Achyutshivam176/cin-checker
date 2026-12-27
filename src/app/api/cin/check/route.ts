import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import {
  validateCIN,
  decodeCIN,
  normalizeCIN,
  type CINValidationResult,
} from "@/lib/cin"
import { FileSureClient, type LookupResult } from "@/lib/filesure"

const checkSchema = z.object({
  cin: z.string().min(1, "CIN is required"),
})

function getClient(): FileSureClient {
  return new FileSureClient({
    apiKey: process.env.FILESURE_API_KEY,
    baseUrl: process.env.FILESURE_API_BASE_URL ?? "https://api.filesure.in",
    timeoutMs: Number(process.env.FILESURE_REQUEST_TIMEOUT_MS ?? 10000),
  })
}

export const runtime = "nodejs"

export async function POST(request: NextRequest): Promise<NextResponse> {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { valid: false, error: "Malformed request body. JSON is required." },
      { status: 400 }
    )
  }

  const parse = checkSchema.safeParse(body)
  if (!parse.success) {
    return NextResponse.json(
      {
        valid: false,
        error: "Validation error.",
        details: parse.error.flatten().fieldErrors,
      },
      { status: 400 }
    )
  }

  const rawCIN: string = parse.data.cin
  const normalized = normalizeCIN(rawCIN)

  const validation: CINValidationResult = validateCIN(rawCIN)

  const response: {
    input: string
    normalized: string
    valid: boolean
    errors: string[]
    structure: CINValidationResult["structure"] | null
    decoded: CINValidationResult["structure"] & {
      listingStatusDescription: string
      stateDescription: string
      categoryDescription: string
    } | null
    lookup: LookupResult
  } = {
    input: rawCIN,
    normalized,
    valid: validation.valid,
    errors: validation.errors,
    structure: validation.structure ?? null,
    decoded: null,
    lookup: {
      found: false,
      source: "FileSure MCA Data API",
      status: "unavailable",
      error: "Lookup not performed for invalid CIN.",
    },
  }

  if (validation.valid && validation.structure) {
    const decoded = decodeCIN(normalized)
    response.decoded = {
      listingStatus: decoded.listingStatus,
      industryCode: decoded.industryCode,
      stateCode: decoded.stateCode,
      incorporationYear: decoded.incorporationYear,
      companyCategory: decoded.companyCategory,
      registrationNumber: decoded.registrationNumber,
      listingStatusDescription: decoded.listingStatusDescription,
      stateDescription: decoded.stateDescription,
      categoryDescription: decoded.categoryDescription,
    }

    const client = getClient()
    response.lookup = await client.lookupCompany(normalized)
  }

  return NextResponse.json(response, { status: 200 })
}
