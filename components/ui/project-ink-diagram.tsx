"use client";

import React from "react";

export type ProjectDiagramId = "atmograph" | "omnibrain" | "fedmed" | "co2-predictor";

interface ProjectInkDiagramProps {
  projectId: string;
  title: string;
  subtitle: string;
}

const PIPELINE_STAGES: Record<
  string,
  {
    badge: string;
    leftTitle: string;
    leftDesc: string;
    rightTitle: string;
    rightDesc: string;
  }
> = {
  atmograph: {
    badge: "Neo4j · PyTorch Geometric",
    leftTitle: "01. Graph Topology Ingestion",
    leftDesc:
      "Idempotent Python pipelines load OECD country, industry, port, and shipping route schemas into Neo4j.",
    rightTitle: "02. Ripple Effect Surrogate",
    rightDesc:
      "FastAPI serves Cypher disruption paths while HeteroConv GNN layers score 3-stage downstream impact.",
  },
  omnibrain: {
    badge: "LangGraph · Qdrant · VLM",
    leftTitle: "01. Multimodal Retrieval",
    leftDesc:
      "Indexes 10-K filings in Qdrant with CLIP visual search, VLM chart parsing, and explicit SQL schemas.",
    rightTitle: "02. Guardrailed Synthesis",
    rightDesc:
      "Supervisor agent routes Search, Vision, and SQL calls with NeMo Guardrails citation checks.",
  },
  fedmed: {
    badge: "Flower · MONAI · TenSEAL",
    leftTitle: "01. Local Hospital Silos",
    leftDesc:
      "BraTS 3D NIfTI MRI scans remain isolated inside each hospital node running local MONAI 3D U-Net.",
    rightTitle: "02. Encrypted Aggregation",
    rightDesc:
      "Flower coordinates global rounds while TenSEAL CKKS homomorphic encryption protects model weights.",
  },
  "co2-predictor": {
    badge: "Scikit-learn · Streamlit",
    leftTitle: "01. Multi-Class Vehicle EDA",
    leftDesc:
      "Profiles engine size, cylinder count, and 5 fuel codes across 7+ vehicle classes with Plotly.",
    rightTitle: "02. Random Forest Inference",
    rightDesc:
      "Serialized regression pipeline computes real-time g/km CO2 emissions in a live Streamlit app.",
  },
};

function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v));
}

function chartPaths(
  values: number[],
  left: number,
  right: number,
  top: number,
  bottom: number
) {
  const n = values.length;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const pts = values.map(
    (v, i) =>
      [
        left + (n < 2 ? 0 : (i / (n - 1)) * (right - left)),
        bottom - ((v - lo) / span) * (bottom - top),
      ] as [number, number]
  );
  let line = "";
  pts.forEach(([x, y], i) => {
    if (i === 0) {
      line = "M" + x.toFixed(1) + "," + y.toFixed(1);
      return;
    }
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    line +=
      " C" +
      cx.toFixed(1) +
      "," +
      py.toFixed(1) +
      " " +
      cx.toFixed(1) +
      "," +
      y.toFixed(1) +
      " " +
      x.toFixed(1) +
      "," +
      y.toFixed(1);
  });
  const area = n
    ? line +
      " L" +
      pts[n - 1][0].toFixed(1) +
      "," +
      bottom +
      " L" +
      pts[0][0].toFixed(1) +
      "," +
      bottom +
      " Z"
    : "";
  return { line, area, points: pts };
}

function nearestIndex(xs: number[], x: number): number {
  let best = 0;
  for (let i = 1; i < xs.length; i++) {
    if (Math.abs(xs[i] - x) < Math.abs(xs[best] - x)) best = i;
  }
  return best;
}

function useInView(threshold = 0.2) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver !== "function") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);

  return [ref, inView] as const;
}

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener?.("change", sync);
    return () => motion.removeEventListener?.("change", sync);
  }, []);
  return reduced;
}

function Brackets() {
  return (
    <>
      <span className="pdi-c pdi-c-tl" aria-hidden="true" />
      <span className="pdi-c pdi-c-tr" aria-hidden="true" />
      <span className="pdi-c pdi-c-bl" aria-hidden="true" />
      <span className="pdi-c pdi-c-br" aria-hidden="true" />
    </>
  );
}

/* ------------------------------------------------------------------ 01. AtmoGraph */
function AtmoGraphDiagram({
  uid,
  reduced,
  inView,
}: {
  uid: string;
  reduced: boolean;
  inView: boolean;
}) {
  const [cascadeCount, setCascadeCount] = React.useState(128);
  const [side, setSide] = React.useState<"" | "left" | "right">("");
  const [activeNode, setActiveNode] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (reduced || !inView) return;
    const t = setInterval(() => setCascadeCount((n) => n + 1), 3000);
    return () => clearInterval(t);
  }, [reduced, inView]);

  const entities = [
    { x: 52, y: 48, code: "CHN", label: "CHN · MFG Hub (0.86)" },
    { x: 108, y: 28, code: "SGP", label: "SGP · Strait Port (0.91)" },
    { x: 164, y: 50, code: "DEU", label: "DEU · Chem Tier-1 (0.64)" },
    { x: 44, y: 146, code: "JPN", label: "JPN · Auto Parts (0.72)" },
    { x: 160, y: 164, code: "USA", label: "USA · Tech Import (0.58)" },
  ];

  const L1 = "M124,102 C192,102 208,122 252,122";
  const L2 = "M124,112 C186,112 204,144 252,144";
  const R1 = "M388,122 C416,122 422,104 446,104";
  const R2 = "M388,144 C416,144 422,162 446,162";

  const glow = uid + "aglow";
  const rays = uid + "arays";

  return (
    <svg
      className="pdi-svg"
      viewBox="0 0 640 256"
      role="img"
      aria-label="AtmoGraph supply chain graph propagation diagram showing country and port nodes feeding Neo4j and GNN ripple predictions"
    >
      <defs>
        <radialGradient id={glow} cx="320" cy="134" r="230" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="rgba(249,115,22,0.16)" />
          <stop offset="1" stopColor="rgba(249,115,22,0)" />
        </radialGradient>
        <linearGradient id={rays} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(244,242,237,0.16)" />
          <stop offset="1" stopColor="rgba(244,242,237,0)" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="640" height="256" fill={`url(#${glow})`} />
      {[-60, -36, -12, 12, 36, 60].map((a, i) => (
        <path
          key={i}
          d={`M320,134 L${320 + Math.sin((a * Math.PI) / 180) * 290},${
            134 - Math.cos((a * Math.PI) / 180) * 290
          } L${320 + Math.sin(((a + 7) * Math.PI) / 180) * 290},${
            134 - Math.cos(((a + 7) * Math.PI) / 180) * 290
          }Z`}
          fill={`url(#${rays})`}
          opacity=".42"
        />
      ))}

      {/* Country & Port Cluster */}
      <g onMouseEnter={() => setSide("left")} onMouseLeave={() => setSide("")}>
        <rect x="14" y="10" width="180" height="190" fill="transparent" />
        {entities.map((e, i) => (
          <line
            key={"l" + i}
            x1={e.x}
            y1={e.y}
            x2="108"
            y2="106"
            stroke={
              activeNode === i
                ? "var(--pdi-accent)"
                : "var(--pdi-line-strong)"
            }
            strokeDasharray="2 3"
            strokeWidth={activeNode === i ? "1.5" : "1"}
          />
        ))}

        {/* Origin Port Node */}
        <g transform="translate(92,90)">
          <rect width="32" height="32" rx="6" className="pdi-node" />
          <circle
            cx="16"
            cy="16"
            r="7.5"
            fill="none"
            stroke="var(--pdi-accent)"
            strokeWidth="1.3"
          />
          <circle cx="16" cy="16" r="2.4" fill="var(--pdi-ivory)" />
        </g>

        {entities.map((e, i) => (
          <g
            key={e.code}
            className="pdi-av"
            tabIndex={0}
            role="img"
            aria-label={e.label}
            onMouseEnter={() => setActiveNode(i)}
            onMouseLeave={() => setActiveNode(null)}
            onFocus={() => setActiveNode(i)}
            onBlur={() => setActiveNode(null)}
          >
            <circle
              cx={e.x}
              cy={e.y}
              r="15.5"
              fill="var(--pdi-raise)"
              stroke={
                activeNode === i
                  ? "var(--pdi-accent)"
                  : "var(--pdi-line-strong)"
              }
              strokeWidth="1.25"
            />
            <text
              x={e.x}
              y={e.y + 3}
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="var(--pdi-ivory)"
              fontFamily="var(--pdi-mono)"
            >
              {e.code}
            </text>
            <g
              className="pdi-av-tip"
              transform={`translate(${e.x},${e.y - 22})`}
            >
              <rect
                x={-e.label.length * 2.55 - 6}
                y="-10"
                width={e.label.length * 5.1 + 12}
                height="15"
                rx="2"
                fill="var(--pdi-ivory)"
              />
              <text
                x="0"
                y="0.5"
                textAnchor="middle"
                fontSize="7.5"
                fill="var(--pdi-noir)"
                fontFamily="var(--pdi-mono)"
              >
                {e.label}
              </text>
            </g>
          </g>
        ))}
      </g>

      {/* Flow Curves */}
      {[L1, L2].map((d, i) => (
        <path
          key={d}
          d={d}
          className={
            "pdi-flow" +
            (side === "left" ? " pdi-flow-on" : "") +
            (i ? " pdi-dash" : "")
          }
        />
      ))}
      {[R1, R2].map((d, i) => (
        <path
          key={d}
          d={d}
          className={
            "pdi-flow" +
            (side === "right" ? " pdi-flow-on" : "") +
            (i ? " pdi-dash" : "")
          }
        />
      ))}

      {!reduced &&
        [L1, L2, R1, R2].map((d, i) => (
          <circle key={"p" + i} r="2.5" className="pdi-pkt">
            <animateMotion
              dur={2.1 + (i % 2) * 0.5 + "s"}
              begin={i * 0.35 + "s"}
              repeatCount="indefinite"
              path={d}
            />
          </circle>
        ))}

      {/* Neo4j / GNN Central Hub */}
      <g transform="translate(252,107)">
        <rect
          x="-4"
          y="-4"
          width="144"
          height="58"
          rx="8"
          fill="none"
          stroke="var(--pdi-line)"
          className={reduced ? undefined : "pdi-glow"}
        />
        <rect width="136" height="50" rx="6" className="pdi-node" />
        <circle
          cx="20"
          cy="25"
          r="6.5"
          fill="none"
          stroke="var(--pdi-accent)"
          strokeWidth="1.3"
        />
        <circle cx="20" cy="25" r="2.2" fill="var(--pdi-accent)" />
        <text
          x="36"
          y="23"
          fontSize="8.5"
          letterSpacing="1.3"
          fontWeight="600"
          fill="var(--pdi-ivory)"
          fontFamily="var(--pdi-mono)"
        >
          ATMOGRAPH
        </text>
        <text
          x="36"
          y="36"
          fontSize="7"
          fill="var(--pdi-muted)"
          fontFamily="var(--pdi-mono)"
        >
          NEO4J · GNN
        </text>
        <path
          d="M118 21l4 4-4 4"
          fill="none"
          stroke="var(--pdi-accent)"
          strokeWidth="1.3"
        />
      </g>

      {/* Ripple Output Stack */}
      <g onMouseEnter={() => setSide("right")} onMouseLeave={() => setSide("")}>
        {[2, 1, 0].map((k) => (
          <g
            key={cascadeCount - k}
            transform={`translate(${446 + k * 12},${62 - k * 12})`}
            opacity={1 - k * 0.28}
          >
            <g className={"pdi-sheet" + (k === 0 ? " pdi-sheet-new" : "")}>
              <rect
                width="150"
                height="136"
                rx="4"
                fill="var(--pdi-raise)"
                stroke="var(--pdi-line-strong)"
              />
              {k === 0 && (
                <>
                  <text
                    x="12"
                    y="19"
                    fontSize="7.5"
                    fill="var(--pdi-accent)"
                    fontFamily="var(--pdi-mono)"
                  >
                    {"RIPPLE #" + cascadeCount}
                  </text>
                  <rect
                    x="12"
                    y="28"
                    width="82"
                    height="5"
                    rx="1"
                    fill="var(--pdi-ivory)"
                    opacity=".85"
                  />
                  <rect
                    x="12"
                    y="38"
                    width="116"
                    height="3"
                    rx="1"
                    fill="var(--pdi-line-strong)"
                  />
                  <rect
                    x="12"
                    y="45"
                    width="96"
                    height="3"
                    rx="1"
                    fill="var(--pdi-line-strong)"
                  />
                  {[26, 40, 22, 48, 36, 56].map((h, j) => (
                    <rect
                      key={j}
                      x={14 + j * 14}
                      y={122 - h}
                      width="9"
                      height={h}
                      fill={j >= 4 ? "var(--pdi-accent)" : "var(--pdi-ivory)"}
                      opacity={0.3 + j * 0.11}
                    />
                  ))}
                  <path
                    d="M104 82h34M104 91h28M104 100h32"
                    stroke="var(--pdi-line-strong)"
                    strokeWidth="2.5"
                  />
                </>
              )}
            </g>
          </g>
        ))}
      </g>

      <text
        x="320"
        y="240"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--pdi-muted)"
        fontFamily="var(--pdi-mono)"
      >
        MATCH (c)-[:SUPPLIES*1..3]-&gt;(i) · Hover country nodes or ripple stack
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ 02. OmniBrain */
function OmniToolGlyph({ index }: { index: number }) {
  const k = index % 4;
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {k === 0 && (
        <>
          <polygon points="0,-6.5 7,-2.8 0,1 -7,-2.8" />
          <polyline points="-7,1 0,4.8 7,1" />
          <polyline points="-7,4.5 0,8.2 7,4.5" />
        </>
      )}
      {k === 1 && (
        <>
          <rect x="-7" y="-6" width="14" height="12" rx="1.5" />
          <path d="M-3.5 2.5 -1 -0.5 1.5 1.5 4 -2.5" />
        </>
      )}
      {k === 2 && (
        <>
          <ellipse cx="0" cy="-4.5" rx="6" ry="2.4" />
          <path d="M-6 -4.5v9c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4v-9" />
          <path d="M-6 0c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4" />
        </>
      )}
      {k === 3 && (
        <>
          <path d="M0 -7 6 -4.2v4.4c0 3.6-2.5 6.6-6 7.8-3.5-1.2-6-4.2-6-7.8v-4.4z" />
          <path d="M-2.4 0.3 -0.6 2 2.8 -1.6" />
        </>
      )}
    </g>
  );
}

function OmniBrainDiagram({ reduced }: { reduced: boolean }) {
  const [hover, setHover] = React.useState(-1);
  const [auto, setAuto] = React.useState(0);

  React.useEffect(() => {
    if (reduced || hover >= 0) return;
    const t = setInterval(() => setAuto((a) => (a + 1) % 4), 1800);
    return () => clearInterval(t);
  }, [reduced, hover]);

  const on = hover >= 0 ? hover : reduced ? 0 : auto;
  const nodes = [
    {
      x: 112,
      y: 58,
      name: "Qdrant Vector",
      sub: "CLIP + Dense",
      trace: "routing · semantic 10-K retrieval",
    },
    {
      x: 112,
      y: 178,
      name: "VLM Vision",
      sub: "Chart Extractor",
      trace: "extracting · financial chart figures",
    },
    {
      x: 528,
      y: 58,
      name: "Text-to-SQL",
      sub: "Semantic Schema",
      trace: "querying · structured SQL schema",
    },
    {
      x: 528,
      y: 178,
      name: "NeMo Guard",
      sub: "5 Policy Rails",
      trace: "verifying · citation guardrails",
    },
  ];

  const path = (i: number) => {
    const t = nodes[i];
    const dir = t.x < 320 ? -1 : 1;
    const hubEdge = 320 + dir * 56;
    const elbowX = 320 + dir * 108;
    const targetEdge = t.x - dir * 22;
    return `M${hubEdge},118 H${elbowX} V${t.y} H${targetEdge}`;
  };

  return (
    <svg
      className="pdi-svg"
      viewBox="0 0 640 256"
      role="group"
      aria-label="OmniBrain LangGraph multi-agent orchestration diagram connecting Qdrant, Vision-Language extraction, Text-to-SQL, and NeMo Guardrails"
    >
      {nodes.map((_, i) => (
        <path
          key={i}
          d={path(i)}
          className={"pdi-flow" + (on === i ? " pdi-flow-on" : "")}
        />
      ))}

      {!reduced && on >= 0 && (
        <circle key={on} r="2.8" className="pdi-pkt">
          <animateMotion dur="1.15s" repeatCount="indefinite" path={path(on)} />
        </circle>
      )}

      {/* Supervisor Hub */}
      <g transform="translate(264,86)">
        <rect
          x="-4"
          y="-4"
          width="120"
          height="72"
          rx="8"
          fill="none"
          stroke="var(--pdi-line)"
          className={reduced ? undefined : "pdi-glow"}
        />
        <rect width="112" height="64" rx="6" className="pdi-node" />
        <text
          x="56"
          y="29"
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          letterSpacing="1.1"
          fill="var(--pdi-ivory)"
          fontFamily="var(--pdi-mono)"
        >
          LANGGRAPH
        </text>
        <text
          x="56"
          y="44"
          textAnchor="middle"
          fontSize="7.5"
          fill="var(--pdi-accent)"
          fontFamily="var(--pdi-mono)"
        >
          SUPERVISOR
        </text>
      </g>

      {nodes.map((n, i) => {
        const isLeft = n.x < 320;
        return (
          <g
            key={n.name}
            className={"pdi-tool" + (on === i ? " pdi-tool-on" : "")}
            tabIndex={0}
            role="img"
            aria-label={n.name}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(-1)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(-1)}
          >
            <rect
              x={n.x - 20}
              y={n.y - 20}
              width="40"
              height="40"
              rx="6"
              className="pdi-node"
            />
            <g
              transform={`translate(${n.x},${n.y})`}
              style={{ color: on === i ? "var(--pdi-accent)" : "var(--pdi-ivory)" }}
            >
              <OmniToolGlyph index={i} />
            </g>
            <text
              x={isLeft ? n.x - 28 : n.x + 28}
              y={n.y - 3}
              textAnchor={isLeft ? "end" : "start"}
              fontSize="9"
              fontWeight={on === i ? "600" : "500"}
              fill={on === i ? "var(--pdi-ivory)" : "var(--pdi-stone)"}
              fontFamily="var(--pdi-mono)"
            >
              {n.name}
            </text>
            <text
              x={isLeft ? n.x - 28 : n.x + 28}
              y={n.y + 10}
              textAnchor={isLeft ? "end" : "start"}
              fontSize="7.5"
              fill={on === i ? "var(--pdi-accent)" : "var(--pdi-muted)"}
              fontFamily="var(--pdi-mono)"
            >
              {n.sub}
            </text>
          </g>
        );
      })}

      <text
        x="320"
        y="240"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--pdi-accent)"
        fontFamily="var(--pdi-mono)"
      >
        {on >= 0 ? nodes[on].trace : "4 specialist agents connected"}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ 03. FedMed */
function FedMedDiagram({ reduced }: { reduced: boolean }) {
  const [hover, setHover] = React.useState(-1);
  const [auto, setAuto] = React.useState(0);

  React.useEffect(() => {
    if (reduced || hover >= 0) return;
    const t = setInterval(() => setAuto((a) => (a + 1) % 4), 1900);
    return () => clearInterval(t);
  }, [reduced, hover]);

  const on = hover >= 0 ? hover : reduced ? 0 : auto;
  const silos = [
    {
      x: 112,
      y: 58,
      code: "SILO A",
      sub: "BraTS MRI",
      meta: "Hospital A · BraTS Partition (Dice 0.89)",
    },
    {
      x: 112,
      y: 178,
      code: "SILO B",
      sub: "3D NIfTI",
      meta: "Hospital B · 3D NIfTI MRI (Local)",
    },
    {
      x: 528,
      y: 58,
      code: "SILO C",
      sub: "CKKS Enc",
      meta: "Hospital C · CKKS Encrypted Weights",
    },
    {
      x: 528,
      y: 178,
      code: "SILO D",
      sub: "3D U-Net",
      meta: "Hospital D · 3D U-Net Aggregation",
    },
  ];

  const path = (i: number) => {
    const t = silos[i];
    const dir = t.x < 320 ? -1 : 1;
    const targetEdge = t.x - dir * 22;
    const elbowX = 320 + dir * 108;
    const hubEdge = 320 + dir * 56;
    return `M${targetEdge},${t.y} H${elbowX} V118 H${hubEdge}`;
  };

  return (
    <svg
      className="pdi-svg"
      viewBox="0 0 640 256"
      role="group"
      aria-label="FedMed cross-silo federated learning diagram showing four hospital silos sending CKKS-encrypted weights to a Flower aggregator"
    >
      {silos.map((_, i) => (
        <path
          key={i}
          d={path(i)}
          className={"pdi-flow" + (on === i ? " pdi-flow-on pdi-dash" : "")}
        />
      ))}

      {!reduced && on >= 0 && (
        <circle key={on} r="2.8" className="pdi-pkt">
          <animateMotion dur="1.25s" repeatCount="indefinite" path={path(on)} />
        </circle>
      )}

      {/* Central Flower Aggregator */}
      <g transform="translate(264,86)">
        <rect
          x="-4"
          y="-4"
          width="120"
          height="72"
          rx="8"
          fill="none"
          stroke="var(--pdi-line)"
          className={reduced ? undefined : "pdi-glow"}
        />
        <rect width="112" height="64" rx="6" className="pdi-node" />
        <text
          x="56"
          y="29"
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          letterSpacing="1"
          fill="var(--pdi-ivory)"
          fontFamily="var(--pdi-mono)"
        >
          FLOWER AGG
        </text>
        <text
          x="56"
          y="44"
          textAnchor="middle"
          fontSize="7.5"
          fill="var(--pdi-accent)"
          fontFamily="var(--pdi-mono)"
        >
          CKKS FHE
        </text>
      </g>

      {silos.map((s, i) => {
        const isLeft = s.x < 320;
        return (
          <g
            key={s.code}
            className={"pdi-tool" + (on === i ? " pdi-tool-on" : "")}
            tabIndex={0}
            role="img"
            aria-label={s.meta}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(-1)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(-1)}
          >
            <rect
              x={s.x - 20}
              y={s.y - 20}
              width="40"
              height="40"
              rx="6"
              className="pdi-node"
            />
            <g
              transform={`translate(${s.x},${s.y})`}
              fill="none"
              stroke={on === i ? "var(--pdi-accent)" : "var(--pdi-ivory)"}
              strokeWidth="1.35"
            >
              <ellipse cx="0" cy="0" rx="8" ry="10.5" />
              <path d="M0 -8.5v17M-4.5 -3c2 1 2 5 0 6M4.5 -3c-2 1-2 5 0 6" />
            </g>
            <text
              x={isLeft ? s.x - 28 : s.x + 28}
              y={s.y - 3}
              textAnchor={isLeft ? "end" : "start"}
              fontSize="9"
              fontWeight={on === i ? "600" : "500"}
              fill={on === i ? "var(--pdi-ivory)" : "var(--pdi-stone)"}
              fontFamily="var(--pdi-mono)"
            >
              {s.code}
            </text>
            <text
              x={isLeft ? s.x - 28 : s.x + 28}
              y={s.y + 10}
              textAnchor={isLeft ? "end" : "start"}
              fontSize="7.5"
              fill={on === i ? "var(--pdi-accent)" : "var(--pdi-muted)"}
              fontFamily="var(--pdi-mono)"
            >
              {s.sub}
            </text>
          </g>
        );
      })}

      <text
        x="320"
        y="240"
        textAnchor="middle"
        fontSize="8.5"
        fill="var(--pdi-accent)"
        fontFamily="var(--pdi-mono)"
      >
        {on >= 0 ? silos[on].meta : "Zero raw MRI scans leave hospital silos"}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ 04. CO2 Emission Predictor */
function Co2PredictorDiagram({
  uid,
  reduced,
  inView,
}: {
  uid: string;
  reduced: boolean;
  inView: boolean;
}) {
  const [hover, setHover] = React.useState(-1);
  const W = 640;
  const H = 256;
  const engines = [
    "1.2L",
    "1.5L",
    "1.8L",
    "2.0L",
    "2.4L",
    "2.5L",
    "3.0L",
    "3.5L",
    "4.0L",
    "4.6L",
    "5.0L",
    "6.2L",
  ];
  const values = [138, 156, 168, 184, 206, 214, 238, 264, 289, 312, 336, 378];
  const split = 8;

  const { line, area, points } = chartPaths(values, 46, W - 28, 34, H - 46);
  const fill = uid + "co2area";
  const last = points[points.length - 1];
  const i = hover >= 0 ? hover : points.length - 1;
  const p = points[i];
  const pct = Math.round(((values[i] - values[0]) / values[0]) * 100);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(
      nearestIndex(
        points.map((q) => q[0]),
        ((e.clientX - r.left) / r.width) * W
      )
    );
  };

  const yTicks = [
    { y: 42, label: "375" },
    { y: 100, label: "300" },
    { y: 158, label: "225" },
    { y: 210, label: "140" },
  ];

  return (
    <div data-in={inView} className="w-full">
      <svg
        className="pdi-svg pdi-chart"
        viewBox={`0 0 ${W} ${H}`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(-1)}
        role="img"
        aria-label="Interactive CO2 emission prediction curve across engine sizes"
      >
        <defs>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--pdi-accent)" stopOpacity=".25" />
            <stop offset="1" stopColor="var(--pdi-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {yTicks.map((t) => (
          <g key={t.label}>
            <text
              x="36"
              y={t.y + 3}
              textAnchor="end"
              fontSize="7.5"
              fill="var(--pdi-muted)"
              fontFamily="var(--pdi-mono)"
            >
              {t.label}
            </text>
            <line
              x1="46"
              x2={W - 28}
              y1={t.y}
              y2={t.y}
              stroke="var(--pdi-line)"
            />
          </g>
        ))}

        <path d={area} fill={`url(#${fill})`} />
        <path
          d={line}
          fill="none"
          stroke="var(--pdi-ivory)"
          strokeWidth="2"
          pathLength={1}
          className="pdi-line-draw"
          opacity=".92"
        />

        {/* Forecast Split Line */}
        <line
          x1={points[split][0]}
          x2={points[split][0]}
          y1="26"
          y2={H - 46}
          stroke="var(--pdi-line-strong)"
          strokeDasharray="3 3"
        />
        <text
          x={points[split][0] - 8}
          y={H - 54}
          textAnchor="end"
          fontSize="7.5"
          fill="var(--pdi-muted)"
          fontFamily="var(--pdi-mono)"
        >
          RANDOM FOREST PRED
        </text>

        {hover >= 0 && (
          <line
            x1={p[0]}
            x2={p[0]}
            y1="24"
            y2={H - 46}
            stroke="var(--pdi-accent)"
            strokeOpacity=".55"
          />
        )}

        {!reduced && hover < 0 && (
          <circle
            cx={last[0]}
            cy={last[1]}
            r="10"
            fill="var(--pdi-accent)"
            opacity=".22"
            className="pdi-glow"
          />
        )}

        <circle
          cx={p[0]}
          cy={p[1]}
          r="4.5"
          fill="var(--pdi-raise)"
          stroke="var(--pdi-accent)"
          strokeWidth="2"
        />

        {/* Scrub Callout */}
        <g
          transform={`translate(${clamp(p[0], 106, W - 92)},${
            p[1] < 54 ? p[1] + 28 : p[1] - 16
          })`}
        >
          <rect
            x="-64"
            y="-13"
            width="128"
            height="18"
            rx="2"
            fill="var(--pdi-ivory)"
          />
          <text
            x="0"
            y="-1"
            textAnchor="middle"
            fontSize="8"
            fontWeight="600"
            fill="var(--pdi-noir)"
            fontFamily="var(--pdi-mono)"
          >
            {`${engines[i]} · ${values[i]} g/km (+${pct}%)`}
          </text>
        </g>

        <text
          x={W / 2}
          y={H - 16}
          textAnchor="middle"
          fontSize="8.5"
          fill="var(--pdi-muted)"
          fontFamily="var(--pdi-mono)"
        >
          Scrub across engine displacement tiers · Scikit-learn Random Forest
        </text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ Export Wrapper */
export default function ProjectInkDiagram({
  projectId,
  title,
  subtitle,
}: ProjectInkDiagramProps) {
  const uid = "pdi" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const [ref, inView] = useInView(0.15);
  const reduced = useReducedMotion();
  const stage = PIPELINE_STAGES[projectId] ?? PIPELINE_STAGES.atmograph;

  return (
    <div className="pdi-root" ref={ref}>
      <style>{PDI_CSS}</style>
      <div className="pdi-frame pdi-frame-hover">
        <Brackets />
        <div className="pdi-card">
          <div className="pdi-top-meta">
            <span className="pdi-label">{title}</span>
            <span className="pdi-sub">{stage.badge || subtitle}</span>
          </div>

          <div className="pdi-stage">
            {projectId === "atmograph" && (
              <AtmoGraphDiagram uid={uid} reduced={reduced} inView={inView} />
            )}
            {projectId === "omnibrain" && <OmniBrainDiagram reduced={reduced} />}
            {projectId === "fedmed" && <FedMedDiagram reduced={reduced} />}
            {projectId === "co2-predictor" && (
              <Co2PredictorDiagram uid={uid} reduced={reduced} inView={inView} />
            )}
          </div>

          <div className="pdi-copy-grid">
            <div>
              <h4>{stage.leftTitle}</h4>
              <p>{stage.leftDesc}</p>
            </div>
            <div>
              <h4>{stage.rightTitle}</h4>
              <p>{stage.rightDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PDI_CSS = `
.pdi-root{
  --pdi-noir:#0A0A0C;
  --pdi-paper:#101115;
  --pdi-raise:#181A20;
  --pdi-ivory:#F4F2ED;
  --pdi-stone:#B8B5AE;
  --pdi-muted:#85827A;
  --pdi-accent:#F97316;
  --pdi-line:rgba(244,242,237,0.11);
  --pdi-line-strong:rgba(244,242,237,0.22);
  --pdi-bracket:rgba(244,242,237,0.28);
  --pdi-sans:"Plus Jakarta Sans",ui-sans-serif,system-ui,sans-serif;
  --pdi-mono:"JetBrains Mono",ui-monospace,SFMono-Regular,monospace;
  position:relative;
  width:100%;
  flex:1;
  display:flex;
  flex-direction:column;
  padding:18px;
  background-color:var(--pdi-noir);
  background-image:repeating-linear-gradient(135deg,rgba(244,242,237,0.038) 0 1px,transparent 1px 10px);
}
@media (min-width:768px){
  .pdi-root{padding:22px}
}
.pdi-frame{
  position:relative;
  width:100%;
  flex:1;
  display:flex;
  flex-direction:column;
}
.pdi-c{
  position:absolute;
  width:12px;
  height:12px;
  border-color:var(--pdi-bracket);
  border-style:solid;
  border-width:0;
  pointer-events:none;
  transition:border-color .3s,transform .35s cubic-bezier(.2,.8,.2,1);
}
.pdi-c-tl{top:-6px;left:-6px;border-top-width:1.5px;border-left-width:1.5px}
.pdi-c-tr{top:-6px;right:-6px;border-top-width:1.5px;border-right-width:1.5px}
.pdi-c-bl{bottom:-6px;left:-6px;border-bottom-width:1.5px;border-left-width:1.5px}
.pdi-c-br{bottom:-6px;right:-6px;border-bottom-width:1.5px;border-right-width:1.5px}
.pdi-frame-hover:hover>.pdi-c{border-color:var(--pdi-accent)}
.pdi-frame-hover:hover>.pdi-c-tl{transform:translate(-3px,-3px)}
.pdi-frame-hover:hover>.pdi-c-tr{transform:translate(3px,-3px)}
.pdi-frame-hover:hover>.pdi-c-bl{transform:translate(-3px,3px)}
.pdi-frame-hover:hover>.pdi-c-br{transform:translate(3px,3px)}
.pdi-card{
  flex:1;
  background:linear-gradient(180deg,#14161B,#0E0F13);
  border:1px solid var(--pdi-line);
  padding:18px 20px;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  gap:14px;
}
.pdi-top-meta{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding-bottom:10px;
  border-bottom:1px solid var(--pdi-line);
  font-family:var(--pdi-mono);
  font-size:11px;
}
.pdi-label{color:var(--pdi-ivory);font-weight:500}
.pdi-sub{color:var(--pdi-accent);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pdi-stage{
  flex:1;
  display:flex;
  align-items:center;
  justify-content:center;
  min-height:220px;
}
.pdi-copy-grid{
  display:grid;
  grid-template-columns:1fr;
  gap:16px;
  padding-top:14px;
  border-top:1px solid var(--pdi-line);
  font-family:var(--pdi-sans);
}
@media (min-width:560px){
  .pdi-copy-grid{grid-template-columns:1fr 1fr;gap:22px}
}
.pdi-copy-grid h4{
  margin:0 0 4px 0;
  font-size:12.5px;
  font-weight:600;
  color:var(--pdi-ivory);
  letter-spacing:-0.01em;
}
.pdi-copy-grid p{
  margin:0;
  font-size:12px;
  line-height:1.55;
  color:var(--pdi-muted);
}
.pdi-svg{width:100%;height:auto;display:block;overflow:visible}
.pdi-flow{stroke:var(--pdi-line-strong);fill:none;stroke-width:1.25;transition:stroke .3s}
.pdi-flow-on{stroke:var(--pdi-accent)}
.pdi-dash{stroke-dasharray:3 4;animation:pdi-dash 1.2s linear infinite}
.pdi-pkt{fill:var(--pdi-accent)}
.pdi-node{fill:var(--pdi-raise);stroke:var(--pdi-line-strong);transition:stroke .3s}
.pdi-av{cursor:pointer;outline:none}
.pdi-av:focus-visible circle{stroke:var(--pdi-accent)}
.pdi-av-tip{opacity:0;transition:opacity .2s;pointer-events:none}
.pdi-av:hover .pdi-av-tip,.pdi-av:focus .pdi-av-tip{opacity:1}
.pdi-sheet{transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .7s}
.pdi-sheet-new{animation:pdi-sheet-in .7s cubic-bezier(.2,.8,.2,1) both}
.pdi-tool{cursor:pointer;outline:none;transition:transform .3s cubic-bezier(.2,.8,.2,1);transform-box:fill-box;transform-origin:center}
.pdi-tool:hover,.pdi-tool-on{transform:translateY(-2px)}
.pdi-tool-on rect.pdi-node,.pdi-tool:focus-visible rect.pdi-node{stroke:var(--pdi-accent)}
.pdi-chart{cursor:crosshair}
.pdi-line-draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.6s cubic-bezier(.4,.1,.2,1)}
[data-in="true"] .pdi-line-draw{stroke-dashoffset:0}
.pdi-glow{animation:pdi-pulse 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes pdi-dash{to{stroke-dashoffset:-14}}
@keyframes pdi-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(1.12)}}
@keyframes pdi-sheet-in{from{opacity:0;transform:translate(14px,-10px) rotate(4deg)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .pdi-dash,.pdi-glow,.pdi-sheet-new{animation:none}
  .pdi-line-draw{transition:none;stroke-dashoffset:0}
}
`;
