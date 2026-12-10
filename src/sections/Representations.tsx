import { useState } from 'react'
import GraphView from '../components/GraphView'
import type { GraphDef } from '../data/graphs'
import type { SlideProps } from '../types'

const ids = ['V1', 'V2', 'V3', 'V4']

const repGraph: GraphDef = {
  nodes: [
    { id: 'V1', x: 26, y: 22 },
    { id: 'V2', x: 74, y: 22 },
    { id: 'V3', x: 26, y: 78 },
    { id: 'V4', x: 74, y: 78 },
  ],
  edges: [
    { a: 'V1', b: 'V2' },
    { a: 'V1', b: 'V3' },
    { a: 'V2', b: 'V4' },
    { a: 'V3', b: 'V4' },
  ],
  adjacency: {
    V1: ['V2', 'V3'],
    V2: ['V1', 'V4'],
    V3: ['V1', 'V4'],
    V4: ['V2', 'V3'],
  },
}

const hasEdge = (a: string, b: string) =>
  repGraph.edges.some(
    (e) => (e.a === a && e.b === b) || (e.a === b && e.b === a)
  )

const edgeKey = (a: string, b: string) => [a, b].sort().join('-')
const pairKey = (p: [string, string] | null) => (p ? edgeKey(p[0], p[1]) : '')

const multiGraph: GraphDef = {
  nodes: [
    { id: 'A', x: 26, y: 24 },
    { id: 'B', x: 74, y: 24 },
    { id: 'C', x: 26, y: 76 },
    { id: 'D', x: 74, y: 76 },
  ],
  edges: [
    { a: 'A', b: 'B' },
    { a: 'A', b: 'C' },
    { a: 'B', b: 'D' },
    { a: 'C', b: 'D' },
  ],
}

const multiEdges = [
  { name: 'e1', v1: 'A', v2: 'B', l1: 'e2', l2: 'e3' },
  { name: 'e2', v1: 'A', v2: 'C', l1: 'e1', l2: 'e4' },
  { name: 'e3', v1: 'B', v2: 'D', l1: 'e1', l2: 'e4' },
  { name: 'e4', v1: 'C', v2: 'D', l1: 'e2', l2: 'e3' },
]

const vertexChains: Record<string, string[]> = {
  A: ['e1', 'e2'],
  B: ['e1', 'e3'],
  C: ['e2', 'e4'],
  D: ['e3', 'e4'],
}

export default function RepresentationsSection(_props: SlideProps) {
  const [tab, setTab] = useState<'matrix' | 'lists' | 'multi'>('matrix')

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 3 · GRAPH REPRESENTATIONS
        </p>
        <h2 className="h1">
          Same graph. <span className="text-grad">Three storage plans.</span>
        </h2>
        <p className="lead">
          To run an algorithm, the computer must store the graph. Each representation
          trades memory for speed in a different way.
        </p>
      </header>

      <div className="tabs" role="tablist" aria-label="Graph representations">
        <button
          role="tab"
          aria-selected={tab === 'matrix'}
          className={tab === 'matrix' ? 'active' : ''}
          onClick={() => setTab('matrix')}
        >
          <span className="tab-index">01</span> Adjacency Matrix
        </button>
        <button
          role="tab"
          aria-selected={tab === 'lists'}
          className={tab === 'lists' ? 'active' : ''}
          onClick={() => setTab('lists')}
        >
          <span className="tab-index">02</span> Adjacency Lists
        </button>
        <button
          role="tab"
          aria-selected={tab === 'multi'}
          className={tab === 'multi' ? 'active' : ''}
          onClick={() => setTab('multi')}
        >
          <span className="tab-index">03</span> Adjacency Multilists
        </button>
      </div>

      {tab === 'matrix' && <MatrixDemo />}
      {tab === 'lists' && <ListsDemo />}
      {tab === 'multi' && <MultiDemo />}
    </div>
  )
}

/* ------------------------------- Matrix ------------------------------- */

function MatrixDemo() {
  const [selected, setSelected] = useState<[string, string] | null>(['V1', 'V2'])

  const choose = (a: string, b: string) => {
    setSelected((p) => (pairKey(p) === edgeKey(a, b) ? null : [a, b]))
  }

  const isOn = (a: string, b: string) =>
    selected !== null && pairKey(selected) === edgeKey(a, b)

  return (
    <div className="rep-grid">
      <div className="glass panel">
        <div className="panel-head">
          <div>
            <p className="panel-kicker">Sample graph · 4 vertices</p>
            <h3 className="panel-title">Click an edge</h3>
          </div>
          <span className="tag tag-cyan">Undirected</span>
        </div>
        <GraphView
          graph={repGraph}
          highlightEdges={selected ? [selected] : []}
          highlightNodes={selected ?? []}
          onEdgeClick={(e) => choose(e.a, e.b)}
          radius={5}
          className="rep-graph"
        />
        <p className="hint-row">
          <span className="hint-icon">⌁</span> Click a line to light up its two matrix cells.
        </p>
      </div>

      <div className="glass panel">
        <div className="panel-head">
          <div>
            <p className="panel-kicker">Adjacency matrix · V × V</p>
            <h3 className="panel-title">{selected ? `${selected[0]} — ${selected[1]}` : 'Select a pair'}</h3>
          </div>
          <span className="tag tag-violet">O(V²) space</span>
        </div>

        <div className="table-scroll">
          <table className="matrix-table">
            <thead>
              <tr>
                <th className="corner">G</th>
                {ids.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ids.map((r) => (
                <tr key={r}>
                  <th scope="row">{r}</th>
                  {ids.map((c) => {
                    const one = hasEdge(r, c)
                    return (
                      <td key={c}>
                        <button
                          className={`matrix-cell ${one ? 'one' : 'zero'} ${isOn(r, c) ? 'picked' : ''}`}
                          onClick={() => choose(r, c)}
                          aria-label={`Row ${r}, column ${c}: ${one ? 'edge exists' : 'no edge'}`}
                        >
                          {one ? 1 : 0}
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="legend-row">
          <span className="legend"><i className="dot dot-blue" /> 1 — edge exists</span>
          <span className="legend"><i className="dot dot-dim" /> 0 — no edge</span>
          <span className="legend"><i className="dot dot-violet" /> selected pair</span>
        </div>

        <p className="small-note">
          {selected
            ? hasEdge(selected[0], selected[1])
              ? `${selected[0]} and ${selected[1]} are adjacent, so the cells (${selected[0]}, ${selected[1]}) and (${selected[1]}, ${selected[0]}) both hold 1.`
              : `There is no edge between ${selected[0]} and ${selected[1]}, so the cell is 0.`
            : 'Pick a pair to inspect it.'}
        </p>
      </div>

      <div className="grid-3 reps-notes">
        <div className="glass card compact">
          <p className="panel-kicker">Cell meaning</p>
          <p className="body">
            <strong>A[i][j] = 1</strong> when an edge joins vertex i and vertex j.
            <br />
            <strong>A[i][j] = 0</strong> when no edge exists.
          </p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Symmetry</p>
          <p className="body">
            An undirected graph gives a symmetric matrix: A[i][j] = A[j][i]. The diagonal
            is 0 because this graph has no self-loops.
          </p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Cost</p>
          <p className="body">
            Checking an edge takes O(1) time. The matrix always needs V² cells, even when
            the graph has very few edges.
          </p>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------- Lists -------------------------------- */

function ListsDemo() {
  const [active, setActive] = useState('V1')

  return (
    <div className="rep-grid">
      <div className="glass panel">
        <div className="panel-head">
          <div>
            <p className="panel-kicker">Sample graph</p>
            <h3 className="panel-title">Click a vertex</h3>
          </div>
          <span className="tag tag-cyan">Undirected</span>
        </div>
        <GraphView
          graph={repGraph}
          current={active}
          highlightNodes={[active, ...repGraph.adjacency![active]]}
          highlightEdges={repGraph.adjacency![active].map((n) => [active, n] as [string, string])}
          onNodeClick={setActive}
          radius={5}
          className="rep-graph"
        />
        <p className="hint-row">
          <span className="hint-icon">⌁</span> The list of {active} holds each neighbour, linked one by one.
        </p>
      </div>

      <div className="glass panel">
        <div className="panel-head">
          <div>
            <p className="panel-kicker">Adjacency list · array of chains</p>
            <h3 className="panel-title">VERTEX | LINK</h3>
          </div>
          <span className="tag tag-violet">O(V + E) space</span>
        </div>

        <div className="alist">
          {ids.map((v, rowIndex) => (
            <div
              key={v}
              className={`alist-row ${active === v ? 'active' : ''}`}
              style={{ animationDelay: `${rowIndex * 80}ms` }}
            >
              <button className="alist-head" onClick={() => setActive(v)}>
                {v}
              </button>
              <div className="alist-chain">
                {repGraph.adjacency![v].map((n, i) => (
                  <div key={n} className="alist-pair">
                    <div className="alist-node">
                      <span className="alist-vertex">{n}</span>
                      <span className="alist-link">LINK</span>
                    </div>
                    {i < repGraph.adjacency![v].length - 1 ? (
                      <span className="alist-arrow">→</span>
                    ) : (
                      <span className="alist-null">∧</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="small-note">
          Row <strong>{active}</strong> stores {repGraph.adjacency![active].join(', ')}. The
          VERTEX field holds the neighbour. The LINK field points to the next node; the last
          node points to ∧ (null).
        </p>
      </div>

      <div className="grid-3 reps-notes">
        <div className="glass card compact">
          <p className="panel-kicker">VERTEX field</p>
          <p className="body">Stores the index of an adjacent vertex, for example V2.</p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">LINK field</p>
          <p className="body">
            Stores the address of the next node in the chain. The final LINK is null (∧).
          </p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Why lists win</p>
          <p className="body">
            Only real edges are stored, so a sparse graph wastes very little memory. Finding
            all neighbours of v is fast: walk the chain of v.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------ Multilists ----------------------------- */

function MultiDemo() {
  const [activeVertex, setActiveVertex] = useState<string | null>('A')
  const [activeEdge, setActiveEdge] = useState<string | null>(null)

  const relatedEdges = activeVertex ? vertexChains[activeVertex] : []
  const edgeRow = multiEdges.find((e) => e.name === activeEdge)
  const highlightedVertices = edgeRow
    ? [edgeRow.v1, edgeRow.v2]
    : activeVertex
      ? [activeVertex]
      : []

  return (
    <div className="rep-grid">
      <div className="glass panel">
        <div className="panel-head">
          <div>
            <p className="panel-kicker">Edge node · one per edge</p>
            <h3 className="panel-title">Vertex-1 · Vertex-2 · List-1 · List-2</h3>
          </div>
          <span className="tag tag-violet">O(V + E) space</span>
        </div>

        <div className="multi-structure">
          <div className="multi-vertices">
            {['A', 'B', 'C', 'D'].map((v) => (
              <button
                key={v}
                className={`vertex-node ${activeVertex === v && !activeEdge ? 'active' : ''}`}
                onClick={() => {
                  setActiveVertex(v)
                  setActiveEdge(null)
                }}
              >
                <span className="vertex-name">{v}</span>
                <span className="vertex-chain">
                  {vertexChains[v].join(' → ')} → ∧
                </span>
              </button>
            ))}
          </div>

          <div className="edge-table-wrap">
            <table className="edge-table">
              <thead>
                <tr>
                  <th>Edge</th>
                  <th>Vertex-1</th>
                  <th>List-1</th>
                  <th>Vertex-2</th>
                  <th>List-2</th>
                </tr>
              </thead>
              <tbody>
                {multiEdges.map((e) => {
                  const isRelated =
                    (activeVertex && (e.v1 === activeVertex || e.v2 === activeVertex)) ||
                    activeEdge === e.name
                  return (
                    <tr
                      key={e.name}
                      className={`${activeEdge === e.name ? 'active' : ''} ${isRelated ? 'related' : ''}`}
                      onClick={() => {
                        setActiveEdge(e.name)
                        setActiveVertex(null)
                      }}
                    >
                      <td className="edge-id">{e.name}</td>
                      <td>{e.v1}</td>
                      <td className="link-cell">{e.l1}</td>
                      <td>{e.v2}</td>
                      <td className="link-cell">{e.l2}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div className="multi-legend">
              <span>List-1: next edge on Vertex-1</span>
              <span>List-2: next edge on Vertex-2</span>
              <span>∧ = end of list</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass panel">
        <div className="panel-head">
          <div>
            <p className="panel-kicker">The graph</p>
            <h3 className="panel-title">
              {activeEdge
                ? `Edge ${activeEdge}: ${edgeRow?.v1} — ${edgeRow?.v2}`
                : activeVertex
                  ? `Vertex ${activeVertex}`
                  : 'Pick a vertex or an edge'}
            </h3>
          </div>
        </div>
        <GraphView
          graph={multiGraph}
          highlightNodes={highlightedVertices}
          highlightEdges={
            activeEdge && edgeRow
              ? [[edgeRow.v1, edgeRow.v2]]
              : activeVertex
                ? relatedEdges.map((name) => {
                    const e = multiEdges.find((m) => m.name === name)!
                    return [e.v1, e.v2] as [string, string]
                  })
                : []
          }
          onNodeClick={(id) => {
            setActiveVertex(id)
            setActiveEdge(null)
          }}
          radius={5}
          className="rep-graph"
        />
        <p className="small-note">
          {activeVertex
            ? `Vertex ${activeVertex} heads the list ${vertexChains[activeVertex].join(' → ')}. Each edge node appears in exactly one list per endpoint, so the graph needs only one node per edge.`
            : activeEdge && edgeRow
              ? `${activeEdge} stores both endpoints and two list links. Follow List-1 to the next edge on ${edgeRow.v1}, and List-2 to the next edge on ${edgeRow.v2}.`
              : 'Click a vertex or an edge in the table.'}
        </p>
      </div>

      <div className="grid-3 reps-notes">
        <div className="glass card compact">
          <p className="panel-kicker">One node per edge</p>
          <p className="body">
            An ordinary adjacency list stores an edge twice — once at each endpoint. A
            multilist stores it once and shares it.
          </p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Two link fields</p>
          <p className="body">
            List-1 points to the next edge incident on Vertex-1. List-2 points to the next
            edge incident on Vertex-2.
          </p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Best for</p>
          <p className="body">
            Algorithms that must mark edges, such as checking whether an edge was already
            visited. One shared MARK per edge is enough.
          </p>
        </div>
      </div>
    </div>
  )
}
