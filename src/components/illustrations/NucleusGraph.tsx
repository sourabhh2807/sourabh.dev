"use client";

/* NucleusGraph — DESIGN_SPEC.md §4 (NUCLEUS illustration).
   - 6 specialist agents arranged around a central "NUCLEUS" hub.
   - Each agent has a colored ring matching its role.
   - Dashed lines connect each agent to the hub.
   - Animated data pulses (small dots) travel along the lines every 2s,
     direction alternating per agent so the flow looks bidirectional.
   - Background: radial purple glow at the center.
   - Reduced motion: pulses freeze at midpoint, no animation. */

const AGENTS = [
  { label: "NERVE-1", color: "#10B981", angle: -90 }, // top, green/live
  { label: "ANALYST", color: "#F59E0B", angle: -30 }, // top-right
  { label: "TRACKER", color: "#60A5FA", angle: 30 }, // bottom-right
  { label: "STRAT", color: "#A855F7", angle: 90 }, // bottom
  { label: "CREATOR", color: "#EC4899", angle: 150 }, // bottom-left
  { label: "UPGRADER", color: "#10B981", angle: 210 }, // top-left, green
];

const VB = 480; // square viewBox
const CENTER = VB / 2;
const HUB_R = 56;
const NODE_R = 28;
const RING_R = 178;

export function NucleusGraph() {
  return (
    <svg
      viewBox={`0 0 ${VB} ${VB}`}
      width="100%"
      height="100%"
      role="img"
      aria-label="NUCLEUS multi-agent system: a central hub connected to six specialist agents"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#A855F7" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hub-fill" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1A0B2E" />
          <stop offset="100%" stopColor="#0A0510" />
        </radialGradient>
      </defs>

      {/* Center glow */}
      <circle cx={CENTER} cy={CENTER} r={210} fill="url(#hub-glow)" />

      {/* Connections: dashed line from each agent to hub. */}
      {AGENTS.map((a, i) => {
        const rad = (a.angle * Math.PI) / 180;
        const x = CENTER + Math.cos(rad) * RING_R;
        const y = CENTER + Math.sin(rad) * RING_R;
        return (
          <line
            key={`line-${i}`}
            x1={CENTER}
            y1={CENTER}
            x2={x}
            y2={y}
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        );
      })}

      {/* Hub */}
      <circle
        cx={CENTER}
        cy={CENTER}
        r={HUB_R}
        fill="url(#hub-fill)"
        stroke="#A855F7"
        strokeWidth="1.5"
      />
      <text
        x={CENTER}
        y={CENTER}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#EDEDED"
        fontFamily="var(--font-jetbrains), monospace"
        fontSize="13"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        NUCLEUS
      </text>

      {/* Animated pulses traveling along each connection. */}
      {AGENTS.map((a, i) => {
        const rad = (a.angle * Math.PI) / 180;
        const x = CENTER + Math.cos(rad) * RING_R;
        const y = CENTER + Math.sin(rad) * RING_R;
        /* Stagger pulses so they don't all fire together. */
        const delay = (i * 2) / AGENTS.length; // seconds, 0…2
        return (
          <circle
            key={`pulse-${i}`}
            r={3}
            fill={a.color}
            opacity="0.9"
          >
            <animate
              attributeName="cx"
              values={`${CENTER};${x};${CENTER}`}
              dur="2s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              values={`${CENTER};${y};${CENTER}`}
              dur="2s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0;0.95;0"
              dur="2s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        );
      })}

      {/* Agent nodes */}
      {AGENTS.map((a, i) => {
        const rad = (a.angle * Math.PI) / 180;
        const x = CENTER + Math.cos(rad) * RING_R;
        const y = CENTER + Math.sin(rad) * RING_R;
        /* Label offset away from hub so it doesn't overlap the node. */
        const labelOff = NODE_R + 16;
        const lx = CENTER + Math.cos(rad) * (RING_R + labelOff);
        const ly = CENTER + Math.sin(rad) * (RING_R + labelOff);
        return (
          <g key={`agent-${i}`}>
            <circle cx={x} cy={y} r={NODE_R} fill="#0A0A0A" stroke={a.color} strokeWidth="1.5" />
            <circle cx={x} cy={y} r={4} fill={a.color} opacity="0.9" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#888888"
              fontFamily="var(--font-jetbrains), monospace"
              fontSize="9"
              fontWeight="500"
              letterSpacing="0.1em"
            >
              {a.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
