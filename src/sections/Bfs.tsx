import { useMemo } from 'react'
import GraphView from '../components/GraphView'
import TraversalControls from '../components/TraversalControls'
import { useStepper } from '../hooks/useStepper'
import { buildBfsSteps, traversalGraph } from '../data/graphs'
import type { SlideProps } from '../types'

const BFS_ORDER = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8']

const LEVEL: Record<string, number> = {
  V1: 0,
  V2: 1,
  V3: 1,
  V4: 2,
  V5: 2,
  V6: 2,
  V7: 2,
  V8: 3,
}

const POINTS = [
  { title: 'Uses a queue', text: 'First in, first out. Vertices wait in the order they were discovered.' },
  { title: 'Level by level', text: 'All vertices at distance 1 are visited before any vertex at distance 2.' },
  { title: 'Shortest distance', text: 'In an unweighted graph, BFS reaches every vertex by the fewest edges possible.' },
  { title: 'Network traversal', text: 'Used for shortest paths, web crawlers, social reach and broadcasting.' },
]

export default function BfsSection(_props: SlideProps) {
  const steps = useMemo(() => buildBfsSteps(traversalGraph, 'V1'), [])
  const { index, playing, play, pause, reset, next, prev, atEnd } = useStepper(steps.length, 1350)
  const step = steps[index]

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 6 · BREADTH FIRST SEARCH
        </p>
        <h2 className="h1">
          BFS: spread <span className="text-grad">layer by layer</span>.
        </h2>
        <p className="lead">
          Breadth First Search visits every neighbour of the current vertex before it moves
          one level deeper. A queue keeps the order.
        </p>
      </header>

      <div className="algo-layout">
        <div className="glass panel visual-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Animated traversal · start V1</p>
              <h3 className="panel-title">Watch the queue control the wave</h3>
            </div>
            <span className="tag tag-violet">Queue · FIFO</span>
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
            accent="violet"
          />

          <div className="graph-stage traversal-stage">
            <GraphView
              graph={traversalGraph}
              visited={step.visited}
              current={step.current}
              activeEdges={step.activeEdges}
              radius={5.2}
            />
            <span className="level-badge">
              {atEnd ? 'traversal complete' : `Level ${LEVEL[step.current] ?? 0}`}
            </span>
          </div>

          <div className="order-strip">
            <span className="order-label">Visit order</span>
            <div className="order-chips">
              {BFS_ORDER.map((v, i) => {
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
          <div className="glass card queue-card">
            <p className="panel-kicker">Queue · FIFO</p>
            <div className="queue-head">
              <span className="order-label">Front → rear</span>
              <span className="mono small">{step.queue?.length ?? 0} waiting</span>
            </div>
            <div className="queue">
              {step.queue && step.queue.length > 0 ? (
                step.queue.map((v, i) => (
                  <span
                    key={`${v}-${i}`}
                    className={`queue-item ${step.newlyQueued?.includes(v) ? 'new' : ''} ${i === 0 ? 'front' : ''}`}
                  >
                    {v}
                    {i === 0 && <span className="queue-front-tag">front</span>}
                  </span>
                ))
              ) : (
                <span className="queue-empty">queue empty</span>
              )}
            </div>
            <p className="step-note inline" key={index}>
              <span className="step-note-index">{String(index + 1).padStart(2, '0')}</span>
              <span>{step.note}</span>
            </p>
          </div>

          <div className="glass card">
            <p className="panel-kicker">Level map</p>
            <div className="level-list">
              {[0, 1, 2, 3].map((lvl) => (
                <div key={lvl} className="level-row">
                  <span className="level-tag">L{lvl}</span>
                  <div className="level-nodes">
                    {BFS_ORDER.filter((v) => LEVEL[v] === lvl).map((v) => (
                      <span
                        key={v}
                        className={`level-chip ${step.visited.includes(v) ? 'reached' : ''}`}
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="small-note">Each level is fully visited before the next one starts.</p>
          </div>

          <div className="glass card">
            <p className="panel-kicker">Visited set</p>
            <div className="visited-chips">
              {step.visited.map((v, i) => (
                <span key={v} className="visited-chip violet">
                  <span>{i + 1}</span>
                  {v}
                </span>
              ))}
              {step.visited.length === 0 && <span className="dim">none yet</span>}
            </div>
            <p className="small-note">{step.visited.length} of 8 vertices visited.</p>
          </div>

          <div className="glass card final-order-card">
            <p className="panel-kicker">Final BFS order</p>
            <p className="final-order">
              V1 → V2 → V3 → V4 → V5 → V6 → V7 → V8
            </p>
          </div>
        </aside>
      </div>

      <div className="grid-3 concept-row">
        <div className="glass card compact">
          <p className="panel-kicker">Full form</p>
          <p className="card-strong">Breadth First Search</p>
          <p className="body">A traversal that explores all vertices at the present depth before going deeper.</p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Core rule</p>
          <p className="card-strong">Queue · FIFO</p>
          <p className="body">Vertices are enqueued when discovered and dequeued in the same order.</p>
        </div>
        <div className="glass card compact">
          <p className="panel-kicker">Guarantee</p>
          <p className="card-strong">Fewest edges first</p>
          <p className="body">In an unweighted graph, the first arrival at a vertex uses the shortest path.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="glass panel">
          <p className="panel-kicker">Algorithm</p>
          <h3 className="panel-title">BFS from a start vertex</h3>
          <pre className="code-block">
            <code>
{`BFS(v)
    mark v as visited
    enqueue v into queue Q
    while Q is not empty
        u = dequeue Q
        print u
        for each w adjacent to u
            if w is not visited
                mark w visited
                enqueue w into Q`}
            </code>
          </pre>
          <ul className="bullet-list">
            <li>The start vertex enters the queue first and leaves first.</li>
            <li>A vertex is marked when it is enqueued, so it enters the queue only once.</li>
            <li>All edges of one level are processed before the next level begins.</li>
            <li>Every vertex and edge is examined once: time O(V + E).</li>
          </ul>
        </div>

        <div className="glass panel">
          <p className="panel-kicker">Key points</p>
          <h3 className="panel-title">Why BFS is useful</h3>
          <div className="app-grid">
            {POINTS.map((p) => (
              <div key={p.title} className="app-item">
                <span className="app-icon" aria-hidden="true">◈</span>
                <div>
                  <p className="app-title">{p.title}</p>
                  <p className="body small">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="callout compact">
            <span className="callout-icon">i</span>
            <p>
              On this graph, BFS reaches V8 in 3 edges: V1 → V2 → V4 → V8. DFS also reaches
              V8, but it is not designed to find the shortest route.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
