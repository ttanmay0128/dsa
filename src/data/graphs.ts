export type NodePos = { id: string; x: number; y: number }
export type Edge = { a: string; b: string; offset?: number; dashed?: boolean }

export type GraphDef = {
  nodes: NodePos[]
  edges: Edge[]
  directed?: boolean
  adjacency?: Record<string, string[]>
}

/* ---------- Sample graph used for traversal (matches the reference example) ---------- */
export const traversalGraph: GraphDef = {
  nodes: [
    { id: 'V1', x: 50, y: 12 },
    { id: 'V2', x: 28, y: 32 },
    { id: 'V3', x: 72, y: 32 },
    { id: 'V4', x: 14, y: 60 },
    { id: 'V5', x: 38, y: 60 },
    { id: 'V6', x: 62, y: 60 },
    { id: 'V7', x: 86, y: 60 },
    { id: 'V8', x: 50, y: 87 },
  ],
  edges: [
    { a: 'V1', b: 'V2' },
    { a: 'V1', b: 'V3' },
    { a: 'V2', b: 'V4' },
    { a: 'V2', b: 'V5' },
    { a: 'V3', b: 'V6' },
    { a: 'V3', b: 'V7' },
    { a: 'V4', b: 'V8' },
    { a: 'V5', b: 'V8' },
    { a: 'V6', b: 'V8' },
    { a: 'V7', b: 'V8' },
  ],
  adjacency: {
    V1: ['V2', 'V3'],
    V2: ['V1', 'V4', 'V5'],
    V3: ['V1', 'V6', 'V7'],
    V4: ['V2', 'V8'],
    V5: ['V2', 'V8'],
    V6: ['V3', 'V8'],
    V7: ['V3', 'V8'],
    V8: ['V4', 'V5', 'V6', 'V7'],
  },
}

/* ---------- Step model ---------- */
export type Step = {
  current: string
  visited: string[]
  activeEdge: [string, string] | null
  activeEdges?: [string, string][]
  backtrackTo?: string | null
  queue?: string[]
  stack?: string[]
  newlyQueued?: string[]
  note: string
}

/** Depth First Search with an explicit recursion stack, in adjacency-list order. */
export function buildDfsSteps(graph: GraphDef, start = 'V1'): Step[] {
  const adj = graph.adjacency!
  const visited: string[] = []
  const seen = new Set<string>()
  const stack: string[] = []
  const steps: Step[] = []

  const visit = (v: string, from: string | null) => {
    seen.add(v)
    visited.push(v)
    stack.push(v)
    steps.push({
      current: v,
      visited: [...visited],
      activeEdge: from ? [from, v] : null,
      stack: [...stack],
      note: from
        ? `Go from ${from} to ${v}. ${v} was unvisited, so visit it.`
        : `Start at ${v}. Mark ${v} as visited.`,
    })

    for (const w of adj[v]) {
      if (!seen.has(w)) visit(w, v)
    }

    stack.pop()
    if (stack.length > 0) {
      steps.push({
        current: v,
        visited: [...visited],
        activeEdge: null,
        backtrackTo: stack[stack.length - 1],
        stack: [...stack],
        note: `All neighbours of ${v} are visited. Backtrack to ${stack[stack.length - 1]}.`,
      })
    }
  }

  visit(start, null)
  steps.push({
    current: start,
    visited: [...visited],
    activeEdge: null,
    backtrackTo: null,
    stack: [],
    note: 'The stack is empty. DFS is complete.',
  })
  return steps
}

/** Breadth First Search using a FIFO queue. */
export function buildBfsSteps(graph: GraphDef, start = 'V1'): Step[] {
  const adj = graph.adjacency!
  const queue: string[] = [start]
  const seen = new Set<string>([start])
  const visited: string[] = []
  const steps: Step[] = []

  while (queue.length > 0) {
    const v = queue.shift()!
    visited.push(v)
    const discovered: string[] = []
    const edges: [string, string][] = []
    for (const w of adj[v]) {
      if (!seen.has(w)) {
        seen.add(w)
        queue.push(w)
        discovered.push(w)
        edges.push([v, w])
      }
    }
    steps.push({
      current: v,
      visited: [...visited],
      activeEdge: null,
      activeEdges: edges,
      queue: [...queue],
      newlyQueued: discovered,
      note:
        discovered.length > 0
          ? `Visit ${v}. Enqueue its unvisited neighbours: ${discovered.join(', ')}.`
          : `Visit ${v}. All its neighbours are already discovered, so the queue stays the same.`,
    })
  }
  steps.push({
    current: start,
    visited: [...visited],
    activeEdge: null,
    activeEdges: [],
    queue: [],
    newlyQueued: [],
    note: 'The queue is empty. BFS is complete.',
  })
  return steps
}

/* ---------- Small diagrams used in the terminology section ---------- */
export const smallGraphs = {
  adjacent: {
    nodes: [
      { id: 'A', x: 26, y: 50 },
      { id: 'B', x: 74, y: 50 },
      { id: 'C', x: 50, y: 84 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
    ],
  },
  incident: {
    nodes: [
      { id: 'A', x: 24, y: 26 },
      { id: 'B', x: 22, y: 76 },
      { id: 'C', x: 78, y: 26 },
      { id: 'D', x: 78, y: 76 },
    ],
    edges: [
      { a: 'A', b: 'C' },
      { a: 'A', b: 'D' },
      { a: 'A', b: 'B' },
    ],
  },
  multigraph: {
    nodes: [
      { id: 'A', x: 26, y: 28 },
      { id: 'B', x: 76, y: 28 },
      { id: 'C', x: 26, y: 78 },
      { id: 'D', x: 76, y: 78 },
    ],
    edges: [
      { a: 'A', b: 'B', offset: -5 },
      { a: 'A', b: 'B', offset: 5 },
      { a: 'A', b: 'C' },
      { a: 'B', b: 'D' },
      { a: 'C', b: 'D' },
    ],
  },
  subgraph: {
    nodes: [
      { id: 'A', x: 20, y: 26 },
      { id: 'B', x: 60, y: 26 },
      { id: 'C', x: 80, y: 72 },
      { id: 'D', x: 34, y: 74 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'A', b: 'D' },
      { a: 'C', b: 'D' },
    ],
  },
  path: {
    nodes: [
      { id: 'A', x: 16, y: 30 },
      { id: 'B', x: 42, y: 22 },
      { id: 'C', x: 64, y: 52 },
      { id: 'D', x: 84, y: 40 },
      { id: 'E', x: 46, y: 82 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'C', b: 'D' },
      { a: 'B', b: 'E' },
    ],
  },
  simplepath: {
    nodes: [
      { id: 'A', x: 20, y: 30 },
      { id: 'B', x: 52, y: 20 },
      { id: 'C', x: 82, y: 36 },
      { id: 'D', x: 64, y: 76 },
      { id: 'E', x: 30, y: 68 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'C', b: 'D' },
      { a: 'D', b: 'E' },
      { a: 'E', b: 'A' },
    ],
  },
  cycle: {
    nodes: [
      { id: 'A', x: 22, y: 28 },
      { id: 'B', x: 74, y: 28 },
      { id: 'C', x: 82, y: 72 },
      { id: 'D', x: 30, y: 78 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'C', b: 'D' },
      { a: 'D', b: 'A' },
    ],
  },
  connected: {
    nodes: [
      { id: 'A', x: 24, y: 30 },
      { id: 'B', x: 48, y: 18 },
      { id: 'C', x: 70, y: 38 },
      { id: 'D', x: 48, y: 66 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'C', b: 'D' },
      { a: 'D', b: 'A' },
    ],
  },
  components: {
    nodes: [
      { id: 'A', x: 16, y: 26 },
      { id: 'B', x: 34, y: 46 },
      { id: 'C', x: 14, y: 74 },
      { id: 'D', x: 66, y: 26 },
      { id: 'E', x: 84, y: 52 },
      { id: 'F', x: 62, y: 78 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'A', b: 'C' },
      { a: 'D', b: 'E' },
      { a: 'F', b: 'E' },
    ],
  },
  tree: {
    nodes: [
      { id: 'A', x: 50, y: 14 },
      { id: 'B', x: 26, y: 44 },
      { id: 'C', x: 74, y: 44 },
      { id: 'D', x: 14, y: 78 },
      { id: 'E', x: 38, y: 78 },
      { id: 'F', x: 62, y: 78 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'A', b: 'C' },
      { a: 'B', b: 'D' },
      { a: 'B', b: 'E' },
      { a: 'C', b: 'F' },
    ],
  },
  strong: {
    nodes: [
      { id: 'A', x: 24, y: 24 },
      { id: 'B', x: 76, y: 30 },
      { id: 'C', x: 72, y: 76 },
      { id: 'D', x: 24, y: 70 },
    ],
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'C', b: 'D' },
      { a: 'D', b: 'A' },
    ],
  },
  scc: {
    nodes: [
      { id: 'A', x: 28, y: 24 },
      { id: 'B', x: 72, y: 24 },
      { id: 'C', x: 28, y: 76 },
      { id: 'D', x: 72, y: 76 },
    ],
    edges: [
      { a: 'A', b: 'B', offset: -6 },
      { a: 'B', b: 'A', offset: -6 },
      { a: 'C', b: 'D', offset: 6 },
      { a: 'D', b: 'C', offset: 6 },
    ],
  },
}

