import { useMemo } from 'react'
import GraphView from '../components/GraphView'
import TraversalControls from '../components/TraversalControls'
import { useStepper } from '../hooks/useStepper'
import { buildDfsSteps, traversalGraph } from '../data/graphs'
import type { SlideProps } from '../types'

const DFS_ORDER = ['V1', 'V2', 'V4', 'V8', 'V5', 'V6', 'V3', 'V7']

const APPLICATIONS = [
  { icon: '◉', title: 'Connected components', text: 'One DFS from a vertex reaches its whole component. Repeat for unvisited vertices to count them.' },
  { icon: '⟳', title: 'Cycle detection', text: 'A back edge to a vertex that is still on the recursion stack proves a cycle.' },
  { icon: '⇄', title: 'Strongly connected components', text: 'Two passes of DFS (as in Kosaraju’s algorithm) split a digraph into SCCs.' },
  { icon: '⋔', title: 'Topological sorting', text: 'Finish times from DFS give a valid order for a directed acyclic graph.' },
  { icon: '⌘', title: 'Maze and path problems', text: 'DFS explores one route fully, then backs out and tries another.' },
]

export default function DfsSection(_props: SlideProps) {
  const steps = useMemo(() => buildDfsSteps(traversalGraph, 'V1'), [])
  const { index, playing, play, pause, reset, next, prev, atEnd } = useStepper(steps.length, 1250)
  const step = steps[index]

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 5 · DEPTH FIRST SEARCH
        </p>
        <h2 className="h1">
          DFS: go <span className="text-grad">deep</span>, then back out.
        </h2>
        <p className="lead">
          Depth First Search follows one path as far as it can, then backtracks to the last
          vertex with an unvisited neighbour.
        </p>
      </header>

      <div className="algo-layout">
        <div className="glass panel visual-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Animated traversal · start V1</p>
              <h3 className="panel-title">Watch the search dive and backtrack</h3>
            </div>
            <span className="tag tag-cyan">visited[] starts all false</span>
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
              graph={traversalGraph}
              visited={step.visited}
              current={step.current}
              activeEdge={step.activeEdge}
              backtrackTo={step.backtrackTo}
              radius={5.2}
            />
            {step.backtrackTo && (
              <span className="backtrack-badge">
                ↺ backtracking to {step.backtrackTo}
              </span>
            )}
          </div>

          <div className="graph-legend">
            <span className="legend"><i className="dot dot-blue" /> current vertex</span>
            <span className="legend"><i className="dot dot-cyan" /> visited</span>
            <span className="legend"><i className="dot dot-dim" /> not visited</span>
            <span className="legend"><i className="dot dot-violet" /> backtrack target</span>
          </div>

          <div className="step-note" key={index}>
            <span className="step-note-index">{String(index + 1).padStart(2, '0')}</span>
            <p>{step.note}</p>
          </div>

          <div className="order-strip">
            <span className="order-label">Visit order</span>
            <div className="order-chips">
              {DFS_ORDER.map((v, i) => {
                const reached = step.visited.includes(v)
                return (
                  <span
                    key={v}
                    className={`order-chip ${reached ? 'reached' : ''} ${step.current === v ? 'current' : ''}`}
                  >
                    <span className="order-idx">{i + 1}</span>
                    {v}
                  </span>
                )
              })}
            </div>
          </div>
        </div>

        <aside className="algo-side">
          <div className="glass card">
            <p className="panel-kicker">Recursion stack</p>
            <div className="call-stack">
              {step.stack && step.stack.length > 0 ? (
                [...step.stack].reverse().map((v, i) => (
                  <div key={v} className={`stack-frame ${i === 0 ? 'top' : ''}`}>
                    <span className="stack-name">DFS({v})</span>
                    {i === 0 && <span className="stack-tag">top</span>}
                  </div>
                ))
              ) : (
                <div className="stack-empty">stack empty</div>
              )}
              <div className="stack-base">bottom</div>
            </div>
          </div>

          <div className="glass card">
            <p className="panel-kicker">Visited set</p>
            <div className="visited-chips">
              {step.visited.map((v, i) => (
                <span key={v} className="visited-chip">
                  <span>{i + 1}</span>
                  {v}
                </span>
              ))}
              {step.visited.length === 0 && <span className="dim">none yet</span>}
            </div>
            <p className="small-note">
              {step.visited.length} of 8 vertices visited.
            </p>
          </div>

          <div className="glass card final-order-card">
            <p className="panel-kicker">Final DFS order</p>
            <p className="final-order">
              V1 → V2 → V4 → V8 → V5 → V6 → V3 → V7
            </p>
          </div>
        </aside>
      </div>

      <div className="grid-3 concept-row">
        <div className="glass card compact">
          <p className="panel-kicker">Full form</p>
          <p className="card-strong">Depth First Search</p>
          <p className="body">A traversal that explores each branch to its deepest point before returning.</p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Core rule</p>
          <p className="card-strong">Recursion · stack</p>
          <p className="body">The recursion stack remembers the path. The top of the stack is the current vertex.</p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Backtracking</p>
          <p className="card-strong">When no way is left</p>
          <p className="body">If every neighbour of v is visited, DFS returns to the vertex that called v.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="glass panel">
          <p className="panel-kicker">Algorithm</p>
          <h3 className="panel-title">DFS from a start vertex</h3>
          <pre className="code-block">
            <code>
{`DFS(v)
    visited[v] = true
    print v
    for each vertex w adjacent to v
        if visited[w] = false
            DFS(w)`}
            </code>
          </pre>
          <ul className="bullet-list">
            <li>The first call is <span className="mono">DFS(V1)</span>.</li>
            <li>A vertex is marked the moment it is entered, so it is never visited twice.</li>
            <li>When the loop ends, control returns to the caller — that is backtracking.</li>
            <li>Every vertex and every edge is examined once: time O(V + E).</li>
          </ul>
        </div>

        <div className="glass panel">
          <p className="panel-kicker">Why DFS matters</p>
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
            <p className="small-note">
              These uses depend on DFS marking visited vertices and keeping its recursion path.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
