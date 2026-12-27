"use client"

import { useState } from "react"
import {
  ShieldCheck,
  Building2,
  Copy,
  Check,
  AlertCircle,
  Info,
  Search,
  RotateCcw,
  FileText,
  ExternalLink,
  CheckCircle2,
  MapPin,
  Calendar,
  Hash,
  Layers,
  Landmark,
} from "lucide-react"
import { type CINDecodeResult } from "@/lib/cin"

const SAMPLE_CINS = [
  { cin: "L74110KA2013PLC096530", label: "Listed · Karnataka" },
  { cin: "U72900MH2018PTC312456", label: "Unlisted · Maharashtra" },
  { cin: "L17110MH1973PLC019786", label: "Listed · Reliance" },
]

interface CompanyLookup {
  companyName?: string | null
  companyStatus?: string | null
  dateOfIncorporation?: string | null
  rocCode?: string | null
  classOfCompany?: string | null
  companyCategory?: string | null
  authorisedCapital?: string | null
  paidupCapital?: string | null
  registrationNumber?: string | null
  MCAMDSCompanyAddress?: Array<{
    addressType?: string | null
    addressLine1?: string | null
    city?: string | null
    state?: string | null
    pinCode?: string | null
  }> | null
  directorData?: Array<{
    firstName?: string | null
    lastName?: string | null
    designation?: string | null
  }> | null
  error?: string | null
}

interface CheckerState {
  status: "idle" | "loading" | "success" | "error"
  cin: string
  normalized: string
  valid: boolean
  errors: string[]
  decoded: CINDecodeResult | null
  lookup: CompanyLookup | null
  lookupError: string | null
  apiStatus: "idle" | "success" | "unavailable" | "error" | null
}

const INITIAL_STATE: CheckerState = {
  status: "idle",
  cin: "",
  normalized: "",
  valid: false,
  errors: [],
  decoded: null,
  lookup: null,
  lookupError: null,
  apiStatus: null,
}

export default function Page() {
  const [cinInput, setCinInput] = useState("")
  const [state, setState] = useState<CheckerState>(INITIAL_STATE)
  const [copiedKey, setCopiedKey] = useState<"cin" | "details" | null>(null)

  const runCheck = async (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return

    setState((prev) => ({ ...prev, status: "loading", apiStatus: "idle", errors: [] }))

    try {
      const res = await fetch("/api/cin/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cin: trimmed }),
      })

      if (!res.ok) {
        setState((prev) => ({
          ...prev,
          status: "error",
          apiStatus: "error",
          errors: [`Server returned status ${res.status}`],
        }))
        return
      }

      const data = await res.json()

      setState({
        status: data.valid ? "success" : "error",
        cin: data.input,
        normalized: data.normalized,
        valid: data.valid,
        errors: data.errors ?? [],
        decoded: data.decoded ?? null,
        lookup: data.lookup?.company ?? null,
        lookupError: data.lookup?.error ?? null,
        apiStatus:
          data.lookup?.status === "success"
            ? "success"
            : data.lookup?.status === "not_found" || data.lookup?.status === "unavailable"
              ? "unavailable"
              : "error",
      })
    } catch (err) {
      setState((prev) => ({
        ...prev,
        status: "error",
        apiStatus: "error",
        errors: [err instanceof Error ? err.message : "An unexpected error occurred."],
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    runCheck(cinInput)
  }

  const handleSampleClick = (sampleCin: string) => {
    setCinInput(sampleCin)
    runCheck(sampleCin)
  }

  const handleReset = () => {
    setState(INITIAL_STATE)
    setCinInput("")
  }

  const copyWithFeedback = (text: string, key: "cin" | "details") => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const handleCopyCIN = () => {
    if (state.normalized) {
      copyWithFeedback(state.normalized, "cin")
    }
  }

  const handleCopyDetails = () => {
    const lines: string[] = []
    if (state.decoded) {
      lines.push(`CIN: ${state.normalized}`)
      lines.push(`Listing Status: ${state.decoded.listingStatusDescription} (${state.decoded.listingStatus})`)
      lines.push(`Industry Code: ${state.decoded.industryCode}`)
      lines.push(`State: ${state.decoded.stateDescription} (${state.decoded.stateCode})`)
      lines.push(`Incorporation Year: ${state.decoded.incorporationYear}`)
      lines.push(`Company Category: ${state.decoded.categoryDescription} (${state.decoded.companyCategory})`)
      lines.push(`Registration Number: ${state.decoded.registrationNumber}`)
    }
    if (state.lookup) {
      lines.push("")
      lines.push("Company Registration Details (FileSure MCA Data API):")
      lines.push(`Company Name: ${state.lookup.companyName ?? "—"}`)
      lines.push(`Status: ${state.lookup.companyStatus ?? "—"}`)
      lines.push(`Date of Incorporation: ${state.lookup.dateOfIncorporation ?? "—"}`)
      lines.push(`Registrar of Companies: ${state.lookup.rocCode ?? "—"}`)
      lines.push(`Company Class: ${state.lookup.classOfCompany ?? "—"}`)
      lines.push(`Company Category: ${state.lookup.companyCategory ?? "—"}`)
      lines.push(`Authorised Capital: ${state.lookup.authorisedCapital ?? "—"}`)
      lines.push(`Paid-up Capital: ${state.lookup.paidupCapital ?? "—"}`)
      const addr = state.lookup.MCAMDSCompanyAddress?.[0]
      if (addr) {
        lines.push(
          `Registered Address: ${[addr.addressLine1, addr.city, addr.state, addr.pinCode].filter(Boolean).join(", ")}`
        )
      }
    }
    copyWithFeedback(lines.join("\n"), "details")
  }

  const cleanedLength = cinInput.replace(/\s+/g, "").length

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      {/* Hero + Search Section */}
      <section className="relative border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/80 via-white to-white pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-14">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-900 uppercase mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
              MCA Corporate Identity Verification
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Verify an Indian Company CIN
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              Validate a 21-character Corporate Identification Number, decode its statutory structure, and retrieve
              official MCA registration records.
            </p>
          </div>

          {/* Search Form Card */}
          <form onSubmit={handleSubmit} className="mt-8 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm ring-1 ring-slate-900/5">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="cin" className="text-sm font-semibold text-slate-800">
                  Corporate Identification Number (CIN)
                </label>
                <span
                  className={`text-xs font-mono font-medium px-2 py-0.5 rounded-md ${
                    cleanedLength === 21
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {cleanedLength} / 21
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="cin"
                    type="text"
                    value={cinInput}
                    onChange={(e) => setCinInput(e.target.value.toUpperCase())}
                    placeholder="e.g. L74110KA2013PLC096530"
                    maxLength={25}
                    autoComplete="off"
                    spellCheck={false}
                    disabled={state.status === "loading"}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/50 pl-10 pr-4 py-3 text-sm sm:text-base font-mono tracking-wider text-slate-900 placeholder:text-slate-400 placeholder:tracking-normal focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 disabled:opacity-60 transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={state.status === "loading" || !cinInput.trim()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 active:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
                >
                  {state.status === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Verifying…
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      Check CIN
                    </>
                  )}
                </button>
              </div>

              {/* Sample CINs */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500 mr-1">Try sample:</span>
                {SAMPLE_CINS.map((item) => (
                  <button
                    key={item.cin}
                    type="button"
                    onClick={() => handleSampleClick(item.cin)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 px-2.5 py-1 text-xs transition-colors"
                  >
                    <span className="font-mono font-medium text-slate-800">{item.cin}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Validation Error State */}
        {state.status === "error" && state.errors.length > 0 && (
          <section className="rounded-2xl border border-red-200 bg-white shadow-sm overflow-hidden">
            <div className="bg-red-50/80 border-b border-red-200 px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-100 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-red-950">Invalid CIN Format</h2>
                  {state.normalized && (
                    <p className="text-xs font-mono text-red-700 mt-0.5">{state.normalized}</p>
                  )}
                </div>
              </div>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-800 hover:bg-red-50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
            <div className="p-6">
              <ul className="space-y-2 text-sm text-slate-700">
                {state.errors.map((err, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                    <span>{err}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Success Results */}
        {state.status === "success" && state.decoded && (
          <section className="space-y-6">
            {/* Result Summary Header */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                        Valid CIN Structure
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-500">
                        {state.decoded.listingStatusDescription} · {state.decoded.stateDescription}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-mono font-bold tracking-wider text-slate-900 mt-1">
                      {state.normalized}
                    </h2>
                    {state.lookup?.companyName && (
                      <p className="text-sm font-medium text-slate-700 mt-1">{state.lookup.companyName}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleCopyCIN}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    {copiedKey === "cin" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied CIN
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" /> Copy CIN
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleCopyDetails}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    {copiedKey === "details" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied Report
                      </>
                    ) : (
                      <>
                        <FileText className="w-3.5 h-3.5 text-slate-500" /> Copy Report
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-200 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> New Search
                  </button>
                </div>
              </div>

              {/* Visual CIN Segment Breakdown */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-500 mb-3">CIN Segment Breakdown</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  <SegmentBadge code={state.decoded.listingStatus} label="Listing" color="blue" />
                  <SegmentBadge code={state.decoded.industryCode} label="Industry (NIC)" color="indigo" />
                  <SegmentBadge code={state.decoded.stateCode} label="State" color="violet" />
                  <SegmentBadge code={state.decoded.incorporationYear} label="Year" color="emerald" />
                  <SegmentBadge code={state.decoded.companyCategory} label="Category" color="amber" />
                  <SegmentBadge code={state.decoded.registrationNumber} label="Reg. No." color="slate" />
                </div>
              </div>
            </div>

            {/* Two-Column Detailed Cards */}
            <div className="grid gap-6 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <DecodedInfoCard decoded={state.decoded} />
              </div>
              <div className="lg:col-span-3">
                <CompanyDetailsCard
                  lookup={state.lookup}
                  apiStatus={state.apiStatus ?? "unavailable"}
                  lookupError={state.lookupError}
                />
              </div>
            </div>
          </section>
        )}

        {/* CIN Format Reference Section */}
        <section id="cin-format" className="scroll-mt-20">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">Understanding the 21-Character CIN Format</h2>
            <p className="text-sm text-slate-600 mt-1">
              Every company registered in India with the Ministry of Corporate Affairs (MCA) is assigned a unique
              alphanumeric identifier composed of six structured segments.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FormatGuideCard
              icon={<Layers className="w-4 h-4 text-blue-700" />}
              position="Position 1"
              title="Listing Status"
              example="L or U"
              description="Indicates whether the company is Listed (L) on an Indian stock exchange or Unlisted (U)."
            />
            <FormatGuideCard
              icon={<Hash className="w-4 h-4 text-indigo-700" />}
              position="Positions 2–6"
              title="Industry Code"
              example="74110"
              description="5-digit National Industrial Classification (NIC) code identifying the primary economic activity."
            />
            <FormatGuideCard
              icon={<MapPin className="w-4 h-4 text-violet-700" />}
              position="Positions 7–8"
              title="State Code"
              example="KA, MH, DL"
              description="2-letter code denoting the Indian state or union territory where the company is registered."
            />
            <FormatGuideCard
              icon={<Calendar className="w-4 h-4 text-emerald-700" />}
              position="Positions 9–12"
              title="Incorporation Year"
              example="2013"
              description="4-digit calendar year in which the company was officially incorporated."
            />
            <FormatGuideCard
              icon={<Landmark className="w-4 h-4 text-amber-700" />}
              position="Positions 13–15"
              title="Company Ownership"
              example="PLC, PTC, GOI"
              description="3-letter classification such as Public Limited (PLC), Private Limited (PTC), or Government (GOI)."
            />
            <FormatGuideCard
              icon={<Building2 className="w-4 h-4 text-slate-700" />}
              position="Positions 16–21"
              title="ROC Registration Number"
              example="096530"
              description="6-digit unique registration number assigned by the respective Registrar of Companies (ROC)."
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-slate-700" />
            <span className="font-semibold text-slate-700">CIN Checker</span>
            <span>·</span>
            <span>Indian Corporate Identification Number Verification</span>
          </div>
          <div>
            MCA data powered by{" "}
            <a
              href="https://api.filesure.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-700 hover:text-blue-700 underline underline-offset-4"
            >
              FileSure API
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex h-15 py-3 items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-lg bg-slate-900 text-white group-hover:bg-blue-900 transition-colors">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-base block">
                CIN Checker
              </span>
              <span className="text-[11px] text-slate-500 hidden sm:block">MCA Registry Utility</span>
            </div>
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#cin-format" className="hover:text-slate-900 transition-colors">
              CIN Format Guide
            </a>
            <a
              href="https://api.filesure.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 transition-colors"
            >
              FileSure API
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

function SegmentBadge({
  code,
  label,
  color,
}: {
  code: string
  label: string
  color: "blue" | "indigo" | "violet" | "emerald" | "amber" | "slate"
}) {
  const styles: Record<string, string> = {
    blue: "bg-blue-50 border-blue-200 text-blue-900",
    indigo: "bg-indigo-50 border-indigo-200 text-indigo-900",
    violet: "bg-violet-50 border-violet-200 text-violet-900",
    emerald: "bg-emerald-50 border-emerald-200 text-emerald-900",
    amber: "bg-amber-50 border-amber-200 text-amber-900",
    slate: "bg-slate-100 border-slate-200 text-slate-900",
  }

  return (
    <div className={`rounded-xl border px-3 py-2.5 text-center ${styles[color]}`}>
      <div className="font-mono font-bold text-sm tracking-wider">{code}</div>
      <div className="text-[11px] opacity-75 mt-0.5 font-medium">{label}</div>
    </div>
  )
}

function DecodedInfoCard({ decoded }: { decoded: CINDecodeResult }) {
  const rows: Array<{ label: string; value: string; sub?: string }> = [
    { label: "Listing Status", value: decoded.listingStatusDescription, sub: decoded.listingStatus },
    { label: "Industry Code (NIC)", value: decoded.industryCode },
    { label: "State of Registration", value: decoded.stateDescription, sub: decoded.stateCode },
    { label: "Incorporation Year", value: decoded.incorporationYear },
    { label: "Company Category", value: decoded.categoryDescription, sub: decoded.companyCategory },
    { label: "Registration Number", value: decoded.registrationNumber },
  ]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm h-full flex flex-col">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
        <FileText className="w-4 h-4 text-blue-700" />
        <h3 className="text-sm font-semibold text-slate-900">Decoded Structure</h3>
      </div>
      <dl className="p-5 divide-y divide-slate-100 flex-1">
        {rows.map((row) => (
          <div key={row.label} className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
            <dt className="text-xs font-medium text-slate-500">{row.label}</dt>
            <dd className="text-sm font-medium text-slate-900 text-right">
              {row.value}
              {row.sub && (
                <span className="ml-1.5 font-mono text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                  {row.sub}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function CompanyDetailsCard({
  lookup,
  apiStatus,
  lookupError,
}: {
  lookup: CompanyLookup | null
  apiStatus: string
  lookupError: string | null
}) {
  const addr = lookup?.MCAMDSCompanyAddress?.[0]
  const formattedAddress = addr
    ? [addr.addressLine1, addr.city, addr.state, addr.pinCode].filter(Boolean).join(", ")
    : "—"

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm h-full flex flex-col">
      <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-blue-700" />
          <h3 className="text-sm font-semibold text-slate-900">MCA Registration Details</h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium border ${
            apiStatus === "success"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : apiStatus === "unavailable"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-slate-100 text-slate-600 border-slate-200"
          }`}
        >
          {apiStatus === "success" ? (
            <>
              <ShieldCheck className="w-3.5 h-3.5" /> Verified via FileSure
            </>
          ) : apiStatus === "unavailable" ? (
            <>
              <Info className="w-3.5 h-3.5" /> Live Lookup Unavailable
            </>
          ) : (
            <>Lookup Error</>
          )}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        {apiStatus !== "success" && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Live MCA registry lookup is not active.</p>
              <p className="mt-0.5 text-amber-800/90">
                {lookupError ?? "Configure FILESURE_API_KEY in your environment to fetch live company records."}
              </p>
            </div>
          </div>
        )}

        <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
          <DetailItem label="Company Name" value={lookup?.companyName ?? "—"} fullWidth />
          <DetailItem label="Company Status" value={lookup?.companyStatus ?? "—"} />
          <DetailItem label="Date of Incorporation" value={lookup?.dateOfIncorporation ?? "—"} />
          <DetailItem label="Registrar of Companies (ROC)" value={lookup?.rocCode ?? "—"} />
          <DetailItem label="Class of Company" value={lookup?.classOfCompany ?? "—"} />
          <DetailItem label="Authorised Capital" value={lookup?.authorisedCapital ?? "—"} />
          <DetailItem label="Paid-up Capital" value={lookup?.paidupCapital ?? "—"} />
          <DetailItem label="Registered Office Address" value={formattedAddress} fullWidth />
        </dl>
      </div>
    </div>
  )
}

function DetailItem({
  label,
  value,
  fullWidth = false,
}: {
  label: string
  value: string
  fullWidth?: boolean
}) {
  return (
    <div className={fullWidth ? "sm:col-span-2" : ""}>
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="text-sm font-medium text-slate-900 mt-0.5">{value}</dd>
    </div>
  )
}

function FormatGuideCard({
  icon,
  position,
  title,
  example,
  description,
}: {
  icon: React.ReactNode
  position: string
  title: string
  example: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-slate-100">{icon}</div>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{position}</span>
        </div>
        <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
          {example}
        </span>
      </div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{description}</p>
    </div>
  )
}
