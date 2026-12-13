"use client"

import { useState, type FormEvent } from "react"
import { AlertOctagon, ExternalLink, RefreshCw } from "lucide-react"
import { INITIAL_VENDORS, type Vendor } from "@/content/demos/nerve-systems"

function formatAmount(value: number | null, unit: Vendor["unit"]): string {
  if (value === null) return "—"
  if (unit === "usd") return `$${value.toFixed(2)}`
  if (unit === "messages") return `${Math.round(value).toLocaleString("en-US")} msgs`
  return `${Math.round(value).toLocaleString("en-US")} cr`
}

function nowHHMMSS(): string {
  const d = new Date()
  return [d.getHours(), d.getMinutes(), d.getSeconds()]
    .map((n) => String(n).padStart(2, "0"))
    .join(":")
}

export function CreditsPanel() {
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS)
  const [readAt, setReadAt] = useState<string>("09:42:15")
  const [refreshing, setRefreshing] = useState(false)
  const [editing, setEditing] = useState<Vendor | null>(null)
  const [amountInput, setAmountInput] = useState("")
  const [amountError, setAmountError] = useState<string | null>(null)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      setVendors((prev) =>
        prev.map((v) =>
          v.error && v.recoveredUsed !== undefined && v.recoveredTotal !== undefined
            ? {
                ...v,
                error: undefined,
                used: v.recoveredUsed,
                total: v.recoveredTotal,
                totalSource: "api",
                caption: "Cloud billing balance synced",
              }
            : v
        )
      )
      setReadAt(nowHHMMSS())
      setRefreshing(false)
    }, 350)
  }

  const openBudgetDialog = (v: Vendor) => {
    setEditing(v)
    setAmountInput(v.total !== null ? String(v.total) : "")
    setAmountError(null)
  }

  const saveBudget = (e: FormEvent) => {
    e.preventDefault()
    if (!editing) return
    const parsed = Number(amountInput.replace(/,/g, "").trim())
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setAmountError("Enter a positive number.")
      return
    }
    setVendors((prev) =>
      prev.map((v) =>
        v.id === editing.id
          ? {
              ...v,
              total: parsed,
              totalSource: "budget",
              caption: `Monthly budget updated to ${formatAmount(parsed, v.unit)}`,
            }
          : v
      )
    )
    setEditing(null)
  }

  return (
    <section className="ns-credits-card" aria-labelledby="ns-credits-title">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 16,
        }}
      >
        <div>
          <h2 id="ns-credits-title" style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>
            Credits
          </h2>
          <p style={{ fontSize: 13, color: "var(--ns-text-muted)", margin: "2px 0 0" }}>
            Read at <span className="ns-mono">{readAt}</span>, when you opened this page
          </p>
        </div>

        <button
          type="button"
          className="ns-btn ns-btn-primary"
          onClick={handleRefresh}
          disabled={refreshing}
        >
          <RefreshCw
            size={14}
            aria-hidden="true"
            style={refreshing ? { animation: "spin 0.8s linear infinite" } : undefined}
          />
          <span>{refreshing ? "Reading balances…" : "Refresh balances"}</span>
        </button>
      </div>

      {/* Table Header */}
      <div className="ns-credits-head" role="row">
        <span>Vendor</span>
        <span>Usage</span>
        <span style={{ textAlign: "right" }}>Used</span>
        <span style={{ textAlign: "right" }}>Left</span>
        <span className="sr-only">Action</span>
      </div>

      {/* Rows */}
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {vendors.map((v) => {
          const left =
            v.used !== null && v.total !== null ? Math.max(0, v.total - v.used) : null
          const ratio =
            v.used !== null && v.total !== null && v.total > 0 ? v.used / v.total : null
          const isWarn = ratio !== null && ratio >= 0.8

          return (
            <li key={v.id} className="ns-credit-row" data-testid="credit-row">
              <div className="ns-credit-span-full" style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{v.name}</div>
                <div
                  style={{
                    fontSize: 12,
                    color: v.error ? "var(--ns-crit-text)" : "var(--ns-text-muted)",
                    marginTop: 2,
                  }}
                >
                  {v.caption}
                </div>
              </div>

              <div className="ns-credit-span-full">
                {v.error ? (
                  <span className="ns-pill ns-pill-crit" style={{ gap: 5 }}>
                    <AlertOctagon size={12} aria-hidden="true" />
                    <span>Couldn&apos;t fetch</span>
                  </span>
                ) : (
                  <div
                    className="ns-meter-track"
                    aria-label={
                      ratio !== null ? `${Math.round(ratio * 100)}% used` : "No usage data"
                    }
                  >
                    <div
                      className="ns-meter-fill"
                      style={{
                        width: `${ratio !== null ? Math.min(100, Math.round(ratio * 100)) : 0}%`,
                        background: isWarn ? "var(--ns-crit)" : "var(--ns-text-muted)",
                      }}
                    />
                  </div>
                )}
              </div>

              <div style={{ textAlign: "right" }}>
                <span className="ns-mono" style={{ fontSize: 13 }}>
                  {formatAmount(v.used, v.unit)}
                </span>
              </div>

              <div style={{ textAlign: "right" }}>
                <span className="ns-mono" style={{ fontSize: 13, fontWeight: 600 }}>
                  {formatAmount(left, v.unit)}
                </span>
              </div>

              <div className="ns-credit-span-full" style={{ display: "flex", justifyContent: "flex-end" }}>
                {v.error ? (
                  <button
                    type="button"
                    className="ns-btn"
                    style={{ width: "100%" }}
                    onClick={handleRefresh}
                    disabled={refreshing}
                  >
                    {refreshing ? "Retrying…" : "Retry"}
                  </button>
                ) : v.totalSource === "budget" ? (
                  <button
                    type="button"
                    className="ns-btn"
                    style={{ width: "100%" }}
                    onClick={() => openBudgetDialog(v)}
                  >
                    Enter budget
                  </button>
                ) : v.consoleUrl ? (
                  <a
                    href={v.consoleUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ns-btn"
                    style={{ width: "100%", textDecoration: "none" }}
                  >
                    <span>Open console</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <button type="button" className="ns-btn" style={{ width: "100%" }} disabled>
                    <span>Open console</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      {/* Budget Dialog */}
      {editing && (
        <div
          className="ns-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ns-budget-title"
          onClick={() => setEditing(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setEditing(null)
          }}
        >
          <div className="ns-modal" onClick={(e) => e.stopPropagation()}>
            <h3 id="ns-budget-title" style={{ fontSize: 16, fontWeight: 700, margin: "0 0 8px" }}>
              Set monthly budget for {editing.name}
            </h3>
            <p style={{ fontSize: 13, color: "var(--ns-text-muted)", margin: "0 0 14px" }}>
              Used to compute remaining balance and low-credit warnings.
            </p>

            <form onSubmit={saveBudget} noValidate>
              <label
                htmlFor="ns-budget-input"
                style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}
              >
                Budget ({editing.unit === "usd" ? "USD" : editing.unit})
              </label>
              <input
                id="ns-budget-input"
                type="text"
                inputMode="decimal"
                className="ns-input"
                style={{ width: "100%" }}
                value={amountInput}
                onChange={(e) => {
                  setAmountInput(e.target.value)
                  setAmountError(null)
                }}
                autoFocus
              />
              {amountError && (
                <div style={{ fontSize: 12, color: "var(--ns-crit-text)", marginTop: 6 }}>
                  {amountError}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 8,
                  marginTop: 16,
                }}
              >
                <button type="button" className="ns-btn" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="submit" className="ns-btn ns-btn-primary">
                  Save amount
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
