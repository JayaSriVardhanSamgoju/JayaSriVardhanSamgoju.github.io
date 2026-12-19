import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Deterministic 1-row (<= 5 nodes) or 2-row (> 5 nodes) SVG pipeline layout.
 * No physics, no external charting libraries.
 */
function computeLayout(nodes) {
  const count = nodes.length;
  const W = 640;
  const H = 400;
  const padX = 56;
  const boxW = count <= 4 ? 124 : 108;
  const boxH = 44;

  const positions = {};

  if (count <= 5) {
    const usableW = W - padX * 2 - boxW;
    const step = count > 1 ? usableW / (count - 1) : 0;
    const cy = H / 2 - 14;
    nodes.forEach((node, i) => {
      positions[node.id] = {
        x: padX + step * i + boxW / 2,
        y: cy,
        w: boxW,
        h: boxH,
      };
    });
  } else {
    const topCount = Math.ceil(count / 2);
    const botCount = count - topCount;
    const topY = 122;
    const botY = 250;
    const usableTop = W - padX * 2 - boxW;
    const stepTop = topCount > 1 ? usableTop / (topCount - 1) : 0;

    nodes.slice(0, topCount).forEach((node, i) => {
      positions[node.id] = {
        x: padX + stepTop * i + boxW / 2,
        y: topY,
        w: boxW,
        h: boxH,
      };
    });

    // Snake bottom row right-to-left for natural flow
    const usableBot = W - padX * 2 - boxW;
    const stepBot = botCount > 1 ? usableBot / (botCount - 1) : 0;
    nodes.slice(topCount).forEach((node, i) => {
      const idx = botCount - 1 - i;
      positions[node.id] = {
        x: padX + stepBot * idx + boxW / 2,
        y: botY,
        w: boxW,
        h: boxH,
      };
    });
  }

  return { W, H, positions };
}

function buildEdgePath(from, to) {
  if (!from || !to) return '';
  const sameRow = Math.abs(from.y - to.y) < 10;

  if (sameRow) {
    const goingRight = to.x >= from.x;
    const x1 = goingRight ? from.x + from.w / 2 : from.x - from.w / 2;
    const x2 = goingRight ? to.x - to.w / 2 : to.x + to.w / 2;
    return `M ${x1} ${from.y} L ${x2} ${to.y}`;
  }

  // Vertical / curved connector between rows
  const y1 = from.y + from.h / 2;
  const y2 = to.y - to.h / 2;
  const midY = (y1 + y2) / 2;
  return `M ${from.x} ${y1} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${y2}`;
}

const FlowGraph = ({ flow, active, id, title }) => {
  const prefersReduced = useReducedMotion();

  const layout = useMemo(() => {
    if (!flow || !Array.isArray(flow.nodes) || flow.nodes.length === 0) return null;
    return computeLayout(flow.nodes);
  }, [flow]);

  if (!layout || !flow) return null;

  const { W, H, positions } = layout;

  return (
    <motion.div
      id={id}
      className={`flow-overlay ${active ? 'is-active' : ''}`}
      initial={false}
      animate={
        prefersReduced
          ? { opacity: active ? 1 : 0 }
          : {
              opacity: active ? 1 : 0,
              clipPath: active ? 'inset(0% 0% 0% 0%)' : 'inset(6% 0% 0% 0%)',
            }
      }
      transition={{ duration: prefersReduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: active ? 'auto' : 'none' }}
      role="region"
      aria-label={`${title} pipeline flow diagram`}
      aria-hidden={!active}
    >
      <div className="flow-overlay-header">
        <span className="flow-overlay-kicker">PIPELINE ARCHITECTURE</span>
        <span className="flow-overlay-title">{title}</span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="flow-svg"
        role="img"
        aria-label={flow.caption || `${title} pipeline`}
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
            <path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#FF7F50" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Subtle baseline grid */}
        <g opacity="0.16">
          {[80, 160, 240, 320].map((y) => (
            <line key={y} x1="24" y1={y} x2={W - 24} y2={y} stroke="#7E9A84" strokeWidth="0.75" strokeDasharray="3 6" />
          ))}
        </g>

        {/* Edges */}
        {flow.edges.map(([fromId, toId], i) => {
          const d = buildEdgePath(positions[fromId], positions[toId]);
          if (!d) return null;
          return (
            <motion.path
              key={`${fromId}-${toId}-${i}`}
              d={d}
              fill="none"
              stroke="#FF7F50"
              strokeWidth="1.6"
              strokeLinecap="round"
              markerEnd={`url(#${id}-arrow)`}
              initial={false}
              animate={{ pathLength: active ? 1 : 0, opacity: active ? 0.95 : 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      pathLength: { duration: 0.6, delay: active ? 0.1 + i * 0.05 : 0, ease: [0.16, 1, 0.3, 1] },
                      opacity: { duration: 0.2 },
                    }
              }
            />
          );
        })}

        {/* Nodes */}
        {flow.nodes.map((node, i) => {
          const pos = positions[node.id];
          if (!pos) return null;
          const lines = String(node.label).split('\n');
          return (
            <motion.g
              key={node.id}
              initial={false}
              animate={
                prefersReduced
                  ? { opacity: active ? 1 : 0 }
                  : { opacity: active ? 1 : 0, scale: active ? 1 : 0.92 }
              }
              style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.3, delay: active ? 0.08 + i * 0.04 : 0, ease: [0.16, 1, 0.3, 1] }
              }
            >
              <rect
                x={pos.x - pos.w / 2}
                y={pos.y - pos.h / 2}
                width={pos.w}
                height={pos.h}
                rx="8"
                fill="#15251D"
                stroke="#3A5443"
                strokeWidth="1.2"
              />
              <rect
                x={pos.x - pos.w / 2}
                y={pos.y - pos.h / 2}
                width={pos.w}
                height="2"
                rx="1"
                fill="#FF7F50"
                opacity="0.7"
              />
              <text
                x={pos.x}
                y={pos.y + (lines.length > 1 ? -4 : 4)}
                textAnchor="middle"
                fill="#F3EADB"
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
