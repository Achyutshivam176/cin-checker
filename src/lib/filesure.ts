export interface CompanyAddress {
  addressType: string
  addressLine1?: string
  addressLine2?: string
  city?: string
  state?: string
  pinCode?: string
}

export interface CompanyDirector {
  DIN?: string
  firstName?: string
  lastName?: string
  designation?: string
  dateOfAppointment?: string
}

export interface CompanyData {
  cin?: string
  companyName?: string
  pan?: string
  rocCode?: string
  registrationNumber?: string
  companyCategory?: string
  companySubcategory?: string
  classOfCompany?: string
  companyStatus?: string
  activeCompliance?: string
  dateOfIncorporation?: string
  authorisedCapital?: string
  paidupCapital?: string
  MCAMDSCompanyAddress?: CompanyAddress[]
  directorData?: CompanyDirector[]
}

export interface FileSureCompanyResponse {
  data: {
    cin?: string
    company?: string
    masterData?: {
      companyData?: CompanyData
      directorData?: CompanyDirector[]
    }
  }
}

export interface LookupResult {
  found: boolean
  source: string
  status: "success" | "not_found" | "unavailable" | "error"
  company?: CompanyData
  error?: string
  costInfo?: string
}

export interface FileSureClientConfig {
  apiKey?: string
  baseUrl: string
  timeoutMs: number
}

export class FileSureClient {
  private apiKey?: string
  private baseUrl: string
  private timeoutMs: number

  constructor(config: FileSureClientConfig) {
    this.apiKey = config.apiKey
    this.baseUrl = config.baseUrl.replace(/\/$/, "")
    this.timeoutMs = config.timeoutMs
  }

  isConfigured(): boolean {
    return !!this.apiKey && this.apiKey.length > 0
  }

  private headers(): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    }
    if (this.apiKey) {
      headers["x-api-key"] = this.apiKey
    }
    return headers
  }

  async lookupCompany(cin: string): Promise<LookupResult> {
    if (!cin || cin.length !== 21) {
      return {
        found: false,
        source: "FileSure MCA Data API",
        status: "error",
        error: "Invalid CIN format for lookup.",
      }
    }

    if (!this.isConfigured()) {
      return {
        found: false,
        source: "FileSure MCA Data API",
        status: "unavailable",
        error: "FileSure API key is not configured. Set FILESURE_API_KEY to enable live company lookup.",
      }
    }

    const url = `${this.baseUrl}/v1/companies/${encodeURIComponent(cin)}`

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs)

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: this.headers(),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        const status = response.status
        let message: string

        if (status === 401) message = "Invalid or missing FileSure API key."
        else if (status === 403) message = "FileSure API access forbidden (check plan/sandbox restrictions)."
        else if (status === 404) message = "Company not found in FileSure MCA records."
        else if (status === 429) message = "FileSure API rate limit exceeded."
        else if (status >= 500) message = "FileSure API server error."
        else message = `FileSure API returned status ${status}.`

        return {
          found: false,
          source: "FileSure MCA Data API",
          status: status === 404 ? "not_found" : "error",
          error: message,
        }
      }

      const json = (await response.json()) as FileSureCompanyResponse
      const company = this.normalizeCompanyData(json)

      return {
        found: !!company.companyName || !!company.cin,
        source: "FileSure MCA Data API",
        status: "success",
        company,
      }
    } catch (err) {
      clearTimeout(timeoutId)

      if (err instanceof Error && err.name === "AbortError") {
        return {
          found: false,
          source: "FileSure MCA Data API",
          status: "unavailable",
          error: "FileSure API request timed out. Please try again later.",
        }
      }

      return {
        found: false,
        source: "FileSure MCA Data API",
        status: "error",
        error: err instanceof Error ? err.message : "Unknown error contacting FileSure API.",
      }
    }
  }

  private normalizeCompanyData(json: FileSureCompanyResponse): CompanyData {
    const master = json.data.masterData
    const companyData = master?.companyData || {}

    return {
      cin: json.data.cin || companyData.cin,
      companyName: json.data.company || companyData.companyName,
      pan: companyData.pan,
      rocCode: companyData.rocCode,
      registrationNumber: companyData.registrationNumber,
      companyCategory: companyData.companyCategory,
      companySubcategory: companyData.companySubcategory,
      classOfCompany: companyData.classOfCompany,
      companyStatus: companyData.companyStatus,
      activeCompliance: companyData.activeCompliance,
      dateOfIncorporation: companyData.dateOfIncorporation,
      authorisedCapital: companyData.authorisedCapital,
      paidupCapital: companyData.paidupCapital,
      MCAMDSCompanyAddress: companyData.MCAMDSCompanyAddress,
      directorData: master?.directorData || companyData.directorData,
    }
  }
}
