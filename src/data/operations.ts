import type { GraphDef } from './graphs'

/* ------------------------------ shared helpers ----------------------------- */

export const COMPONENT_COLORS = ['#22d3ee', '#a855f7', '#34d399', '#fbbf24']

export const edgeKey = (a: string, b: string) => [a, b].sort().join('|')

/** Connected components of a graph after one vertex is deleted. */
export function componentsAfterRemoval(graph: GraphDef, removed: string): string[][] {
  const adj: Record<string, string[]> = {}
  for (const n of graph.nodes) adj[n.id] = []
  for (const e of graph.edges) {
    if (e.a === removed || e.b === removed) continue
    adj[e.a].push(e.b)
    adj[e.b].push(e.a)
  }

  const seen = new Set<string>([removed])
  const out: string[][] = []
  for (const n of graph.nodes) {
    if (seen.has(n.id)) continue
    const comp: string[] = []
    const queue = [n.id]
    seen.add(n.id)
    while (queue.length > 0) {
      const v = queue.shift()!
      comp.push(v)
      for (const w of adj[v]) {
        if (!seen.has(w)) {
          seen.add(w)
          queue.push(w)
        }
      }
    }
    out.push(comp)
  }
  return out
}

export function isArticulation(graph: GraphDef, id: string) {
  return componentsAfterRemoval(graph, id).length > 1
}

export type SubsetReport = {
  connected: boolean
  cycles: number
  count: number
  vertices: number
}

/** Analyse an edge subset with union-find: connectivity, cycles, edge count. */
export function analyseSubset(graph: GraphDef, edges: [string, string][]): SubsetReport {
  const parent: Record<string, string> = {}
  graph.nodes.forEach((n) => {
    parent[n.id] = n.id
  })
  const find = (x: string): string => {
    if (parent[x] !== x) parent[x] = find(parent[x])
    return parent[x]
  }

  let cycles = 0
  for (const [a, b] of edges) {
    const ra = find(a)
    const rb = find(b)
    if (ra === rb) cycles += 1
    else parent[ra] = rb
  }
  const roots = new Set(graph.nodes.map((n) => find(n.id)))
  return { connected: roots.size === 1, cycles, count: edges.length, vertices: graph.nodes.length }
}

/* --------------------------- 1. connected components ----------------------- */

export const componentGraph: GraphDef = {
  nodes: [
    { id: 'A', x: 11, y: 15 },
    { id: 'B', x: 33, y: 14 },
    { id: 'C', x: 25, y: 37 },
    { id: 'D', x: 8, y: 46 },
    { id: 'E', x: 66, y: 13 },
    { id: 'F', x: 89, y: 28 },
    { id: 'G', x: 69, y: 44 },
    { id: 'H', x: 34, y: 70 },
    { id: 'I', x: 61, y: 85 },
  ],
  edges: [
    { a: 'A', b: 'B' },
    { a: 'B', b: 'C' },
    { a: 'C', b: 'A' },
    { a: 'C', b: 'D' },
    { a: 'E', b: 'F' },
    { a: 'F', b: 'G' },
    { a: 'G', b: 'E' },
    { a: 'H', b: 'I' },
  ],
  adjacency: {
    A: ['B', 'C'],
    B: ['A', 'C'],
    C: ['A', 'B', 'D'],
    D: ['C'],
    E: ['F', 'G'],
    F: ['E', 'G'],
    G: ['E', 'F'],
    H: ['I'],
    I: ['H'],
  },
}

export type ComponentStep = {
  current: string
  visited: string[]
  activeEdge: [string, string] | null
  assignment: Record<string, number>
  count: number
  started: boolean
  note: string
}

/** DFS that restarts from every unvisited vertex, one component at a time. */
export function buildComponentSteps(): ComponentStep[] {
  const graph = componentGraph
  const adj = graph.adjacency!
  const visited: string[] = []
  const assignment: Record<string, number> = {}
  const seen = new Set<string>()
  const steps: ComponentStep[] = []
  let count = 0

  const dfs = (v: string, from: string | null) => {
    seen.add(v)
    visited.push(v)
    assignment[v] = count
    steps.push({
      current: v,
      visited: [...visited],
      activeEdge: from ? [from, v] : null,
      assignment: { ...assignment },
      count,
      started: from === null,
      note:
        from === null
          ? `New DFS call from ${v}. ${v} is still unvisited, so a new component starts.`
          : `${from} → ${v}. ${v} is unvisited, so DFS pulls it into the same component.`,
    })
    for (const w of adj[v]) {
      if (!seen.has(w)) dfs(w, v)
    }
  }

  for (const n of graph.nodes) {
    if (!seen.has(n.id)) {
      count += 1
      dfs(n.id, null)
    }
  }

  steps.push({
    current: '',
    visited: [...visited],
    activeEdge: null,
    assignment: { ...assignment },
    count,
    started: false,
    note: `Every vertex is visited. The loop made ${count} DFS calls, so the graph has ${count} connected components.`,
  })
  return steps
}

/* ------------------------------ 2. spanning trees -------------------------- */

export const spanningGraph: GraphDef = {
  nodes: [
    { id: 'A', x: 50, y: 10 },
    { id: 'B', x: 17, y: 34 },
    { id: 'C', x: 83, y: 34 },
    { id: 'D', x: 25, y: 70 },
    { id: 'E', x: 75, y: 70 },
    { id: 'F', x: 50, y: 92 },
  ],
  edges: [
    { a: 'A', b: 'B' },
    { a: 'A', b: 'C' },
    { a: 'B', b: 'C' },
    { a: 'B', b: 'D' },
    { a: 'C', b: 'E' },
    { a: 'D', b: 'E' },
    { a: 'D', b: 'F' },
    { a: 'E', b: 'F' },
  ],
}

export type TreeStep = {
  title: string
  kept: [string, string][]
  dropped: [string, string][]
  phase: 'start' | 'build' | 'trim' | 'done'
  note: string
}

export const TREE_STEPS: TreeStep[] = [
  {
    title: 'The original graph',
    kept: [],
    dropped: [],
    phase: 'start',
    note: '6 vertices and 8 edges. There are more edges than a tree needs, so the graph holds cycles.',
  },
  {
    title: 'Keep A–B',
    kept: [['A', 'B']],
    dropped: [],
    phase: 'build',
    note: 'Keep A–B. B is new, so this edge cannot make a cycle.',
  },
  {
    title: 'Keep A–C',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
    ],
    dropped: [],
    phase: 'build',
    note: 'Keep A–C. A is already in the tree and C is new. Still no cycle.',
  },
  {
    title: 'Keep B–D',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
    ],
    dropped: [],
    phase: 'build',
    note: 'Keep B–D. D is new, so the tree grows by one vertex and one edge.',
  },
  {
    title: 'Keep C–E',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['C', 'E'],
    ],
    dropped: [],
    phase: 'build',
    note: 'Keep C–E. E is new. The tree now reaches 5 of the 6 vertices.',
  },
  {
    title: 'Keep D–F',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['C', 'E'],
      ['D', 'F'],
    ],
    dropped: [],
    phase: 'build',
    note: 'Keep D–F. All 6 vertices are joined by 5 edges with no cycle. This is a spanning tree.',
  },
  {
    title: 'Drop B–C',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['C', 'E'],
      ['D', 'F'],
    ],
    dropped: [['B', 'C']],
    phase: 'trim',
    note: 'B–C would close the cycle A–B–C–A. A tree has no cycles, so remove it.',
  },
  {
    title: 'Drop D–E',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['C', 'E'],
      ['D', 'F'],
    ],
    dropped: [
      ['B', 'C'],
      ['D', 'E'],
    ],
    phase: 'trim',
    note: 'D–E would close B–D–E–C–A–B. Remove it.',
  },
  {
    title: 'Drop E–F',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['C', 'E'],
      ['D', 'F'],
    ],
    dropped: [
      ['B', 'C'],
      ['D', 'E'],
      ['E', 'F'],
    ],
    phase: 'trim',
    note: 'E–F would close the long cycle through C, A, B, D and F. Remove it.',
  },
  {
    title: 'A spanning tree',
    kept: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['C', 'E'],
      ['D', 'F'],
    ],
    dropped: [
      ['B', 'C'],
      ['D', 'E'],
      ['E', 'F'],
    ],
    phase: 'done',
    note: '5 edges, 6 vertices, no cycle and every vertex connected. In general: n − 1 edges for n vertices.',
  },
]

/* -------------------- 4-vertex spanning tree playground -------------------- */

export const fourVertexGraph: GraphDef = {
  nodes: [
    { id: 'A', x: 24, y: 24 },
    { id: 'B', x: 76, y: 24 },
    { id: 'C', x: 76, y: 76 },
    { id: 'D', x: 24, y: 76 },
  ],
  edges: [
    { a: 'A', b: 'B' },
    { a: 'B', b: 'C' },
    { a: 'C', b: 'D' },
    { a: 'D', b: 'A' },
    { a: 'A', b: 'C' },
  ],
}

export const FOUR_CANDIDATES: [string, string][] = [
  ['A', 'B'],
  ['B', 'C'],
  ['C', 'D'],
  ['D', 'A'],
  ['A', 'C'],
]

/* -------------- 3. biconnected components & articulation points ------------ */

/** Two blocks joined at C, so C is the only articulation point. */
export const articulationGraph: GraphDef = {
  nodes: [
    { id: 'A', x: 11, y: 24 },
    { id: 'B', x: 11, y: 76 },
    { id: 'C', x: 44, y: 50 },
    { id: 'D', x: 84, y: 24 },
    { id: 'E', x: 88, y: 76 },
    { id: 'F', x: 54, y: 90 },
  ],
  edges: [
    { a: 'A', b: 'B' },
    { a: 'A', b: 'C' },
    { a: 'B', b: 'C' },
    { a: 'C', b: 'D' },
    { a: 'D', b: 'E' },
    { a: 'E', b: 'F' },
    { a: 'F', b: 'C' },
  ],
}

/** A 4-cycle: connected, and no vertex is critical. */
export const biconnectedGraph: GraphDef = {
  nodes: [
    { id: 'A', x: 20, y: 26 },
    { id: 'B', x: 80, y: 26 },
    { id: 'C', x: 80, y: 76 },
    { id: 'D', x: 20, y: 76 },
  ],
  edges: [
    { a: 'A', b: 'B' },
    { a: 'B', b: 'C' },
    { a: 'C', b: 'D' },
    { a: 'D', b: 'A' },
  ],
}

/** Connected, but C is an articulation point. */
export const connectedOnlyGraph: GraphDef = {
  nodes: [
    { id: 'A', x: 14, y: 26 },
    { id: 'B', x: 14, y: 74 },
    { id: 'C', x: 44, y: 50 },
    { id: 'D', x: 82, y: 26 },
    { id: 'E', x: 82, y: 74 },
  ],
  edges: [
    { a: 'A', b: 'B' },
    { a: 'B', b: 'C' },
    { a: 'C', b: 'A' },
    { a: 'C', b: 'D' },
    { a: 'D', b: 'E' },
    { a: 'E', b: 'C' },
  ],
}
