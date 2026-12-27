import { describe, it, expect, beforeEach, vi } from "vitest"
import { normalizeCIN, validateCIN, decodeCIN, validateStateCode, validateCompanyCategory, validateIncorporationYear, validateIndustryCode, validateListingStatus, validateRegistrationNumber, CIN_LENGTH, LISTING_STATUSES, COMPANY_CATEGORIES, STATE_CODES } from "@/lib/cin"

// ── normalizeCIN ──────────────────────────────────────────────────────
describe("normalizeCIN", () => {
  it("preserves empty string when null passed", () => {
    expect(normalizeCIN(null)).toBe("")
  })

  it("preserves empty string when undefined passed", () => {
    expect(normalizeCIN(undefined)).toBe("")
  })

  it("removes leading/trailing whitespace", () => {
    expect(normalizeCIN("  L74110KA2013PLC096530  ")).toBe("L74110KA2013PLC096530")
  })

  it("converts lowercase to uppercase", () => {
    expect(normalizeCIN("l74110ka2013plc096530")).toBe("L74110KA2013PLC096530")
  })

  it("removes internal extra whitespace", () => {
    expect(normalizeCIN("L 7 4 1 1 0 K A 2 0 1 3 P L C 0 9 6 5 3 0")).toBe("L74110KA2013PLC096530")
  })

  it("handles already normalized input", () => {
    expect(normalizeCIN("L74110KA2013PLC096530")).toBe("L74110KA2013PLC096530")
  })
})

// ── validateCIN ───────────────────────────────────────────────────────
describe("validateCIN", () => {
  it("returns valid for a fully valid CIN", () => {
    const result = validateCIN("L74110KA2013PLC096530")
    expect(result.valid).toBe(true)
    expect(result.normalized).toBe("L74110KA2013PLC096530")
    expect(result.errors).toEqual([])
  })

  it("detects empty input", () => {
    const result = validateCIN("")
    expect(result.valid).toBe(false)
    expect(result.errors[0]).toContain("CIN input is empty")
  })

  it("detects too short input", () => {
    const result = validateCIN("L74110KA2013PL")
    expect(result.valid).toBe(false)
    expect(result.errors.length).toBeGreaterThan(0)
  })

  it("detects too long input", () => {
    const result = validateCIN("L74110KA2013PLC096530X")
    expect(result.valid).toBe(false)
    expect(result.errors.length).toBeGreaterThan(0)
  })

  it("detects invalid listing status", () => {
    const result = validateCIN("X74110KA2013PLC096530")
    expect(result.valid).toBe(false)
    expect(result.errors).toContain("Position 1: Listing status must be 'L' (Listed) or 'U' (Unlisted).")
  })

  it("detects invalid state code", () => {
    const result = validateCIN("L74110112013PLC096530")
    expect(result.valid).toBe(false)
    expect(result.errors).toContain("Positions 7–8: Invalid state code '11'.")
  })

  it("validates incorporation year", () => {
    const result = validateCIN("L74110KA2025PLC096530")
    expect(result.valid).toBe(true)

    const result2 = validateCIN("L74110KA0999PLC096530")
    expect(result2.valid).toBe(false)
    expect(result2.errors[0]).toContain("Positions 9–12: Invalid incorporation year")
  })
})

// ── decodeCIN ─────────────────────────────────────────────────────────
describe("decodeCIN", () => {
  it("decodes a valid CIN", () => {
    const result = decodeCIN("L74110KA2013PLC096530")
    expect(result.listingStatus).toBe("L")
    expect(result.listingStatusDescription).toBe("Listed")
    expect(result.industryCode).toBe("74110")
    expect(result.stateCode).toBe("KA")
    expect(result.stateDescription).toBe("Karnataka")
    expect(result.incorporationYear).toBe("2013")
    expect(result.companyCategory).toBe("PLC")
    expect(result.categoryDescription).toBe("Public Limited Company")
    expect(result.registrationNumber).toBe("096530")
  })

  it("preserves valid state code for invalid-looking code", () => {
    const result = decodeCIN("L79999UP2020XYZ999999")
    expect(result.stateCode).toBe("UP")
    expect(result.stateDescription).toBe("Uttar Pradesh")
  })

  it("works with lowercase input after normalization", () => {
    const result = decodeCIN("l74110ka2013plc096530")
    expect(result.listingStatusDescription).toBe("Listed")
    expect(result.stateDescription).toBe("Karnataka")
  })
})

// ── Position validators ────────────────────────────────────────────────
describe("position validators", () => {
  describe("validateListingStatus", () => {
    it("accepts L and U", () => {
      expect(validateListingStatus("L")).toBe(true)
      expect(validateListingStatus("U")).toBe(true)
      expect(validateListingStatus("l")).toBe(false)
      expect(validateListingStatus("x")).toBe(false)
    })

    it("returns false for empty string", () => {
      expect(validateListingStatus("")).toBe(false)
    })
  })

  describe("validateIndustryCode", () => {
    it("accepts valid 5-char alphanumeric codes", () => {
      expect(validateIndustryCode("74110")).toBe(true)
      expect(validateIndustryCode("ABCDE")).toBe(true)
      expect(validateIndustryCode("01234")).toBe(true)
    })

    it("rejects non-5-char codes", () => {
      expect(validateIndustryCode("7411")).toBe(false)
      expect(validateIndustryCode("741100")).toBe(false)
    })

    it("rejects non-alphanumeric codes", () => {
      expect(validateIndustryCode("7411!")).toBe(false)
    })
  })

  describe("validateStateCode", () => {
    it("accepts valid 2-letter state codes", () => {
      expect(validateStateCode("KA")).toBe(true)
      expect(validateStateCode("MH")).toBe(true)
      expect(validateStateCode("DL")).toBe(true)
    })

    it("rejects invalid 2-letter codes", () => {
      expect(validateStateCode("11")).toBe(false)
      expect(validateStateCode("ABK")).toBe(false)
      expect(validateStateCode("")).toBe(false)
    })

    it("is case-sensitive - expects uppercase", () => {
      expect(validateStateCode("ka")).toBe(false)
      expect(validateStateCode("mh")).toBe(false)
    })
  })

  describe("validateCompanyCategory", () => {
    it("accepts valid 3-char company categories", () => {
      expect(validateCompanyCategory("PLC")).toBe(true)
      expect(validateCompanyCategory("PTC")).toBe(true)
      expect(validateCompanyCategory("FTC")).toBe(true)
      expect(validateCompanyCategory("GOI")).toBe(true)
    })

    it("rejects invalid 3-char categories", () => {
      expect(validateCompanyCategory("XYZ")).toBe(false)
      expect(validateCompanyCategory("AB")).toBe(false)
      expect(validateCompanyCategory("ABCD")).toBe(false)
    })

    it("is case-sensitive - expects uppercase", () => {
      expect(validateCompanyCategory("plc")).toBe(false)
      expect(validateCompanyCategory("ptc")).toBe(false)
    })
  })

  describe("validateIncorporationYear", () => {
    it("accepts valid 4-digit years between 1900 and current year", () => {
      const currentYear = new Date().getFullYear()
      expect(validateIncorporationYear("2013")).toBe(true)
      expect(validateIncorporationYear(String(currentYear))).toBe(true)
      expect(validateIncorporationYear("1999")).toBe(true)
    })

    it("rejects years before 1900", () => {
      expect(validateIncorporationYear("1899")).toBe(false)
      expect(validateIncorporationYear("0100")).toBe(false)
    })

    it("rejects future years beyond current year", () => {
      expect(validateIncorporationYear("2100")).toBe(false)
      expect(validateIncorporationYear("9999")).toBe(false)
    })

    it("rejects non-numeric years", () => {
      expect(validateIncorporationYear("ABCD")).toBe(false)
      expect(validateIncorporationYear("12AB")).toBe(false)
    })

    it("accepts 4-digit format with leading zeros", () => {
      expect(validateIncorporationYear("2000")).toBe(true)
    })
  })

  describe("validateRegistrationNumber", () => {
    it("accepts 6-digit registration numbers", () => {
      expect(validateRegistrationNumber("096530")).toBe(true)
      expect(validateRegistrationNumber("000001")).toBe(true)
      expect(validateRegistrationNumber("999999")).toBe(true)
    })

    it("rejects non-6-digit numbers", () => {
      expect(validateRegistrationNumber("9653")).toBe(false)
      expect(validateRegistrationNumber("9653000")).toBe(false)
    })
  })
})

// ── known mappings completeness ────────────────────────────────────────
describe("mappings completeness", () => {
  it("LISTING_STATUSES contains expected entries", () => {
    expect(LISTING_STATUSES).toHaveProperty("L")
    expect(LISTING_STATUSES).toHaveProperty("U")
    expect(LISTING_STATUSES.L).toBe("Listed")
    expect(LISTING_STATUSES.U).toBe("Unlisted")
  })

  it("STATE_CODES contains major Indian states", () => {
    expect(STATE_CODES).toHaveProperty("KA")
    expect(STATE_CODES).toHaveProperty("MH")
    expect(STATE_CODES).toHaveProperty("DL")
  })

  it("COMPANY_CATEGORIES contains expected entries", () => {
    expect(COMPANY_CATEGORIES).toHaveProperty("PLC")
    expect(COMPANY_CATEGORIES).toHaveProperty("PTC")
  })
})
