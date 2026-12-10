import { useMemo, useState } from 'react'
import GraphView from '../components/GraphView'
import type { GraphDef } from '../data/graphs'
import type { SlideProps } from '../types'

const social: GraphDef = {
  nodes: [
    { id: 'Ava', x: 50, y: 14 },
    { id: 'Ben', x: 22, y: 36 },
    { id: 'Cy', x: 80, y: 36 },
    { id: 'Dee', x: 30, y: 72 },
    { id: 'Eli', x: 72, y: 76 },
  ],
  edges: [
    { a: 'Ava', b: 'Ben' },
    { a: 'Ava', b: 'Cy' },
    { a: 'Ben', b: 'Cy' },
    { a: 'Ben', b: 'Dee' },
    { a: 'Cy', b: 'Eli' },
    { a: 'Dee', b: 'Eli' },
  ],
  adjacency: {
    Ava: ['Ben', 'Cy'],
    Ben: ['Ava', 'Cy', 'Dee'],
    Cy: ['Ava', 'Ben', 'Eli'],
    Dee: ['Ben', 'Eli'],
    Eli: ['Cy', 'Dee'],
  },
}

const undirectedDemo: GraphDef = {
  nodes: [
    { id: 'V1', x: 24, y: 30 },
    { id: 'V2', x: 76, y: 30 },
    { id: 'V3', x: 50, y: 78 },
  ],
  edges: [
    { a: 'V1', b: 'V2' },
    { a: 'V2', b: 'V3' },
  ],
}

export default function IntroSection(_props: SlideProps) {
  const [selected, setSelected] = useState<string | null>('Ava')
  const [directed, setDirected] = useState(false)

  const neighbours = useMemo(
    () => (selected ? social.adjacency![selected] : []),
    [selected]
  )

  const visited = selected ? [selected, ...neighbours] : []

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 1 · INTRODUCTION
        </p>
        <h2 className="h1">
          A graph is <span className="text-grad">relationships</span>, drawn.
        </h2>
        <p className="lead">
          Think of a social network. Each person is a vertex. Each friendship is an edge.
          Together they form a graph — a way to model how things connect.
        </p>
      </header>

      <div className="grid-2-3">
        <div className="glass panel graph-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Live example</p>
              <h3 className="panel-title">A friendship network</h3>
            </div>
            <div className="segmented" role="group" aria-label="Edge type">
              <button
                className={!directed ? 'active' : ''}
                onClick={() => setDirected(false)}
                aria-pressed={!directed}
              >
                Undirected
              </button>
              <button
                className={directed ? 'active' : ''}
                onClick={() => setDirected(true)}
                aria-pressed={directed}
              >
                Directed
              </button>
            </div>
          </div>

          <div className="graph-stage">
            <GraphView
              graph={social}
              directed={directed}
              current={selected}
              highlightNodes={visited}
              highlightEdges={
                selected ? neighbours.map((n) => [selected, n] as [string, string]) : []
              }
              onNodeClick={(id) => setSelected(id)}
              animateIn
            />
          </div>

          <div className="hint-row">
            <span className="hint-icon">⌁</span>
            Click any person to see who they connect to.
          </div>
        </div>

        <div className="side-stack">
          <div className="glass card formula-card">
            <p className="panel-kicker">Formal definition</p>
            <div className="formula">
              G = (V, E)
            </div>
            <ul className="def-list">
              <li>
                <span className="def-sym">V</span>
                <div>
                  <strong>Vertices</strong> — the objects or points. Here: people.
                </div>
              </li>
              <li>
                <span className="def-sym">E</span>
                <div>
                  <strong>Edges</strong> — the links between vertices. Here: friendships.
                </div>
              </li>
            </ul>
          </div>

          <div className="glass card" key={selected ?? 'none'}>
            <p className="panel-kicker">Selected vertex</p>
            <h3 className="panel-title">
              {selected ?? 'None'} <span className="dim">/ neighbours</span>
            </h3>
            <div className="neighbour-row">
              {neighbours.length === 0 && <span className="dim">No neighbours.</span>}
              {neighbours.map((n) => (
                <button key={n} className="node-chip" onClick={() => setSelected(n)}>
                  {n}
                </button>
              ))}
            </div>
            <p className="small-note">
              {selected} has degree {neighbours.length}: {neighbours.length} edge
              {neighbours.length === 1 ? '' : 's'} touch this vertex.
            </p>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <article className="glass card">
          <span className="tag tag-cyan">Undirected edge</span>
          <div className="mini-graph">
            <GraphView graph={undirectedDemo} />
          </div>
          <h3 className="panel-title">Two-way link</h3>
          <p className="body">
            An undirected edge has no arrow. It connects both vertices equally:
            V1–V2 is the same as V2–V1. Friendship works this way — if Ava is a friend of
            Ben, Ben is a friend of Ava.
          </p>
        </article>

        <article className="glass card">
          <span className="tag tag-violet">Directed edge</span>
          <div className="mini-graph">
            <GraphView graph={undirectedDemo} directed />
          </div>
          <h3 className="panel-title">One-way link</h3>
          <p className="body">
            A directed edge has an arrow: V1 → V2 means you can travel from V1 to V2, not
            back. A follow on social media works this way. You can follow someone who does
            not follow you.
          </p>
        </article>
      </div>

      <div className="callout">
        <span className="callout-icon">i</span>
        <p>
          <strong>Directed graph (digraph):</strong> every edge has a direction.
          <strong> Undirected graph:</strong> every edge is a two-way street. The same
          vertices can form different graphs depending on how the edges are defined.
        </p>
      </div>
    </div>
  )
}
