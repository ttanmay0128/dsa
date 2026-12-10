import type { CSSProperties } from 'react'
import type { Edge, GraphDef } from '../data/graphs'

type Props = {
  graph: GraphDef
  directed?: boolean
  visited?: string[]
  current?: string | null
  activeEdge?: [string, string] | null
  activeEdges?: [string, string][]
  highlightNodes?: string[]
  dimNodes?: string[]
  highlightEdges?: [string, string][]
  backtrackTo?: string | null
  onNodeClick?: (id: string) => void
  onEdgeClick?: (edge: Edge) => void
  animateIn?: boolean
  radius?: number
  className?: string
  nodeLabels?: Record<string, string>
  nodeColors?: Record<string, string>
  edgeColors?: Record<string, string>
  removedNodes?: string[]
  treeEdges?: [string, string][]
  fadedEdges?: [string, string][]
}

const same = (e: [string, string], a: string, b: string) =>
  (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a)

const keyOf = (a: string, b: string) => [a, b].sort().join('|')

export default function GraphView({
  graph,
  directed = false,
  visited = [],
  current = null,
  activeEdge = null,
  activeEdges = [],
  highlightNodes = [],
  dimNodes = [],
  highlightEdges = [],
  backtrackTo = null,
  onNodeClick,
  onEdgeClick,
  animateIn = false,
  radius = 4.6,
  className = '',
  nodeLabels,
  nodeColors,
  edgeColors,
  removedNodes = [],
  treeEdges = [],
  fadedEdges = [],
}: Props) {
  const pos = (id: string) => graph.nodes.find((n) => n.id === id)!
  const uid = Math.random().toString(36).slice(2, 8)

  return (
    <svg
      viewBox="0 0 100 100"
      className={`graph-svg ${className}`}
      role="img"
      aria-label="Graph diagram"
    >
      <defs>
        <linearGradient id={`edge-${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="55%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id={`edge-hot-${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#a5f3fc" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
        <radialGradient id={`node-${uid}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0b1224" />
        </radialGradient>
        <filter id={`glow-${uid}`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <marker
          id={`arrow-${uid}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#7dd3fc" />
        </marker>
        <marker
          id={`arrow-hot-${uid}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#e0f2fe" />
        </marker>
      </defs>

      {graph.edges.map((edge, i) => {
        const a = pos(edge.a)
        const b = pos(edge.b)
        const isActive =
          (activeEdge && same(activeEdge, edge.a, edge.b)) ||
          activeEdges.some((e) => same(e, edge.a, edge.b))
        const isHighlight = highlightEdges.some((e) => same(e, edge.a, edge.b))
        const tint = edgeColors?.[keyOf(edge.a, edge.b)]
        const isGone = removedNodes.includes(edge.a) || removedNodes.includes(edge.b)
        const isTree = treeEdges.some((e) => same(e, edge.a, edge.b))
        const isFaded = fadedEdges.some((e) => same(e, edge.a, edge.b))
        const dx = b.x - a.x
        const dy = b.y - a.y
        const len = Math.hypot(dx, dy) || 1
        const ux = dx / len
        const uy = dy / len
        const shorten = radius + (directed ? 2.4 : 0.6)
        const x1 = a.x + ux * shorten
        const y1 = a.y + uy * shorten
        const x2 = b.x - ux * shorten
        const y2 = b.y - uy * shorten

        let d = `M ${x1} ${y1} L ${x2} ${y2}`
        if (edge.offset) {
          const mx = (x1 + x2) / 2
          const my = (y1 + y2) / 2
          const cx = mx + -uy * edge.offset
          const cy = my + ux * edge.offset
          d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
        }

        const clickable = Boolean(onEdgeClick)

        return (
          <path
            key={`${edge.a}-${edge.b}-${i}`}
            d={d}
            fill="none"
            className={`edge ${isActive ? 'edge-active' : ''} ${isHighlight ? 'edge-highlight' : ''} ${isTree ? 'edge-tree' : ''} ${isFaded ? 'edge-faded' : ''} ${isGone ? 'edge-removed' : ''} ${clickable ? 'edge-clickable' : ''} ${animateIn ? 'edge-enter' : ''}`}
            stroke={tint ?? (isActive || isHighlight ? `url(#edge-hot-${uid})` : `url(#edge-${uid})`)}
            markerEnd={
              directed ? `url(#${isActive || isHighlight ? 'arrow-hot' : 'arrow'}-${uid})` : undefined
            }
            onClick={clickable ? () => onEdgeClick!(edge) : undefined}
            style={
              animateIn
                ? ({ animationDelay: `${Math.min(i * 110, 1200)}ms` } as CSSProperties)
                : undefined
            }
          />
        )
      })}

      {graph.nodes.map((node, i) => {
        const isCurrent = current === node.id
        const isVisited = visited.includes(node.id)
        const isHighlight = highlightNodes.includes(node.id)
        const isDim = dimNodes.length > 0 && dimNodes.includes(node.id)
        const isBacktrack = backtrackTo === node.id
        const tint = nodeColors?.[node.id]
        const isGone = removedNodes.includes(node.id)
        const classes = [
          'node',
          isVisited && 'node-visited',
          isCurrent && 'node-current',
          isHighlight && 'node-highlight',
          isDim && 'node-dim',
          isBacktrack && 'node-backtrack',
          tint && 'node-tinted',
          isGone && 'node-removed',
          onNodeClick && 'node-clickable',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <g
            key={node.id}
            className={`${classes} ${animateIn ? 'node-enter' : ''}`}
            style={
              animateIn
                ? ({ animationDelay: `${Math.min(400 + i * 120, 1800)}ms` } as CSSProperties)
                : undefined
            }
            onClick={onNodeClick ? () => onNodeClick(node.id) : undefined}
            role={onNodeClick ? 'button' : undefined}
            tabIndex={onNodeClick ? 0 : undefined}
            onKeyDown={
              onNodeClick
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onNodeClick(node.id)
                    }
                  }
                : undefined
            }
          >
            <circle className="node-halo" cx={node.x} cy={node.y} r={radius + 3.4} />
            <circle
              className="node-body"
              cx={node.x}
              cy={node.y}
              r={radius}
              fill={tint ?? `url(#node-${uid})`}
              stroke={tint ?? undefined}
              style={tint ? { filter: `drop-shadow(0 0 3.5px ${tint})` } : undefined}
            />
            <text className="node-label" x={node.x} y={node.y + 1.35} textAnchor="middle">
              {nodeLabels?.[node.id] ?? node.id}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
