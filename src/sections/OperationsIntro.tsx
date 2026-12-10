import { useMemo, useState } from 'react'
import GraphView from '../components/GraphView'
import type { GraphDef } from '../data/graphs'
import type { SlideProps } from '../types'

const NODES = [
  { id: 'A', x: 17, y: 22 },
  { id: 'B', x: 13, y: 68 },
  { id: 'C', x: 43, y: 46 },
  { id: 'D', x: 76, y: 20 },
  { id: 'E', x: 92, y: 64 },
  { id: 'F', x: 60, y: 82 },
]

function buildGraph(bridge: boolean): GraphDef {
  return {
    nodes: NODES,
    edges: [
      { a: 'A', b: 'B' },
      { a: 'B', b: 'C' },
      { a: 'C', b: 'A' },
      { a: 'D', b: 'E' },
      { a: 'E', b: 'F' },
      { a: 'F', b: 'D' },
      ...(bridge ? [{ a: 'C', b: 'D' as string }] : []),
    ],
  }
}

const CHAPTERS = [
  {
    n: '01',
    title: 'Connected Components',
    text: 'Find the separate islands of a graph with repeated DFS calls.',
    tag: 'graph · dfs',
  },
  {
    n: '02',
    title: 'Spanning Trees',
    text: 'Keep n − 1 edges, drop every cycle, and still reach every vertex.',
    tag: 'tree · cycles',
  },
  {
    n: '03',
    title: 'Biconnected Components',
    text: 'Find the critical vertices whose removal splits the graph apart.',
    tag: 'blocks · articulation',
  },
]

export default function OperationsIntroSection({ onNext }: SlideProps) {
  const [bridge, setBridge] = useState(false)
  const graph = useMemo(() => buildGraph(bridge), [bridge])

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 9 · ELEMENTARY GRAPH OPERATIONS
        </p>
        <h2 className="h1">
          Traversal told you <span className="text-grad">where you can go</span>.
        </h2>
        <p className="lead">
          Now use it to describe the graph itself: which parts touch, which edges are
          essential, and which vertices hold the whole structure together.
        </p>
      </header>

      <div className="grid-2-3">
        <div className="glass panel graph-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">
                {bridge ? 'Joined by one edge' : 'Two groups · one graph'}
              </p>
              <h3 className="panel-title">
                {bridge ? 'Connected: one group' : 'Disconnected: two groups'}
              </h3>
            </div>
            <span className={`status-pill ${bridge ? 'ok' : 'warn'}`}>
              {bridge ? '1 component' : '2 components'}
            </span>
          </div>

          <div className="graph-stage">
            <GraphView graph={graph} animateIn radius={4.8} />
          </div>

          <div className="hint-row">
            <button className="btn btn-ghost" onClick={() => setBridge((b) => !b)}>
              {bridge ? 'Remove the C–D edge' : 'Add a C–D edge'}
            </button>
            <span className="small-note" style={{ margin: 0 }}>
              One edge is enough to join the two components.
            </span>
          </div>
        </div>

        <div className="side-stack">
          <div className="glass card">
            <p className="panel-kicker">Representation</p>
            <div className="formula">G = (V, E)</div>
            <ul className="def-list">
              <li>
                <span className="def-sym">V</span>
                <div>
                  <strong>Vertices</strong> — the points of the graph.
                </div>
              </li>
              <li>
                <span className="def-sym">E</span>
                <div>
                  <strong>Edges</strong> — the links between pairs of vertices.
                </div>
              </li>
            </ul>
          </div>

          <div className="glass card">
            <p className="panel-kicker">Connected or not?</p>
            <p className="body small">
              <strong>Connected graph:</strong> a path joins every pair of vertices.
            </p>
            <p className="body small" style={{ marginTop: 8 }}>
              <strong>Disconnected graph:</strong> at least one pair of vertices has no path
              between them.
            </p>
            <p className="body small" style={{ marginTop: 8 }}>
              <strong>Connected component:</strong> a maximal connected part of the graph.
              Maximal means you cannot add another vertex and keep it connected.
            </p>
          </div>
        </div>
      </div>

      <div className="chapter-grid">
        {CHAPTERS.map((c) => (
          <article key={c.n} className="glass chapter-card">
            <span className="chapter-num">{c.n}</span>
            <h3 className="chapter-title">{c.title}</h3>
            <p className="body small">{c.text}</p>
            <span className="chapter-tag">{c.tag}</span>
          </article>
        ))}
      </div>

      <div className="callout">
        <span className="callout-icon">i</span>
        <p>
          All three chapters use the traversal you already know. DFS does the work; the
          result tells you <strong>how the graph is built</strong>, not just how to walk it.
        </p>
      </div>

      <div className="ops-next">
        <button className="btn btn-primary btn-lg" onClick={onNext}>
          Start with connected components <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
