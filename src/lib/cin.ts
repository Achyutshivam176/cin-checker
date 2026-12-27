export interface CINStructure {
  listingStatus: string
  industryCode: string
  stateCode: string
  incorporationYear: string
  companyCategory: string
  registrationNumber: string
}

export interface CINValidationResult {
  valid: boolean
  normalized?: string
  structure?: CINStructure
  errors: string[]
}

export interface CINDecodeResult {
  listingStatus: string
  listingStatusDescription: string
  industryCode: string
  industryDescription?: string
  stateCode: string
  stateDescription: string
  incorporationYear: string
  companyCategory: string
  categoryDescription: string
  registrationNumber: string
}

export const LISTING_STATUSES: Record<string, string> = {
  L: "Listed",
  U: "Unlisted",
}

export const COMPANY_CATEGORIES: Record<string, string> = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  GOI: "Government Company",
  SGC: "State Government Company",
  GAP: "Public Limited Company with Limited Liability",
  GAT: "Private Limited Company with Limited Liability",
  FTC: "Foreign Company",
  FUL: "Foreign Limited Liability Partnership",
  ULL: "Limited Liability Partnership",
}

export const STATE_CODES: Record<string, string> = {
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CT: "Chhattisgarh",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TG: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal",
  AN: "Andaman and Nicobar Islands",
  CH: "Chandigarh",
  DN: "Dadra and Nagar Haveli",
  DD: "Daman and Diu",
  DL: "Delhi",
  LD: "Lakshadweep",
  PY: "Puducherry",
  LA: "Ladakh",
  JK: "Jammu and Kashmir",
  LH: "Ladakh",
}

export const CIN_LENGTH = 21

export function normalizeCIN(input: string | undefined | null): string {
  if (input == null) return ""
  return String(input).trim().toUpperCase().replace(/\s+/g, "")
}

export function validateStateCode(code: string): boolean {
  return code.length === 2 && Object.prototype.hasOwnProperty.call(STATE_CODES, code)
}

export function validateCompanyCategory(category: string): boolean {
  return category.length === 3 && Object.prototype.hasOwnProperty.call(COMPANY_CATEGORIES, category)
}

export function validateIncorporationYear(year: string): boolean {
  if (year.length !== 4) return false
  const y = parseInt(year, 10)
  if (Number.isNaN(y)) return false
  const currentYear = new Date().getFullYear()
  return y >= 1900 && y <= currentYear
}

export function validateIndustryCode(code: string): boolean {
  // Five-character alphanumeric industry code (NIC-based)
  return /^[A-Z0-9]{5}$/.test(code)
}

export function validateListingStatus(status: string): boolean {
  return status === "L" || status === "U"
}

export function validateRegistrationNumber(regNo: string): boolean {
  return /^\d{6}$/.test(regNo)
}

export function validateCIN(input: string | undefined | null): CINValidationResult {
  const errors: string[] = []
  const normalized = normalizeCIN(input)

  if (normalized === "") {
    return { valid: false, errors: ["CIN input is empty. Please enter a 21-character Corporate Identification Number."] }
  }

  if (normalized.length !== CIN_LENGTH) {
    return {
      valid: false,
      errors: [
        `CIN must be exactly ${CIN_LENGTH} characters. Provided input has ${normalized.length} character(s) after normalization.`,
      ],
    }
  }

  const listingStatus = normalized[0]
  const industryCode = normalized.slice(1, 6)
  const stateCode = normalized.slice(6, 8)
  const incorporationYear = normalized.slice(8, 12)
  const companyCategory = normalized.slice(12, 15)
  const registrationNumber = normalized.slice(15, 21)

  const structure: CINStructure = {
    listingStatus,
    industryCode,
    stateCode,
    incorporationYear,
    companyCategory,
    registrationNumber,
  }

  if (!validateListingStatus(listingStatus)) {
    errors.push("Position 1: Listing status must be 'L' (Listed) or 'U' (Unlisted).")
  }

  if (!validateIndustryCode(industryCode)) {
    errors.push("Positions 2–6: Industry code must be a 5-character alphanumeric code.")
  }

  if (!validateStateCode(stateCode)) {
    errors.push(`Positions 7–8: Invalid state code '${stateCode}'.`)
  }

  if (!validateIncorporationYear(incorporationYear)) {
    errors.push(`Positions 9–12: Invalid incorporation year '${incorporationYear}'.`)
  }

  if (!validateCompanyCategory(companyCategory)) {
    errors.push(`Positions 13–15: Invalid company category '${companyCategory}'.`)
  }

  if (!validateRegistrationNumber(registrationNumber)) {
    errors.push("Positions 16–21: Registration number must be a 6-digit number.")
  }

  return {
    valid: errors.length === 0,
    normalized,
    structure,
    errors,
  }
}

export function decodeCIN(input: string): CINDecodeResult {
  const normalized = normalizeCIN(input)
  const listingStatus = normalized[0]
  const industryCode = normalized.slice(1, 6)
  const stateCode = normalized.slice(6, 8)
  const incorporationYear = normalized.slice(8, 12)
  const companyCategory = normalized.slice(12, 15)
  const registrationNumber = normalized.slice(15, 21)

  return {
    listingStatus,
    listingStatusDescription: LISTING_STATUSES[listingStatus] || listingStatus,
    industryCode,
    industryDescription: industryCode,
    stateCode,
    stateDescription: STATE_CODES[stateCode] || stateCode,
    incorporationYear,
    companyCategory,
    categoryDescription: COMPANY_CATEGORIES[companyCategory] || companyCategory,
    registrationNumber,
  }
}
