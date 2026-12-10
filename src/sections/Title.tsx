import GraphView from '../components/GraphView'
import type { GraphDef } from '../data/graphs'
import type { SlideProps } from '../types'

const heroGraph: GraphDef = {
  nodes: [
    { id: 'V1', x: 50, y: 14 },
    { id: 'V2', x: 24, y: 38 },
    { id: 'V3', x: 76, y: 36 },
    { id: 'V4', x: 18, y: 70 },
    { id: 'V5', x: 50, y: 88 },
    { id: 'V6', x: 82, y: 68 },
  ],
  edges: [
    { a: 'V1', b: 'V2' },
    { a: 'V1', b: 'V3' },
    { a: 'V2', b: 'V4' },
    { a: 'V2', b: 'V5' },
    { a: 'V3', b: 'V6' },
    { a: 'V4', b: 'V5' },
    { a: 'V5', b: 'V6' },
    { a: 'V3', b: 'V5' },
  ],
}

export default function TitleSection({ onNext }: SlideProps) {
  return (
    <div className="title-layout">
      <div className="title-copy">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> DATA STRUCTURES &amp; ALGORITHMS
        </p>
        <h1 className="title-main">
          Graphs
          <span className="title-gradient">made visible.</span>
        </h1>
        <p className="title-sub">
          Terminology, representations and traversal — learn by watching the graph think.
        </p>

        <div className="title-pills">
          <span className="pill">13 core terms</span>
          <span className="pill">3 representations</span>
          <span className="pill">DFS &amp; BFS</span>
        </div>

        <div className="title-actions">
          <button className="btn btn-primary btn-lg" onClick={onNext}>
            Begin the session <span aria-hidden="true">→</span>
          </button>
          <span className="title-hint">Interactive · No reading walls</span>
        </div>
      </div>

      <div className="title-visual glass">
        <div className="title-visual-grid">
          <GraphView graph={heroGraph} animateIn />
        </div>
        <div className="title-visual-caption">
          <span className="caption-label">G = (V, E)</span>
          <span className="caption-note">6-node network · 8 edges</span>
        </div>
      </div>
    </div>
  )
}
