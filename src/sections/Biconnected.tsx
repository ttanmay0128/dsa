import { useMemo, useState } from 'react'
import GraphView from '../components/GraphView'
import {
  COMPONENT_COLORS,
  articulationGraph,
  biconnectedGraph,
  componentsAfterRemoval,
  connectedOnlyGraph,
  edgeKey,
  isArticulation,
} from '../data/operations'
import type { SlideProps } from '../types'

const ARTICULATION = 'C'

const APPLICATIONS = [
  { icon: '⛨', title: 'Reliable communication networks', text: 'Avoid a single node that can cut the whole network in two.' },
  { icon: '⌖', title: 'Finding critical nodes', text: 'List the routers or servers that must stay online.' },
  { icon: '⊞', title: 'Fault-tolerant design', text: 'Add links so that no one failure splits the network.' },
  { icon: '⚠', title: 'Transportation networks', text: 'Find the junctions and bridges that carry all the traffic.' },
]

const PROPERTIES = [
  'Two biconnected components share at most one vertex.',
  'No edge belongs to two different biconnected components.',
  'The biconnected components partition the edges of the graph.',
]

export default function BiconnectedSection(_props: SlideProps) {
  const [removed, setRemoved] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const comps = useMemo(
    () => (removed ? componentsAfterRemoval(articulationGraph, removed) : []),
    [removed]
  )

  const nodeColors: Record<string, string> = {}
  if (removed) {
    comps.forEach((comp, i) => {
      comp.forEach((id) => {
        nodeColors[id] = COMPONENT_COLORS[i % COMPONENT_COLORS.length]
      })
    })
    nodeColors[removed] = '#fbbf24'
  } else {
    nodeColors[ARTICULATION] = '#fbbf24'
  }

  const edgeColors: Record<string, string> = {}
  if (removed) {
    for (const e of articulationGraph.edges) {
      const compIndex = comps.findIndex((c) => c.includes(e.a) && c.includes(e.b))
      if (compIndex >= 0) edgeColors[edgeKey(e.a, e.b)] = COMPONENT_COLORS[compIndex % COMPONENT_COLORS.length]
    }
  }

  const handleNode = (id: string) => {
    if (removed) return
    if (isArticulation(articulationGraph, id)) {
      setRemoved(id)
      setNotice(null)
      ;(document.activeElement as HTMLElement | null)?.blur()
    } else {
      setNotice(`${id} is not an articulation point. Removing ${id} keeps the graph connected.`)
    }
  }

  const reset = () => {
    setRemoved(null)
    setNotice(null)
  }

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 12 · BICONNECTED COMPONENTS
        </p>
        <h2 className="h1">
          One vertex can hold the graph <span className="text-grad">together</span>.
        </h2>
        <p className="lead">
          An articulation point is a vertex whose removal increases the number of connected
          components. A graph with no such vertex is biconnected.
        </p>
      </header>

      <div className="algo-layout">
        <div className="glass panel visual-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Articulation point example</p>
              <h3 className="panel-title">
                {removed ? `${removed} removed · graph split in two` : 'Click a vertex to remove it'}
              </h3>
            </div>
            <span className="tag tag-violet">
              {removed ? `${comps.length} components` : 'C is critical'}
            </span>
          </div>

          <div className="graph-stage traversal-stage">
            <GraphView
              graph={articulationGraph}
              nodeColors={nodeColors}
              edgeColors={edgeColors}
              removedNodes={removed ? [removed] : []}
              onNodeClick={handleNode}
              radius={5.4}
            />
            {!removed && (
              <span className="articulation-badge">articulation point</span>
            )}
          </div>

          <div className="graph-legend">
            <span className="legend"><i className="dot" style={{ background: '#fbbf24', boxShadow: '0 0 8px #fbbf24' }} /> articulation point</span>
            <span className="legend"><i className="dot dot-blue" /> normal vertex</span>
            <span className="legend"><i className="dot dot-dim" /> removed</span>
            {comps.map((_, i) => (
              <span key={i} className="legend">
                <i className="dot" style={{ background: COMPONENT_COLORS[i], boxShadow: `0 0 8px ${COMPONENT_COLORS[i]}` }} />
                new component {i + 1}
              </span>
            ))}
          </div>

          <div className="articulation-actions">
            <button className="btn btn-primary" onClick={reset} disabled={!removed}>
              Restore the graph ↺
            </button>
            <span className="small-note" style={{ margin: 0 }}>
              {removed
                ? 'The vertex and all its incident edges are gone.'
                : 'C joins the left triangle to the right cycle.'}
            </span>
          </div>

          {notice && <div className="step-note"><p>{notice}</p></div>}
        </div>

        <aside className="algo-side">
          <div className="glass card">
            <p className="panel-kicker">A · Articulation point</p>
            <p className="body small">
              A vertex v is an <strong>articulation point</strong> if deleting v and all its
              incident edges increases the number of connected components.
            </p>
            <p className="body small" style={{ marginTop: 8 }}>
              Its removal breaks the graph into separate pieces, so it is a critical vertex.
            </p>
          </div>

          <div className="glass card">
            <p className="panel-kicker">Result</p>
            {removed ? (
              <div className="comp-list">
                {comps.map((comp, i) => (
                  <div key={i} className="comp-row">
                    <span className="comp-swatch" style={{ background: COMPONENT_COLORS[i] }} />
                    <div className="comp-body">
                      <p className="comp-title">Component {i + 1}</p>
                      <p className="comp-members">{comp.join(', ')}</p>
                    </div>
                  </div>
                ))}
                <p className="small-note">
                  Before removal: 1 component. After removal: {comps.length}. The count went
                  up, so {removed} is an articulation point.
                </p>
              </div>
            ) : (
              <p className="body small">
                Remove C and the graph splits into {'{A, B}'} and {'{D, E, F}'}. Remove any
                other vertex and the graph stays connected.
              </p>
            )}
          </div>

          <div className="glass card">
            <p className="panel-kicker">B · Biconnected graph</p>
            <p className="body small">
              A connected graph with <strong>no articulation point</strong>. Removing any
              single vertex leaves it connected.
            </p>
            <div className="mini-graph biconnect-mini">
              <GraphView graph={biconnectedGraph} nodeColors={{ A: '#34d399', B: '#34d399', C: '#34d399', D: '#34d399' }} radius={4.6} />
            </div>
            <p className="small-note">4-cycle: remove any vertex and the rest stays connected.</p>
          </div>
        </aside>
      </div>

      <div className="grid-2">
        <div className="glass card">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Connected, not biconnected</p>
              <h3 className="panel-title">Every biconnected graph is connected</h3>
            </div>
            <span className="status-pill warn">has C</span>
          </div>
          <div className="mini-graph biconnect-mini">
            <GraphView
              graph={connectedOnlyGraph}
              nodeColors={{ C: '#fbbf24' }}
              radius={5}
            />
          </div>
          <p className="body small">
            This graph is connected, but C is an articulation point, so it is not
            biconnected. The reverse is not true: a biconnected graph is always connected.
          </p>
        </div>

        <div className="glass card">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">C · Biconnected components</p>
              <h3 className="panel-title">Blocks joined at cut vertices</h3>
            </div>
            <span className="tag tag-cyan">2 blocks</span>
          </div>
          <p className="body small">
            A <strong>biconnected component</strong> (block) is a maximal biconnected
            subgraph. Maximal means no other edge or vertex can be added and keep it
            biconnected.
          </p>
          <ul className="def-list">
            {PROPERTIES.map((p) => (
              <li key={p}>
                <span className="def-sym">✓</span>
                <div>{p}</div>
              </li>
            ))}
          </ul>
          <p className="small-note">
            In this example the blocks are A–B–C and C–D–E–F. They share only C.
          </p>
        </div>
      </div>

      <div className="glass panel">
        <p className="panel-kicker">Where it is used</p>
        <h3 className="panel-title">Applications</h3>
        <div className="app-grid app-grid-2">
          {APPLICATIONS.map((a) => (
            <div key={a.title} className="app-item">
              <span className="app-icon" aria-hidden="true">{a.icon}</span>
              <div>
                <p className="app-title">{a.title}</p>
                <p className="body small">{a.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="callout compact">
          <span className="callout-icon">i</span>
          <p>
            A DFS with discovery and low values finds every articulation point in
            <strong> O(V + E)</strong> time. The same pass gives the biconnected components.
          </p>
        </div>
      </div>
    </div>
  )
}
