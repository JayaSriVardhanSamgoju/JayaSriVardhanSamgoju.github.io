import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { useMotion } from '../hooks/useMotion';
import type { FlowGraphData, FlowNode } from '../data/portfolioData';

interface NodePos {
  x: number;
  y: number;
  w: number;
  h: number;
}

function computeLayout(nodes: FlowNode[]) {
  const count = nodes.length;
  const W = 640;
  const H = 360;
  const padX = 52;
  const boxW = count <= 4 ? 124 : 112;
  const boxH = 44;
  const positions: Record<string, NodePos> = {};

  if (count <= 5) {
    const usableW = W - padX * 2 - boxW;
    const step = count > 1 ? usableW / (count - 1) : 0;
    const cy = H / 2 - 10;
    nodes.forEach((node, i) => {
      positions[node.id] = { x: padX + step * i + boxW / 2, y: cy, w: boxW, h: boxH };
    });
  } else {
    const topCount = Math.ceil(count / 2);
    const botCount = count - topCount;
    const topY = 112;
    const botY = 236;
    const stepTop = topCount > 1 ? (W - padX * 2 - boxW) / (topCount - 1) : 0;
    nodes.slice(0, topCount).forEach((node, i) => {
      positions[node.id] = { x: padX + stepTop * i + boxW / 2, y: topY, w: boxW, h: boxH };
    });
    const stepBot = botCount > 1 ? (W - padX * 2 - boxW) / (botCount - 1) : 0;
    nodes.slice(topCount).forEach((node, i) => {
      const idx = botCount - 1 - i;
      positions[node.id] = { x: padX + stepBot * idx + boxW / 2, y: botY, w: boxW, h: boxH };
    });
  }

  return { W, H, positions };
}

function buildEdgePath(from?: NodePos, to?: NodePos): string {
  if (!from || !to) return '';
  if (Math.abs(from.y - to.y) < 10) {
    const right = to.x >= from.x;
    return `M ${right ? from.x + from.w / 2 : from.x - from.w / 2} ${from.y} L ${
      right ? to.x - to.w / 2 : to.x + to.w / 2
    } ${to.y}`;
  }
  const y1 = from.y + from.h / 2;
  const y2 = to.y - to.h / 2;
  const midY = (y1 + y2) / 2;
  return `M ${from.x} ${y1} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${y2}`;
}

interface FlowGraphProps {
  flow: FlowGraphData;
  active: boolean;
  id: string;
  title: string;
  inline?: boolean;
}

const FlowGraph: React.FC<FlowGraphProps> = ({ flow, active, id, title, inline = false }) => {
  const { reduced } = useMotion();
  const layout = useMemo(() => computeLayout(flow.nodes), [flow.nodes]);
  const { W, H, positions } = layout;

  return (
    <motion.div
      id={id}
      className={inline ? 'flow-inline' : `flow-overlay ${active ? 'is-active' : ''}`}
      initial={false}
      animate={
        inline
          ? { opacity: 1 }
          : reduced
            ? { opacity: active ? 1 : 0 }
            : {
                opacity: active ? 1 : 0,
                clipPath: active ? 'inset(0% 0% 0% 0%)' : 'inset(6% 0% 0% 0%)',
              }
      }
      transition={{ duration: reduced || inline ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      style={inline ? undefined : { pointerEvents: active ? 'auto' : 'none' }}
      role="region"
      aria-label={`${title} pipeline architecture`}
      aria-hidden={!inline && !active}
    >
      {!inline && (
        <div className="flow-overlay-header">
          <span className="flow-overlay-kicker">Pipeline architecture</span>
          <span className="flow-overlay-title">{title}</span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="flow-svg"
        role="img"
        aria-label={flow.caption}
      >
        <defs>
          <marker
            id={`${id}-arrow`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 1 1 L 7 4 L 1 7"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        <g opacity="0.16">
          {[76, 152, 228, 304].map((y) => (
            <line
              key={y}
              x1="24"
              y1={y}
              x2={W - 24}
              y2={y}
              stroke="var(--panel-ink-2)"
              strokeWidth="0.75"
              strokeDasharray="3 6"
            />
          ))}
        </g>

        {flow.edges.map(([fromId, toId], i) => {
          const d = buildEdgePath(positions[fromId], positions[toId]);
          if (!d) return null;
          return (
            <motion.path
              key={`${fromId}-${toId}-${i}`}
              d={d}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinecap="round"
              markerEnd={`url(#${id}-arrow)`}
              initial={false}
              animate={{ pathLength: active || inline ? 1 : 0, opacity: active || inline ? 0.95 : 0 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      pathLength: {
                        duration: 0.55,
                        delay: active || inline ? 0.08 + i * 0.04 : 0,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }
              }
            />
          );
        })}

        {flow.nodes.map((node, i) => {
          const pos = positions[node.id];
          if (!pos) return null;
          const lines = node.label.split('\n');
          return (
            <motion.g
              key={node.id}
              initial={false}
              animate={
                reduced
                  ? { opacity: active || inline ? 1 : 0 }
                  : { opacity: active || inline ? 1 : 0, scale: active || inline ? 1 : 0.94 }
              }
              style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      duration: 0.28,
                      delay: active || inline ? 0.06 + i * 0.04 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <rect
                x={pos.x - pos.w / 2}
                y={pos.y - pos.h / 2}
                width={pos.w}
                height={pos.h}
                rx="8"
                fill="var(--panel-node)"
                stroke="var(--panel-line)"
                strokeWidth="1.2"
              />
              <rect
                x={pos.x - pos.w / 2}
                y={pos.y - pos.h / 2}
                width={pos.w}
                height="2"
                rx="1"
                fill="var(--accent)"
                opacity="0.9"
              />
              <text
                x={pos.x}
                y={pos.y + (lines.length > 1 ? -4 : 4)}
                textAnchor="middle"
                fill="var(--panel-ink)"
                fontFamily="var(--font-mono)"
                fontSize="12"
                fontWeight="500"
              >
                {lines.map((line, li) => (
                  <tspan key={li} x={pos.x} dy={li === 0 ? 0 : 14}>
                    {line}
                  </tspan>
                ))}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {flow.caption && <p className="flow-overlay-caption">{flow.caption}</p>}
    </motion.div>
  );
};

export default FlowGraph;
