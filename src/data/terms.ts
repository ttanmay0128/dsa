import { smallGraphs } from './graphs'
import type { GraphDef } from './graphs'

export type Term = {
  id: string
  name: string
  tagline: string
  definition: string
  simple: string
  example: string
  graph: GraphDef
  directed?: boolean
  highlightNodes?: string[]
  dimNodes?: string[]
  highlightEdges?: [string, string][]
  diagramNote: string
}

export const TERMS: Term[] = [
  {
    id: 'adjacent',
    name: 'Adjacent vertices',
    tagline: 'Neighbours in one step',
    definition:
      'Two vertices are adjacent (or neighbours) if an edge joins them. In G = (V, E), vertices u and v are adjacent when the edge (u, v) belongs to E.',
    simple:
      'If one edge directly connects two vertices, they are adjacent. No vertex in between.',
    example: 'A–B and B–C are edges, so A is adjacent to B, and B is adjacent to C. A is not adjacent to C.',
    graph: smallGraphs.adjacent,
    highlightNodes: ['A', 'B'],
    dimNodes: ['C'],
    highlightEdges: [['A', 'B']],
    diagramNote: 'A and B share an edge, so they are adjacent.',
  },
  {
    id: 'incident',
    name: 'Incident edges',
    tagline: 'An edge that touches a vertex',
    definition:
      'An edge is incident on a vertex if that vertex is one of the edge’s two endpoints. The edge (u, v) is incident on both u and v.',
    simple:
      'Put your finger on a vertex. Every edge that touches your finger is incident on that vertex.',
    example: 'Edges A–B, A–C and A–D all touch A, so all three are incident on A. Edge A–B is incident on A and on B.',
    graph: smallGraphs.incident,
    highlightNodes: ['A'],
    dimNodes: ['B', 'C', 'D'],
    highlightEdges: [
      ['A', 'B'],
      ['A', 'C'],
      ['A', 'D'],
    ],
    diagramNote: 'Three edges touch A. Each one is incident on A.',
  },
  {
    id: 'multigraph',
    name: 'Multigraph',
    tagline: 'More than one edge, same pair',
    definition:
      'A multigraph is a graph in which two vertices may be joined by more than one edge. Two or more edges that join the same pair of vertices are called parallel edges.',
    simple:
      'If a graph allows two different edges between the same two vertices, it is a multigraph. A simple graph does not allow this.',
    example: 'A and B are joined by two separate edges. The graph is a multigraph, not a simple graph.',
    graph: smallGraphs.multigraph,
    highlightNodes: ['A', 'B'],
    highlightEdges: [
      ['A', 'B'],
      ['A', 'B'],
    ],
    diagramNote: 'Two parallel edges run between A and B.',
  },
  {
    id: 'subgraph',
    name: 'Subgraph',
    tagline: 'A graph inside a graph',
    definition:
      'A graph G′ = (V′, E′) is a subgraph of G = (V, E) if V′ is a subset of V and E′ is a subset of E, and every edge in E′ has both endpoints in V′.',
    simple:
      'Take some vertices and some of their edges from a graph. What you keep is a subgraph.',
    example: 'G′ keeps vertices A, B and D, plus edges A–B and A–D. Vertex C and edges B–C, C–D are left out.',
    graph: smallGraphs.subgraph,
    highlightNodes: ['A', 'B', 'D'],
    dimNodes: ['C'],
    highlightEdges: [
      ['A', 'B'],
      ['A', 'D'],
    ],
    diagramNote: 'The lit vertices and edges form a subgraph of the full graph.',
  },
  {
    id: 'path',
    name: 'Path',
    tagline: 'A route through the graph',
    definition:
      'A path is a sequence of vertices v₁, v₂, …, vₖ in which each consecutive pair (vᵢ, vᵢ₊₁) is joined by an edge.',
    simple:
      'A path is a walk from one vertex to another, edge by edge, without jumping gaps.',
    example: 'A → B → C → D is a path: each arrow follows a real edge.',
    graph: smallGraphs.path,
    highlightNodes: ['A', 'B', 'C', 'D'],
    dimNodes: ['E'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'C'],
      ['C', 'D'],
    ],
    diagramNote: 'A → B → C → D is a path of length 3.',
  },
  {
    id: 'length',
    name: 'Length of a path',
    tagline: 'Count the edges, not the vertices',
    definition:
      'The length of a path is the number of edges on that path. It is not the number of vertices.',
    simple:
      'Count the connecting lines, not the dots. A path that crosses three edges has length three.',
    example: 'A → B → C → D uses 3 edges, so its length is 3. It passes through 4 vertices.',
    graph: smallGraphs.path,
    highlightNodes: ['A', 'B', 'C', 'D'],
    dimNodes: ['E'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'C'],
      ['C', 'D'],
    ],
    diagramNote: '3 edges → path length 3.',
  },
  {
    id: 'simplepath',
    name: 'Simple path',
    tagline: 'No vertex visited twice',
    definition:
      'A simple path is a path in which no vertex repeats. Every vertex on the path is used at most once.',
    simple:
      'If your route never returns to a place it already visited, it is a simple path.',
    example: 'A → B → C → D is simple. A → B → C → B → D is not simple, because B repeats.',
    graph: smallGraphs.simplepath,
    highlightNodes: ['A', 'B', 'C', 'D'],
    dimNodes: ['E'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'C'],
      ['C', 'D'],
    ],
    diagramNote: 'The highlighted route visits four different vertices.',
  },
  {
    id: 'cycle',
    name: 'Cycle',
    tagline: 'A path that closes on itself',
    definition:
      'A cycle is a path of length at least three that starts and ends at the same vertex, and no other vertex repeats.',
    simple:
      'Walk along edges and come back to where you started, without visiting another vertex twice. That is a cycle.',
    example: 'A → B → C → D → A is a cycle. The edges A–B, B–C, C–D and D–A form a closed loop.',
    graph: smallGraphs.cycle,
    highlightNodes: ['A', 'B', 'C', 'D'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'C'],
      ['C', 'D'],
      ['D', 'A'],
    ],
    diagramNote: 'Four edges close the loop back to A.',
  },
  {
    id: 'connected',
    name: 'Connected vertices',
    tagline: 'A path exists between them',
    definition:
      'Two vertices are connected if there is a path between them. An undirected graph is connected if every pair of its vertices is connected.',
    simple:
      'If you can travel from one vertex to the other along edges, they are connected — even if the route is long.',
    example: 'A reaches D through A → B → C → D, so A and D are connected.',
    graph: smallGraphs.connected,
    highlightNodes: ['A', 'D'],
    dimNodes: ['B', 'C'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'C'],
      ['C', 'D'],
    ],
    diagramNote: 'A path links A to D. So A and D are connected.',
  },
  {
    id: 'components',
    name: 'Connected components',
    tagline: 'Separate islands of one graph',
    definition:
      'A connected component is a maximal connected subgraph of an undirected graph. “Maximal” means you cannot add another vertex or edge and keep it connected.',
    simple:
      'A connected component is one group of vertices that can all reach each other. Different groups cannot reach across.',
    example: 'The graph on screen has two components: {A, B, C} and {D, E, F}.',
    graph: smallGraphs.components,
    highlightNodes: ['A', 'B', 'C'],
    dimNodes: ['D', 'E', 'F'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'C'],
      ['A', 'C'],
    ],
    diagramNote: 'The lit group is one connected component. The dim group is another.',
  },
  {
    id: 'tree',
    name: 'Tree',
    tagline: 'Connected, with no cycles',
    definition:
      'A tree is a connected graph that contains no cycles. A tree with n vertices has exactly n − 1 edges.',
    simple:
      'A tree is a graph with exactly one route between any two vertices. No loops are allowed.',
    example: 'This graph is connected and has no cycle. It has 6 vertices and 5 edges, so 6 − 1 = 5 holds.',
    graph: smallGraphs.tree,
    highlightNodes: ['A', 'B', 'C', 'D', 'E', 'F'],
    diagramNote: '6 vertices, 5 edges, no cycle → a tree.',
  },
  {
    id: 'strong',
    name: 'Strongly connected graph',
    tagline: 'Every vertex reaches every vertex',
    definition:
      'A directed graph is strongly connected if, for every ordered pair of vertices u and v, there is a directed path from u to v.',
    simple:
      'In a strongly connected graph you can start anywhere and reach anywhere else, always following the arrows.',
    example: 'A → B → C → D → A: from any vertex you can follow the arrows around the loop to reach any other.',
    graph: smallGraphs.strong,
    directed: true,
    highlightNodes: ['A', 'B', 'C', 'D'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'C'],
      ['C', 'D'],
      ['D', 'A'],
    ],
    diagramNote: 'The directed cycle lets every vertex reach every other vertex.',
  },
  {
    id: 'scc',
    name: 'Strongly connected components',
    tagline: 'Maximal mutual-reachability groups',
    definition:
      'A strongly connected component (SCC) of a directed graph is a maximal subgraph in which every vertex can reach every other vertex by a directed path.',
    simple:
      'Split a directed graph into groups. Inside a group, everyone can reach everyone. No larger group can be formed.',
    example: 'A ⇄ B is one SCC and C ⇄ D is another. A cannot reach C, so the two groups stay separate.',
    graph: smallGraphs.scc,
    directed: true,
    highlightNodes: ['A', 'B'],
    dimNodes: ['C', 'D'],
    highlightEdges: [
      ['A', 'B'],
      ['B', 'A'],
    ],
    diagramNote: 'A and B reach each other, so they form one SCC. C and D form another.',
  },
]
