"use client"

import { useState } from "react"
import { Eye, EyeOff, HardDrive, Moon, Network, Sun, Wallet } from "lucide-react"
import type { Category, EnvFilter } from "@/content/demos/nerve-systems"
import { ServiceMap } from "./service-map"
import { CreditsPanel } from "./credits-panel"
import "./nerve-systems.css"

export type NerveTab = "map" | "credits"

const VENDORS = ["Hetzner", "Contabo", "OpenRouter", "OpenAI", "Cartesia", "Fonnte"]

export function NerveSystemsDemo({
  activeTab,
  onTabChange,
}: {
  activeTab: NerveTab
  onTabChange: (tab: NerveTab) => void
}) {
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [env, setEnv] = useState<EnvFilter>("all")
  const [vendor, setVendor] = useState<string>("")
  const [q, setQ] = useState<string>("")
  const [icons, setIcons] = useState<boolean>(true)
  const [show, setShow] = useState<Category[]>([])

  return (
    <div className="ns-root" data-theme={theme}>
      <div className="ns-shell">
        {/* Sidebar */}
        <aside className="ns-sidebar" aria-label="The Nerve Systems navigation">
          <div className="ns-brand">
            <HardDrive size={18} aria-hidden="true" />
            <span>The Nerve Systems</span>
          </div>

          <button
            type="button"
            className="ns-nav-btn"
            aria-current={activeTab === "map" ? "page" : undefined}
            onClick={() => onTabChange("map")}
          >
            <Network size={16} aria-hidden="true" />
            <span>Map</span>
          </button>

          <button
            type="button"
            className="ns-nav-btn"
            aria-current={activeTab === "credits" ? "page" : undefined}
            onClick={() => onTabChange("credits")}
          >
            <Wallet size={16} aria-hidden="true" />
            <span>Credits</span>
          </button>

          <div
            style={{
              marginTop: "auto",
              padding: "10px 8px 2px",
              borderTop: "1px solid var(--ns-line-quiet)",
              fontSize: 11,
              color: "var(--ns-text-muted)",
              lineHeight: 1.5,
            }}
          >
            Go + SQLite · No Prometheus/Grafana stack · Fictionalized domains &amp; IPs
          </div>
        </aside>

        {/* Main Column */}
        <div className="ns-main">
          <header className="ns-topbar">
            <span className="ns-topbar-title">
              {activeTab === "map" ? "Map" : "Credits"}
            </span>

            {activeTab === "map" && (
              <>
                <div className="ns-seg" role="group" aria-label="Environment filter">
                  {(["all", "production", "staging"] as const).map((e) => (
                    <button
                      key={e}
                      type="button"
                      className="ns-seg-btn"
                      aria-pressed={env === e}
                      onClick={() => setEnv(e)}
                    >
                      {e === "all" ? "All" : e === "production" ? "Production" : "Staging"}
                    </button>
                  ))}
                </div>

                <input
                  type="search"
                  className="ns-input"
                  style={{ width: 170 }}
                  placeholder="Find node…"
                  aria-label="Find node"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />

                <select
                  className="ns-select"
                  aria-label="Filter by third party"
                  value={vendor}
                  onChange={(e) => setVendor(e.target.value)}
                >
                  <option value="">All third parties</option>
                  {VENDORS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  className="ns-icon-btn"
                  aria-label={icons ? "Hide icons on the map" : "Show icons on the map"}
                  title={icons ? "Hide icons on the map" : "Show icons on the map"}
                  onClick={() => setIcons((prev) => !prev)}
                >
                  {icons ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </>
            )}

            <button
              type="button"
              className="ns-icon-btn"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </header>

          {activeTab === "map" ? (
            <ServiceMap
              env={env}
              vendor={vendor}
              q={q}
              icons={icons}
              show={show}
              onShow={setShow}
            />
          ) : (
            <CreditsPanel />
          )}
        </div>
      </div>
    </div>
  )
}
