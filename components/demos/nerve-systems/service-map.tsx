"use client"

import { useMemo, useRef, useState } from "react"
import {
  Activity,
  AlertTriangle,
  Bot,
  Box,
  CheckCircle2,
  ChevronDown,
  Database,
  Globe,
  HardDrive,
  Maximize2,
  Server,
  Store,
  Wallet,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import {
  CATEGORY_META,
  INITIAL_EDGES,
  INITIAL_NODES,
  STATUS_LABEL,
  TYPE_WORD,
  type Category,
  type EnvFilter,
  type MapNode,
  type NodeType,
  type Status,
} from "@/content/demos/nerve-systems"

const STATUS_VAR: Record<Status, string> = {
  ok: "var(--ns-ok)",
  warn: "var(--ns-warn)",
  crit: "var(--ns-crit)",
  nodata: "var(--ns-nodata)",
}

const NODE_RADIUS: Record<NodeType, number> = {
  root: 22,
  server: 19,
  app: 16,
  database: 14,
  domain: 13,
  agent: 16,
  vendor: 15,
  outlet: 14,
}

function NodeGlyph({ type, size = 14 }: { type: NodeType; size?: number }) {
  switch (type) {
    case "root":
      return <Activity size={size} aria-hidden="true" />
    case "server":
      return <Server size={size} aria-hidden="true" />
    case "app":
      return <Box size={size} aria-hidden="true" />
    case "database":
      return <Database size={size} aria-hidden="true" />
    case "domain":
      return <Globe size={size} aria-hidden="true" />
    case "agent":
      return <Bot size={size} aria-hidden="true" />
    case "vendor":
      return <Wallet size={size} aria-hidden="true" />
    case "outlet":
      return <Store size={size} aria-hidden="true" />
    default:
      return <HardDrive size={size} aria-hidden="true" />
  }
}

function statusPillClass(status: Status): string {
  if (status === "crit") return "ns-pill ns-pill-crit"
  if (status === "warn") return "ns-pill ns-pill-warn"
  return "ns-pill ns-pill-ok"
}

function getConnectedPath(nodeId: string, nodes: MapNode[]): Set<string> {
  const connected = new Set<string>([nodeId])
  const byId = new Map(nodes.map((n) => [n.id, n]))

  // Walk up to root
  let curr = byId.get(nodeId)
  while (curr?.parent) {
    connected.add(curr.parent)
    curr = byId.get(curr.parent)
  }

  // Walk down children
  const queue = [nodeId]
  while (queue.length > 0) {
    const id = queue.shift()!
    for (const n of nodes) {
      if (n.parent === id && !connected.has(n.id)) {
        connected.add(n.id)
        queue.push(n.id)
      }
    }
  }

  // Include direct edge neighbours (e.g. vendor cross-links)
  for (const e of INITIAL_EDGES) {
    if (e.from === nodeId) connected.add(e.to)
    if (e.to === nodeId) connected.add(e.from)
  }

  return connected
}

type Props = {
  env: EnvFilter
  vendor: string
  q: string
  icons: boolean
  show: Category[]
  onShow: (next: Category[]) => void
}

export function ServiceMap({ env, vendor, q, icons, show, onShow }: Props) {
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(INITIAL_NODES.map((n) => [n.id, { x: n.x, y: n.y }]))
  )
  const [selectedId, setSelectedId] = useState<string | null>("srv-edge-03")
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [problemsOpen, setProblemsOpen] = useState(true)
  const [outageSimulated, setOutageSimulated] = useState(false)

  const liveNodes = useMemo(() => {
    if (!outageSimulated) return INITIAL_NODES
    return INITIAL_NODES.map((n) => {
      if (n.id === "app-cf") {
        return {
          ...n,
          status: "crit" as Status,
          card: {
            ...n.card,
            sentence: "Container health check failed (HTTP 502)",
            meter: 1,
            facts: [
              { label: "Environment", value: "Production" },
              { label: "Alert", value: "WhatsApp sent via Fonnte" },
            ],
          },
        }
      }
      if (n.id === "dom-cf") {
        return {
          ...n,
          status: "crit" as Status,
          card: {
            ...n.card,
            sentence: "2 consecutive failed HTTP checks",
            facts: [
              { label: "Response", value: "HTTP 502 · timeout" },
              { label: "TLS Cert", value: "Valid (68 days left)" },
            ],
          },
        }
      }
      return n
    })
  }, [outageSimulated])

  // Pan & zoom state
  const [pan, setPan] = useState({ x: -10, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [draggingNode, setDraggingNode] = useState<string | null>(null)
  const [panning, setPanning] = useState(false)
  const dragOrigin = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)

  const toggleCategory = (key: Category) => {
    onShow(show.includes(key) ? show.filter((k) => k !== key) : [...show, key])
  }

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      hub: 0,
      server: 0,
      app: 0,
      database: 0,
      domain: 0,
      agent: 0,
      vendor: 0,
      outlet: 0,
    }
    for (const n of liveNodes) {
      if (env !== "all" && n.env && n.env !== env) continue
      const cat = CATEGORY_META.find((c) => c.types.includes(n.type))
      if (cat) counts[cat.key] += 1
    }
    return counts
  }, [env, liveNodes])

  const matchingIds = useMemo(() => {
    const query = q.trim().toLowerCase()
    const allowedTypes = new Set<NodeType>()
    if (show.length > 0) {
      for (const c of CATEGORY_META) {
        if (show.includes(c.key)) {
          for (const t of c.types) allowedTypes.add(t)
        }
      }
    }

    const set = new Set<string>()
    for (const n of liveNodes) {
      if (env !== "all" && n.env && n.env !== env) continue
      if (show.length > 0 && !allowedTypes.has(n.type)) continue
      if (vendor && !(n.thirdParties?.includes(vendor) || n.name === vendor)) continue
      if (query) {
        const hay = `${n.name} ${TYPE_WORD[n.type]} ${n.card.sentence} ${n.card.caption}`.toLowerCase()
        if (!hay.includes(query)) continue
      }
      set.add(n.id)
    }
    return set
  }, [env, show, vendor, q, liveNodes])

  const lockedPath = useMemo(
    () => (selectedId ? getConnectedPath(selectedId, liveNodes) : null),
    [selectedId, liveNodes]
  )

  const problemNodes = useMemo(() => {
    const rank = (s: Status) => (s === "crit" ? 0 : s === "warn" ? 1 : 2)
    return liveNodes.filter(
      (n) => (n.status === "crit" || n.status === "warn") && matchingIds.has(n.id)
    ).sort((a, b) => {
      const diff = rank(a.status) - rank(b.status)
      if (diff !== 0) return diff
      // Production sorts first at equal severity
      if (a.env === "production" && b.env !== "production") return -1
      if (b.env === "production" && a.env !== "production") return 1
      return a.name.localeCompare(b.name)
    })
  }, [matchingIds, liveNodes])

  const selectedNode = useMemo(
    () => liveNodes.find((n) => n.id === selectedId) ?? null,
    [selectedId, liveNodes]
  )

  const hoveredNode = useMemo(
    () => liveNodes.find((n) => n.id === hoveredId) ?? null,
    [hoveredId, liveNodes]
  )

  const focusNode = (id: string) => {
    setSelectedId(id)
    const p = positions[id]
    if (!p) return
    // Center roughly in the left-middle area (clear of the right Problems panel)
    setPan({ x: 380 - p.x * zoom, y: 265 - p.y * zoom })
  }

  const resetView = () => {
    setZoom(1)
    setPan({ x: -10, y: 0 })
  }

  const clientToWorld = (clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const rect = svg.getBoundingClientRect()
    const vx = ((clientX - rect.left) / rect.width) * 960
    const vy = ((clientY - rect.top) / rect.height) * 560
    return { x: (vx - pan.x) / zoom, y: (vy - pan.y) / zoom }
  }

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest("[data-node-id]")) return
    setSelectedId(null)
    setPanning(true)
    dragOrigin.current = { x: e.clientX, y: e.clientY, startX: pan.x, startY: pan.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingNode) {
      const w = clientToWorld(e.clientX, e.clientY)
      setPositions((prev) => ({
        ...prev,
        [draggingNode]: {
          x: Math.max(30, Math.min(930, w.x)),
          y: Math.max(30, Math.min(535, w.y)),
        },
      }))
      return
    }
    if (panning && dragOrigin.current && svgRef.current) {
      const rect = svgRef.current.getBoundingClientRect()
      const dx = ((e.clientX - dragOrigin.current.x) / rect.width) * 960
      const dy = ((e.clientY - dragOrigin.current.y) / rect.height) * 560
      setPan({ x: dragOrigin.current.startX + dx, y: dragOrigin.current.startY + dy })
    }
  }

  const handleSvgPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingNode) setDraggingNode(null)
    if (panning) setPanning(false)
    dragOrigin.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
      {/* Category Chips */}
      <div className="ns-chips" role="group" aria-label="Show on the map">
        <button
          type="button"
          className="ns-chip"
          aria-pressed={show.length === 0}
          onClick={() => onShow([])}
        >
          All
        </button>
        {CATEGORY_META.filter((c) => categoryCounts[c.key] > 0).map((c) => (
          <button
            key={c.key}
            type="button"
            className="ns-chip"
            aria-pressed={show.includes(c.key)}
            onClick={() => toggleCategory(c.key)}
          >
            <NodeGlyph type={c.types[0]} size={13} />
            <span>{c.label}</span>
            <span className="ns-mono" style={{ opacity: 0.78 }}>
              {categoryCounts[c.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Canvas + Floating Problems Panel */}
      <div className="ns-map-wrap">
        {/* Problems Panel */}
        <section className="ns-problems" aria-label="Problems">
          <button
            type="button"
            className="ns-problems-head"
            aria-expanded={problemsOpen}
            onClick={() => setProblemsOpen((o) => !o)}
          >
            <span>Problems{problemNodes.length ? ` (${problemNodes.length})` : ""}</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              style={{
                transform: problemsOpen ? "rotate(180deg)" : "none",
                transition: "transform 150ms ease",
              }}
            />
          </button>

          {problemsOpen && (
            <div className="ns-problems-list">
              {problemNodes.length === 0 ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "14px 2px",
                    fontSize: 13,
                    color: "var(--ns-text-secondary)",
                  }}
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Everything is running.</span>
                </div>
              ) : (
                problemNodes.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className="ns-problem-row"
                    onClick={() => focusNode(n.id)}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{n.name}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <span className={statusPillClass(n.status)}>{STATUS_LABEL[n.status]}</span>
                      {n.env && (
                        <span className="ns-env-tag">
                          {n.env === "production" ? "Production" : "Staging"}
                        </span>
                      )}
                      <span style={{ fontSize: 12, color: "var(--ns-text-muted)" }}>
                        {TYPE_WORD[n.type]}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </section>

        {/* Interactive SVG Service Map */}
        <svg
          ref={svgRef}
          viewBox="0 0 960 560"
          className={`ns-map-svg${panning ? " is-panning" : ""}`}
          role="img"
          aria-label={`Service map showing ${matchingIds.size} of ${INITIAL_NODES.length} nodes`}
          onPointerDown={handleSvgPointerDown}
          onPointerMove={handleSvgPointerMove}
          onPointerUp={handleSvgPointerUp}
        >
          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            {/* Edges */}
            {INITIAL_EDGES.map((edge) => {
              const from = positions[edge.from]
              const to = positions[edge.to]
              if (!from || !to) return null

              const inFilter = matchingIds.has(edge.from) && matchingIds.has(edge.to)
              const inPath = lockedPath
                ? lockedPath.has(edge.from) && lockedPath.has(edge.to)
                : true
              const active = inFilter && inPath

              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={lockedPath && active ? "var(--ns-edge-active)" : "var(--ns-edge)"}
                  strokeWidth={(lockedPath && active ? 2 : 1.3) / zoom}
                  strokeOpacity={active ? 0.85 : 0.14}
                />
              )
            })}

            {/* Nodes */}
            {liveNodes.map((node) => {
              const p = positions[node.id]
              if (!p) return null

              const r = NODE_RADIUS[node.type]
              const inFilter = matchingIds.has(node.id)
              const inPath = lockedPath ? lockedPath.has(node.id) : true
              const opacity = inFilter && inPath ? 1 : 0.16
              const isSelected = selectedId === node.id
              const fill = STATUS_VAR[node.status]
              const iconColor =
                node.status === "warn"
                  ? "var(--ns-on-warn)"
                  : node.status === "crit"
                    ? "var(--ns-on-crit)"
                    : "var(--ns-bg)"

              return (
                <g
                  key={node.id}
                  data-node-id={node.id}
                  transform={`translate(${p.x}, ${p.y})`}
                  style={{ opacity, cursor: "pointer", transition: "opacity 120ms ease" }}
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    setDraggingNode(node.id)
                    setSelectedId(node.id)
                    svgRef.current?.setPointerCapture(e.pointerId)
                  }}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedId(node.id)
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.name}, ${TYPE_WORD[node.type]}, ${STATUS_LABEL[node.status]}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setSelectedId(node.id)
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      r={r + 5 / zoom}
                      fill="none"
                      stroke="var(--ns-text-primary)"
                      strokeWidth={2 / zoom}
                    />
                  )}
                  <circle
                    r={r}
                    fill={fill}
                    stroke="var(--ns-bg)"
                    strokeWidth={2 / zoom}
                  />
                  {icons && (
                    <g
                      transform={`translate(${-r * 0.45}, ${-r * 0.45})`}
                      style={{ color: iconColor, pointerEvents: "none" }}
                    >
                      <NodeGlyph type={node.type} size={Math.round(r * 0.9)} />
                    </g>
                  )}
                </g>
              )
            })}
          </g>
        </svg>

        {/* Hover Tooltip */}
        {hoveredNode && hoveredNode.id !== selectedId && (
          <div className="ns-hover-tip" style={{ left: 16, top: 14 }}>
            <strong>{hoveredNode.name}</strong>
            <span style={{ color: "var(--ns-text-muted)", marginLeft: 8 }}>
              {TYPE_WORD[hoveredNode.type]}
              {hoveredNode.env ? ` · ${hoveredNode.env === "production" ? "Production" : "Staging"}` : ""}
              {` · ${STATUS_LABEL[hoveredNode.status]}`}
            </span>
          </div>
        )}

        {/* Selected NodeCard */}
        {selectedNode && (
          <div
            className="ns-node-card"
            role="dialog"
            aria-label={selectedNode.name}
            data-testid="node-card"
            style={{ left: 12, bottom: 56 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: STATUS_VAR[selectedNode.status],
                  color:
                    selectedNode.status === "warn"
                      ? "var(--ns-on-warn)"
                      : selectedNode.status === "crit"
                        ? "var(--ns-on-crit)"
                        : "var(--ns-bg)",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                <NodeGlyph type={selectedNode.type} size={15} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {selectedNode.name}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color:
                      selectedNode.status === "crit"
                        ? "var(--ns-crit-text)"
                        : "var(--ns-text-muted)",
                  }}
                >
                  {STATUS_LABEL[selectedNode.status]} · {TYPE_WORD[selectedNode.type]}
                </div>
              </div>
              <button
                type="button"
                aria-label="Close card"
                onClick={() => setSelectedId(null)}
                style={{
                  background: "transparent",
                  border: 0,
                  color: "var(--ns-text-muted)",
                  cursor: "pointer",
                  padding: 4,
                }}
              >
                <X size={15} />
              </button>
            </div>

            <div style={{ fontSize: 12, color: "var(--ns-text-secondary)" }}>
              {selectedNode.card.sentence}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {selectedNode.card.facts.map((fact) => (
                <div
                  key={fact.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 10,
                    fontSize: 12,
                  }}
                >
                  <span style={{ color: "var(--ns-text-muted)" }}>{fact.label}</span>
                  <span className="ns-mono" style={{ fontWeight: 500, textAlign: "right" }}>
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>

            {selectedNode.card.meter !== null && (
              <div className="ns-meter-track" aria-label={`Usage ${Math.round(selectedNode.card.meter * 100)}%`}>
                <div
                  className="ns-meter-fill"
                  style={{
                    width: `${Math.min(100, Math.round(selectedNode.card.meter * 100))}%`,
                    background: STATUS_VAR[selectedNode.status],
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* Zoom Controls */}
        <div className="ns-zoom-bar" aria-label="Map zoom controls">
          <button
            type="button"
            className="ns-icon-btn"
            aria-label="Zoom in"
            title="Zoom in"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            className="ns-icon-btn"
            aria-label="Zoom out"
            title="Zoom out"
            onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
          >
            <ZoomOut size={16} />
          </button>
          <button
            type="button"
            className="ns-icon-btn"
            aria-label="Fit view"
            title="Fit view"
            onClick={resetView}
          >
            <Maximize2 size={15} />
          </button>
          <button
            type="button"
            className="ns-btn"
            onClick={() => {
              const next = !outageSimulated
              setOutageSimulated(next)
              if (next) setSelectedId("app-cf")
            }}
            style={
              outageSimulated
                ? { borderColor: "var(--ns-crit)", color: "var(--ns-crit-text)" }
                : undefined
            }
          >
            <AlertTriangle size={14} aria-hidden="true" />
            <span>{outageSimulated ? "Resolve outage" : "Simulate outage"}</span>
          </button>
          {outageSimulated && (
            <span
              role="status"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0 10px",
                borderRadius: 10,
                border: "1px solid var(--ns-crit)",
                background: "var(--ns-overlay)",
                color: "var(--ns-crit-text)",
                fontSize: 12,
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              WhatsApp alert sent via Fonnte
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
