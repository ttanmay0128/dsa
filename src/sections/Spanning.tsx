import { useMemo, useState } from 'react'
import GraphView from '../components/GraphView'
import TraversalControls from '../components/TraversalControls'
import { useStepper } from '../hooks/useStepper'
import {
  FOUR_CANDIDATES,
  TREE_STEPS,
  analyseSubset,
  fourVertexGraph,
  spanningGraph,
  type TreeStep,
} from '../data/operations'
import type { SlideProps } from '../types'

const PROPERTIES = [
  'It contains all n vertices of the graph.',
  'It is connected: a path joins every pair of vertices.',
  'It contains no cycle.',
  'It has exactly n − 1 edges.',
  'Removing any edge disconnects it.',
  'Adding any extra edge creates a cycle.',
]

const APPLICATIONS = [
  { icon: '⇆', title: 'Communication networks', text: 'Keep the links that join every site with the fewest lines.' },
  { icon: '⌖', title: 'Connecting cities', text: 'The cheapest set of roads that still reaches every city.' },
  { icon: '⊞', title: 'Network topology design', text: 'A loop-free backbone for switches and routers.' },
  { icon: '⌁', title: 'Electrical circuits', text: 'Model a wiring plan that reaches every terminal without a loop.' },
]

const TOTAL_EDGES = TREE_STEPS[TREE_STEPS.length - 1].dropped.length + 5

export default function SpanningSection(_props: SlideProps) {
  const steps = useMemo<TreeStep[]>(() => TREE_STEPS, [])
  const { index, playing, play, pause, reset, next, prev, atEnd } = useStepper(steps.length, 1300)
  const step = steps[index]

  const [picked, setPicked] = useState<[string, string][]>([
    ['A', 'B'],
    ['B', 'C'],
    ['C', 'D'],
  ])
  const report = analyseSubset(fourVertexGraph, picked)
  const isSpanningTree = report.connected && report.count === 3 && report.cycles === 0

  const toggle = (edge: [string, string]) => {
    setPicked((cur) => {
      const exists = cur.some((e) => e[0] === edge[0] && e[1] === edge[1])
      return exists ? cur.filter((e) => !(e[0] === edge[0] && e[1] === edge[1])) : [...cur, edge]
    })
  }

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 11 · SPANNING TREES
        </p>
        <h2 className="h1">
          All vertices. <span className="text-grad">No cycles.</span> n − 1 edges.
        </h2>
        <p className="lead">
          A spanning tree is a tree inside a connected graph that still touches every vertex.
          It keeps the graph connected with the fewest possible edges.
        </p>
      </header>

      <div className="algo-layout">
        <div className="glass panel visual-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">6 vertices · 8 edges · 3 cycles</p>
              <h3 className="panel-title">Keep the tree edges, drop the rest</h3>
            </div>
            <span className={`status-pill ${step.phase === 'done' ? 'ok' : ''}`}>
              {step.kept.length} kept · {step.dropped.length} removed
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
              graph={spanningGraph}
              treeEdges={step.kept}
              fadedEdges={step.dropped}
              radius={5}
            />
            <span className="tree-badge">{step.title}</span>
          </div>

          <div className="graph-legend">
            <span className="legend"><i className="dot" style={{ background: '#34d399', boxShadow: '0 0 8px #34d399' }} /> tree edge</span>
            <span className="legend"><i className="dot dot-blue" /> unused edge</span>
            <span className="legend"><i className="dot dot-dim" /> removed edge</span>
          </div>

          <div className="step-note" key={index}>
            <span className="step-note-index">{String(index + 1).padStart(2, '0')}</span>
            <p>{step.note}</p>
          </div>

          <div className="formula-band">
            <div className="formula-cell">
              <span className="panel-kicker">Vertices</span>
              <span className="formula-num">6</span>
            </div>
            <span className="formula-op">−</span>
            <div className="formula-cell">
              <span className="panel-kicker">One less</span>
              <span className="formula-num">1</span>
            </div>
            <span className="formula-op">=</span>
            <div className="formula-cell highlight">
              <span className="panel-kicker">Tree edges</span>
              <span className="formula-num">5</span>
            </div>
          </div>
        </div>

        <aside className="algo-side">
          <div className="glass card">
            <p className="panel-kicker">Live counts</p>
            <div className="count-rows">
              <div className="count-row">
                <span className="count-label">Vertices n</span>
                <span className="count-value">6</span>
              </div>
              <div className="count-row">
                <span className="count-label">Edges in graph</span>
                <span className="count-value">{TOTAL_EDGES}</span>
              </div>
              <div className="count-row ok">
                <span className="count-label">Edges in tree</span>
                <span className="count-value">{step.kept.length}</span>
              </div>
              <div className="count-row">
                <span className="count-label">Edges removed</span>
                <span className="count-value">{step.dropped.length}</span>
              </div>
            </div>
            <p className="small-note">Every edge that is not in the tree closes a cycle.</p>
          </div>

          <div className="glass card final-order-card">
            <p className="panel-kicker">The rule</p>
            <p className="formula">n − 1</p>
            <p className="small">
              A connected graph with n vertices needs at least n − 1 edges. A tree uses
              exactly that many, so it has no edge to spare.
            </p>
          </div>

          <div className="glass card">
            <p className="panel-kicker">Properties</p>
            <ul className="def-list">
              {PROPERTIES.map((p) => (
                <li key={p}>
                  <span className="def-sym">✓</span>
                  <div>{p}</div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="grid-2">
        <div className="glass panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Playground · 4 vertices</p>
              <h3 className="panel-title">Build a spanning tree (3 edges)</h3>
            </div>
            <span className={`status-pill ${isSpanningTree ? 'ok' : 'warn'}`}>
              {isSpanningTree ? 'spanning tree ✓' : report.connected ? 'connected · not a tree' : 'not connected'}
            </span>
          </div>

          <div className="tree-playground">
            <div className="graph-stage traversal-stage">
              <GraphView
                graph={fourVertexGraph}
                treeEdges={picked}
                fadedEdges={FOUR_CANDIDATES.filter((e) => !picked.some((p) => p[0] === e[0] && p[1] === e[1]))}
                radius={6}
              />
            </div>

            <div className="edge-toggle-list">
              {FOUR_CANDIDATES.map((e) => {
                const on = picked.some((p) => p[0] === e[0] && p[1] === e[1])
                return (
                  <button
                    key={`${e[0]}-${e[1]}`}
                    className={`edge-toggle ${on ? 'on' : ''}`}
                    onClick={() => toggle(e)}
                    aria-pressed={on}
                  >
                    <span className="edge-toggle-name">{e[0]} — {e[1]}</span>
                    <span className="edge-toggle-state">{on ? 'in tree' : 'off'}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="playground-stats">
            <span className={`stat ${report.count === 3 ? 'ok' : ''}`}>{report.count} edges</span>
            <span className={`stat ${report.connected ? 'ok' : 'bad'}`}>{report.connected ? 'connected' : 'disconnected'}</span>
            <span className={`stat ${report.cycles === 0 ? 'ok' : 'bad'}`}>{report.cycles} cycles</span>
          </div>
          <p className="small-note">
            Turn edges on and off. With all 4 vertices, 3 edges and no cycle you have a
            spanning tree. A 4th edge always adds a cycle.
          </p>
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
          <div className="callout compact">
            <span className="callout-icon">i</span>
            <p>
              Add weights to the edges and the cheapest spanning tree becomes the
              <strong> minimum spanning tree</strong>. Kruskal and Prim build it.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
