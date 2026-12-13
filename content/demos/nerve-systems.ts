export type NodeType =
  | "root"
  | "server"
  | "app"
  | "database"
  | "domain"
  | "agent"
  | "vendor"
  | "outlet"

export type Status = "ok" | "warn" | "crit" | "nodata"

export type EnvFilter = "all" | "production" | "staging"

export type Category =
  | "hub"
  | "server"
  | "app"
  | "database"
  | "domain"
  | "agent"
  | "vendor"
  | "outlet"

export type Fact = { label: string; value: string }

export type NodeCardData = {
  sentence: string
  meter: number | null
  caption: string
  facts: Fact[]
}

export type MapNode = {
  id: string
  type: NodeType
  name: string
  env: "production" | "staging" | null
  status: Status
  parent: string | null
  x: number
  y: number
  thirdParties?: string[]
  card: NodeCardData
}

export type MapEdge = { from: string; to: string }

export type VendorTotalSource = "api" | "budget" | "typed" | "none"

export type Vendor = {
  id: string
  name: string
  caption: string
  unit: "usd" | "credits" | "messages"
  used: number | null
  total: number | null
  totalSource: VendorTotalSource
  consoleUrl?: string
  error?: string
  /** Optional simulated recovery payload when Retry or Refresh is clicked. */
  recoveredUsed?: number
  recoveredTotal?: number
}

export const CATEGORY_META: Array<{ key: Category; label: string; types: NodeType[] }> = [
  { key: "hub", label: "Hub", types: ["root"] },
  { key: "server", label: "Servers", types: ["server"] },
  { key: "app", label: "Apps", types: ["app"] },
  { key: "database", label: "Databases", types: ["database"] },
  { key: "domain", label: "Domains", types: ["domain"] },
  { key: "agent", label: "Agents", types: ["agent"] },
  { key: "vendor", label: "Vendors", types: ["vendor"] },
  { key: "outlet", label: "Outlets", types: ["outlet"] },
]

export const TYPE_WORD: Record<NodeType, string> = {
  root: "Hub",
  server: "Server",
  app: "App",
  database: "Database",
  domain: "Domain",
  agent: "AI Agent",
  vendor: "Vendor",
  outlet: "Outlet",
}

export const STATUS_LABEL: Record<Status, string> = {
  ok: "Healthy",
  warn: "Warning",
  crit: "Critical",
  nodata: "No data",
}

export const INITIAL_NODES: MapNode[] = [
  // Root Hub
  {
    id: "hub",
    type: "root",
    name: "The Nerve Systems",
    env: null,
    status: "ok",
    parent: null,
    x: 470,
    y: 265,
    card: {
      sentence: "Single Go binary with SQLite",
      meter: null,
      caption: "24 nodes monitored across 4 servers",
      facts: [
        { label: "Runtime", value: "Go + SQLite" },
        { label: "Alerting", value: "Fonnte WhatsApp" },
      ],
    },
  },

  // 4 Fictional Servers (RFC 5737 IPs)
  {
    id: "srv-app-01",
    type: "server",
    name: "app-node-01",
    env: "production",
    status: "ok",
    parent: "hub",
    x: 280,
    y: 160,
    thirdParties: ["Hetzner"],
    card: {
      sentence: "Sentinel metrics healthy",
      meter: 0.58,
      caption: "CPU 34% · Disk 42% · 198.51.100.10",
      facts: [
        { label: "Address", value: "198.51.100.10" },
        { label: "Load", value: "CPU 34% · RAM 58%" },
      ],
    },
  },
  {
    id: "srv-ai-02",
    type: "server",
    name: "ai-worker-02",
    env: "production",
    status: "ok",
    parent: "hub",
    x: 280,
    y: 375,
    thirdParties: ["Hetzner"],
    card: {
      sentence: "Sentinel metrics healthy",
      meter: 0.72,
      caption: "CPU 61% · Disk 51% · 198.51.100.24",
      facts: [
        { label: "Address", value: "198.51.100.24" },
        { label: "Load", value: "CPU 61% · RAM 72%" },
      ],
    },
  },
  {
    id: "srv-edge-03",
    type: "server",
    name: "edge-cms-03",
    env: "production",
    status: "warn",
    parent: "hub",
    x: 660,
    y: 160,
    thirdParties: ["Contabo"],
    card: {
      sentence: "Disk usage above 80% threshold",
      meter: 0.84,
      caption: "CPU 28% · RAM 52% · 203.0.113.15",
      facts: [
        { label: "Address", value: "203.0.113.15" },
        { label: "Disk", value: "84% used (warn ≥80%)" },
      ],
    },
  },
  {
    id: "srv-stg-01",
    type: "server",
    name: "staging-01",
    env: "staging",
    status: "crit",
    parent: "hub",
    x: 660,
    y: 375,
    thirdParties: ["Contabo"],
    card: {
      sentence: "Server unreachable for 5 consecutive checks",
      meter: 1,
      caption: "SSH timeout · 203.0.113.42",
      facts: [
        { label: "Address", value: "203.0.113.42" },
        { label: "Status", value: "Unreachable (5 checks)" },
      ],
    },
  },

  // Apps on app-node-01
  {
    id: "app-cf",
    type: "app",
    name: "ChannelFlow",
    env: "production",
    status: "ok",
    parent: "srv-app-01",
    x: 150,
    y: 110,
    thirdParties: ["OpenRouter", "OpenAI"],
    card: {
      sentence: "Running and healthy",
      meter: 0.31,
      caption: "Omnichannel inbox & booking API",
      facts: [
        { label: "Environment", value: "Production" },
        { label: "Container", value: "running:healthy" },
      ],
    },
  },
  {
    id: "dom-cf",
    type: "domain",
    name: "app.channelflow.example",
    env: "production",
    status: "ok",
    parent: "app-cf",
    x: 55,
    y: 65,
    card: {
      sentence: "TLS valid, HTTP 200 in 142 ms",
      meter: null,
      caption: "Checked every 60 s",
      facts: [
        { label: "Response", value: "HTTP 200 · 142 ms" },
        { label: "TLS Cert", value: "Valid (68 days left)" },
      ],
    },
  },
  {
    id: "db-cf",
    type: "database",
    name: "cf-postgres",
    env: "production",
    status: "ok",
    parent: "app-cf",
    x: 60,
    y: 155,
    card: {
      sentence: "PostgreSQL accepting connections",
      meter: 0.24,
      caption: "Primary booking & inbox database",
      facts: [
        { label: "Engine", value: "PostgreSQL 16" },
        { label: "Memory", value: "24% of 4 GB" },
      ],
    },
  },
  {
    id: "app-peopleos",
    type: "app",
    name: "PeopleOS",
    env: "production",
    status: "ok",
    parent: "srv-app-01",
    x: 215,
    y: 62,
    thirdParties: ["OpenAI"],
    card: {
      sentence: "Running and healthy",
      meter: 0.22,
      caption: "HR operations & scheduling platform",
      facts: [
        { label: "Environment", value: "Production" },
        { label: "Container", value: "running:healthy" },
      ],
    },
  },
  {
    id: "dom-peopleos",
    type: "domain",
    name: "people.unicorn-ops.example",
    env: "production",
    status: "ok",
    parent: "app-peopleos",
    x: 315,
    y: 42,
    card: {
      sentence: "TLS valid, HTTP 200 in 118 ms",
      meter: null,
      caption: "Checked every 60 s",
      facts: [
        { label: "Response", value: "HTTP 200 · 118 ms" },
        { label: "TLS Cert", value: "Valid (54 days left)" },
      ],
    },
  },

  // Apps & Agents on ai-worker-02
  {
    id: "agent-reply",
    type: "agent",
    name: "AI Reply Worker",
    env: "production",
    status: "ok",
    parent: "srv-ai-02",
    x: 150,
    y: 350,
    thirdParties: ["OpenRouter", "OpenAI"],
    card: {
      sentence: "Last scheduled run succeeded",
      meter: 0.45,
      caption: "Detected via OPENROUTER_API_KEY env name",
      facts: [
        { label: "Schedule", value: "Every 5 min (WITA)" },
        { label: "Last run", value: "Succeeded 2m ago" },
      ],
    },
  },
  {
    id: "app-pos",
    type: "app",
    name: "POS Cloud",
    env: "production",
    status: "ok",
    parent: "srv-ai-02",
    x: 215,
    y: 470,
    card: {
      sentence: "Outlet sync endpoint healthy",
      meter: null,
      caption: "Polled every 60 s during opening hours",
      facts: [
        { label: "Environment", value: "Production" },
        { label: "Outlets", value: "2 ok · 1 warning" },
      ],
    },
  },
  {
    id: "out-ubud",
    type: "outlet",
    name: "Ubud Central",
    env: "production",
    status: "ok",
    parent: "app-pos",
    x: 90,
    y: 445,
    card: {
      sentence: "Tablet and kitchen printer online",
      meter: null,
      caption: "08:00–22:00 WITA",
      facts: [
        { label: "Devices", value: "2 tablets · 2 printers" },
        { label: "Sync", value: "12 s ago" },
      ],
    },
  },
  {
    id: "out-canggu",
    type: "outlet",
    name: "Canggu Beach",
    env: "production",
    status: "ok",
    parent: "app-pos",
    x: 145,
    y: 525,
    card: {
      sentence: "Tablet and kitchen printer online",
      meter: null,
      caption: "08:00–22:00 WITA",
      facts: [
        { label: "Devices", value: "1 tablet · 1 printer" },
        { label: "Sync", value: "18 s ago" },
      ],
    },
  },
  {
    id: "out-seminyak",
    type: "outlet",
    name: "Seminyak Hub",
    env: "production",
    status: "warn",
    parent: "app-pos",
    x: 280,
    y: 530,
    card: {
      sentence: "Kitchen printer offline during opening hours",
      meter: null,
      caption: "WhatsApp alert sent via Fonnte",
      facts: [
        { label: "Issue", value: "Printer offline (7m)" },
        { label: "Tablet", value: "Online" },
      ],
    },
  },

  // Apps on edge-cms-03
  {
    id: "app-cms",
    type: "app",
    name: "Unicorn CMS",
    env: "production",
    status: "ok",
    parent: "srv-edge-03",
    x: 785,
    y: 105,
    card: {
      sentence: "Running and healthy",
      meter: 0.28,
      caption: "Multi-brand page builder",
      facts: [
        { label: "Environment", value: "Production" },
        { label: "Container", value: "running:healthy" },
      ],
    },
  },
  {
    id: "dom-cms",
    type: "domain",
    name: "cms.unicorn-ops.example",
    env: "production",
    status: "ok",
    parent: "app-cms",
    x: 880,
    y: 65,
    card: {
      sentence: "TLS valid, HTTP 200 in 96 ms",
      meter: null,
      caption: "Checked every 60 s",
      facts: [
        { label: "Response", value: "HTTP 200 · 96 ms" },
        { label: "TLS Cert", value: "Valid (79 days left)" },
      ],
    },
  },
  {
    id: "app-inven",
    type: "app",
    name: "InvenFlow",
    env: "production",
    status: "warn",
    parent: "srv-edge-03",
    x: 790,
    y: 215,
    card: {
      sentence: "Container health check degraded",
      meter: 0.78,
      caption: "Stock & procurement service",
      facts: [
        { label: "Environment", value: "Production" },
        { label: "Container", value: "running:unhealthy" },
      ],
    },
  },
  {
    id: "dom-inven",
    type: "domain",
    name: "inven.unicorn-ops.example",
    env: "production",
    status: "warn",
    parent: "app-inven",
    x: 885,
    y: 235,
    card: {
      sentence: "Slow response (4.8 s) on /health",
      meter: null,
      caption: "Checked every 60 s",
      facts: [
        { label: "Response", value: "HTTP 200 · 4,820 ms" },
        { label: "TLS Cert", value: "Valid (41 days left)" },
      ],
    },
  },

  // Staging nodes on staging-01
  {
    id: "agent-voice",
    type: "agent",
    name: "Voice Agent",
    env: "staging",
    status: "crit",
    parent: "srv-stg-01",
    x: 790,
    y: 350,
    thirdParties: ["Cartesia", "OpenAI"],
    card: {
      sentence: "Container exited unexpectedly",
      meter: 1,
      caption: "LiveKit voice booking pilot",
      facts: [
        { label: "Environment", value: "Staging" },
        { label: "Container", value: "exited:unhealthy" },
      ],
    },
  },
  {
    id: "app-cf-stg",
    type: "app",
    name: "ChannelFlow staging",
    env: "staging",
    status: "ok",
    parent: "srv-stg-01",
    x: 785,
    y: 455,
    card: {
      sentence: "Running and healthy",
      meter: 0.19,
      caption: "Pre-release test environment",
      facts: [
        { label: "Environment", value: "Staging" },
        { label: "Domain", value: "stg.channelflow.example" },
      ],
    },
  },

  // External Vendors linked to hub
  {
    id: "ven-openrouter",
    type: "vendor",
    name: "OpenRouter",
    env: null,
    status: "ok",
    parent: "hub",
    x: 410,
    y: 120,
    thirdParties: ["OpenRouter"],
    card: {
      sentence: "LLM gateway balance healthy",
      meter: 0.38,
      caption: "$37.60 used of $100.00 credit",
      facts: [
        { label: "Used", value: "$37.60" },
        { label: "Left", value: "$62.40" },
      ],
    },
  },
  {
    id: "ven-cartesia",
    type: "vendor",
    name: "Cartesia",
    env: null,
    status: "warn",
    parent: "hub",
    x: 530,
    y: 120,
    thirdParties: ["Cartesia"],
    card: {
      sentence: "Voice TTS credits below 20%",
      meter: 0.82,
      caption: "82,000 used of 100,000 credits",
      facts: [
        { label: "Used", value: "82,000 cr" },
        { label: "Left", value: "18,000 cr" },
      ],
    },
  },
  {
    id: "ven-fonnte",
    type: "vendor",
    name: "Fonnte",
    env: null,
    status: "ok",
    parent: "hub",
    x: 470,
    y: 420,
    thirdParties: ["Fonnte"],
    card: {
      sentence: "WhatsApp alert gateway connected",
      meter: 0.29,
      caption: "Last alert delivered 7m ago",
      facts: [
        { label: "Device", value: "Connected" },
        { label: "Quota", value: "1,420 msgs left" },
      ],
    },
  },
]

export const INITIAL_EDGES: MapEdge[] = [
  { from: "hub", to: "srv-app-01" },
  { from: "hub", to: "srv-ai-02" },
  { from: "hub", to: "srv-edge-03" },
  { from: "hub", to: "srv-stg-01" },
  { from: "hub", to: "ven-openrouter" },
  { from: "hub", to: "ven-cartesia" },
  { from: "hub", to: "ven-fonnte" },

  { from: "srv-app-01", to: "app-cf" },
  { from: "srv-app-01", to: "app-peopleos" },
  { from: "app-cf", to: "dom-cf" },
  { from: "app-cf", to: "db-cf" },
  { from: "app-peopleos", to: "dom-peopleos" },

  { from: "srv-ai-02", to: "agent-reply" },
  { from: "srv-ai-02", to: "app-pos" },
  { from: "app-pos", to: "out-ubud" },
  { from: "app-pos", to: "out-canggu" },
  { from: "app-pos", to: "out-seminyak" },

  { from: "srv-edge-03", to: "app-cms" },
  { from: "srv-edge-03", to: "app-inven" },
  { from: "app-cms", to: "dom-cms" },
  { from: "app-inven", to: "dom-inven" },

  { from: "srv-stg-01", to: "agent-voice" },
  { from: "srv-stg-01", to: "app-cf-stg" },

  // Cross-links to vendors
  { from: "agent-reply", to: "ven-openrouter" },
  { from: "agent-voice", to: "ven-cartesia" },
]

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: "cartesia",
    name: "Cartesia",
    caption: "Voice TTS for Voice Agent · low balance warning",
    unit: "credits",
    used: 82000,
    total: 100000,
    totalSource: "api",
    consoleUrl: "https://play.cartesia.ai",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    caption: "LLM routing for AI Reply Worker & security bot",
    unit: "usd",
    used: 37.6,
    total: 100,
    totalSource: "api",
    consoleUrl: "https://openrouter.ai/credits",
  },
  {
    id: "openai",
    name: "OpenAI",
    caption: "Whisper voice transcription · monthly budget set manually",
    unit: "usd",
    used: 24.8,
    total: 60,
    totalSource: "budget",
  },
  {
    id: "fonnte",
    name: "Fonnte",
    caption: "WhatsApp alert delivery · connected device quota",
    unit: "messages",
    used: 580,
    total: 2000,
    totalSource: "api",
    consoleUrl: "https://md.fonnte.com",
  },
  {
    id: "alibaba",
    name: "Alibaba Cloud",
    caption: "Request timed out after 10 s — click Retry or Refresh balances",
    unit: "usd",
    used: null,
    total: null,
    totalSource: "none",
    consoleUrl: "https://billing-intl.console.aliyun.com",
    error: "Couldn't fetch",
    recoveredUsed: 18.4,
    recoveredTotal: 75,
  },
]
