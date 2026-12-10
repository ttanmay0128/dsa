import { useMemo } from 'react'
import GraphView from '../components/GraphView'
import TraversalControls from '../components/TraversalControls'
import { useStepper } from '../hooks/useStepper'
import {
  COMPONENT_COLORS,
  buildComponentSteps,
  componentGraph,
  edgeKey,
} from '../data/operations'
import type { SlideProps } from '../types'

const APPLICATIONS = [
  { icon: '◉', title: 'Social networks', text: 'Each component is a separate group of people with no friendship path between groups.' },
  { icon: '⇆', title: 'Computer communication', text: 'A component is a set of machines that can still reach each other.' },
  { icon: '⌁', title: 'Network connectivity analysis', text: 'Count the components to see how many separate networks exist.' },
  { icon: '⊞', title: 'Clusters in graph data', text: 'Components give a first, exact clustering of linked records.' },
]

export default function ComponentsSection(_props: SlideProps) {
  const steps = useMemo(() => buildComponentSteps(), [])
  const { index, playing, play, pause, reset, next, prev, atEnd } = useStepper(steps.length, 850)
  const step = steps[index]

  const nodeColors: Record<string, string> = {}
  for (const [id, c] of Object.entries(step.assignment)) {
    nodeColors[id] = COMPONENT_COLORS[c - 1]
  }

  const edgeColors: Record<string, string> = {}
  for (const e of componentGraph.edges) {
    const c = step.assignment[e.a]
    if (c && step.assignment[e.b] === c) {
      edgeColors[edgeKey(e.a, e.b)] = COMPONENT_COLORS[c - 1]
    }
  }

  const groups = COMPONENT_COLORS.map((color, i) => ({
    color,
    number: i + 1,
    members: componentGraph.nodes
      .filter((n) => step.assignment[n.id] === i + 1)
      .map((n) => n.id),
  })).filter((g) => g.members.length > 0)

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 10 · CONNECTED COMPONENTS
        </p>
        <h2 className="h1">
          One DFS call finds <span className="text-grad">one island</span>.
        </h2>
        <p className="lead">
          A DFS from a vertex reaches every vertex in its component and stops there. Start a
          new DFS at any vertex that is still unvisited, and you have found another
          component.
        </p>
      </header>

      <div className="algo-layout">
        <div className="glass panel visual-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">9 vertices · 3 groups</p>
              <h3 className="panel-title">Watch each component claim its colour</h3>
            </div>
            <span className="tag tag-cyan">
              {step.count} of 3 components found
            </span>
          </div>

          <TraversalControls
            index={index}
            total={steps.length}
            playing={playing}
            atEnd={atEnd}
            onPlay={play}
            onPause={pause}
            onNext={next}
            onPrev={prev}
            onReset={reset}
          />

          <div className="graph-stage traversal-stage">
            <GraphView
              graph={componentGraph}
              current={step.current || null}
              activeEdge={step.activeEdge}
              nodeColors={nodeColors}
              edgeColors={edgeColors}
              radius={5}
            />
            {step.started && step.count > 0 && (
              <span
                className="component-badge"
                style={{ borderColor: COMPONENT_COLORS[step.count - 1] }}
              >
                new DFS call → component {step.count}
              </span>
            )}
          </div>

          <div className="graph-legend">
            <span className="legend"><i className="dot dot-dim" /> unvisited</span>
            {groups.map((g) => (
              <span key={g.number} className="legend">
                <i className="dot" style={{ background: g.color, boxShadow: `0 0 8px ${g.color}` }} />
                component {g.number}
              </span>
            ))}
          </div>

          <div className="step-note" key={index}>
            <span className="step-note-index">{String(index + 1).padStart(2, '0')}</span>
            <p>{step.note}</p>
          </div>
        </div>

        <aside className="algo-side">
          <div className="glass card">
            <p className="panel-kicker">Components found</p>
            <div className="comp-list">
              {groups.map((g) => (
                <div key={g.number} className="comp-row">
                  <span className="comp-swatch" style={{ background: g.color }} />
                  <div className="comp-body">
                    <p className="comp-title">Component {g.number}</p>
                    <p className="comp-members">{g.members.join(', ')}</p>
                  </div>
                  <span className="comp-count">{g.members.length}</span>
                </div>
              ))}
              {groups.length === 0 && <p className="dim small">No vertex visited yet.</p>}
            </div>
            <p className="small-note">
              {step.visited.length} visited · {9 - step.visited.length} unvisited
            </p>
          </div>

          <div className="glass card">
            <p className="panel-kicker">Why a new call?</p>
            <p className="body small">
              DFS cannot leave its component — every edge from a vertex in the component
              leads to another vertex in the same component. So the outer loop must start
              the next search.
            </p>
          </div>

          <div className="glass card final-order-card">
            <p className="panel-kicker">Result</p>
            <p className="final-order">3 components</p>
            <p className="small">A DFS run from A also visits B, C, D. Then E, F, G. Then H, I.</p>
          </div>
        </aside>
      </div>

      <div className="grid-3 concept-row">
        <div className="glass card compact">
          <p className="panel-kicker">Connected graph</p>
          <p className="card-strong">One component</p>
          <p className="body">
            A path joins every pair of vertices. One DFS from any start vertex reaches all of
            them.
          </p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Disconnected graph</p>
          <p className="card-strong">Two or more components</p>
          <p className="body">
            At least one pair of vertices has no path between them. One DFS reaches only part
            of the graph.
          </p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Component</p>
          <p className="card-strong">Maximal connected part</p>
          <p className="body">
            A connected set of vertices that no other vertex can join. Each vertex belongs to
            exactly one component.
          </p>
        </div>
      </div>

      <div className="grid-2">
        <div className="glass panel">
          <p className="panel-kicker">Algorithm</p>
          <h3 className="panel-title">Count and label components</h3>
          <pre className="code-block">
            <code>
{`COMPONENTS(G)
    for each vertex v in G.V
        visited[v] = false
    count = 0
    for each vertex v in G.V
        if visited[v] = false
            count = count + 1
            DFS(v, count)     // visits the whole component

DFS(v, label)
    visited[v] = true
    component[v] = label
    for each w adjacent to v
        if visited[w] = false
            DFS(w, label)`}
            </code>
          </pre>
          <ul className="bullet-list">
            <li>The outer loop runs <span className="mono">|V|</span> times.</li>
            <li>Each vertex is visited once, so the total time is O(V + E).</li>
            <li>The number of DFS calls from the outer loop is the number of components.</li>
            <li>The label written in <span className="mono">component[]</span> identifies the component.</li>
          </ul>
        </div>

        <div className="glass panel">
          <p className="panel-kicker">Where it is used</p>
          <h3 className="panel-title">Applications</h3>
          <div className="app-grid">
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
        </div>
      </div>
    </div>
  )
}
