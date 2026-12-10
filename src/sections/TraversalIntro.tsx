import { useState } from 'react'
import GraphView from '../components/GraphView'
import { traversalGraph } from '../data/graphs'
import type { SlideProps } from '../types'

export default function TraversalIntroSection(_props: SlideProps) {
  const [picked, setPicked] = useState<string>('V1')
  const neighbours = traversalGraph.adjacency![picked]

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 4 · GRAPH TRAVERSAL
        </p>
        <h2 className="h1">
          Visiting the graph <span className="text-grad">without getting lost</span>.
        </h2>
        <p className="lead">
          Graph traversal means visiting every vertex of a graph, exactly once, by moving
          along its edges. The order of visits is the traversal.
        </p>
      </header>

      <div className="grid-2-3">
        <div className="glass panel graph-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Sample graph · 8 vertices</p>
              <h3 className="panel-title">The graph used for both searches</h3>
            </div>
            <span className="tag tag-cyan">Start vertex V1</span>
          </div>
          <GraphView
            graph={traversalGraph}
            current={picked}
            highlightNodes={[picked, ...neighbours]}
            highlightEdges={neighbours.map((n) => [picked, n] as [string, string])}
            onNodeClick={setPicked}
            radius={5.2}
            animateIn
          />
          <p className="hint-row">
            <span className="hint-icon">⌁</span> Click a vertex to see the edges you can follow next.
          </p>
        </div>

        <div className="side-stack">
          <div className="glass card">
            <p className="panel-kicker">At vertex {picked}</p>
            <h3 className="panel-title">Neighbours</h3>
            <div className="neighbour-row">
              {neighbours.map((n) => (
                <button key={n} className="node-chip" onClick={() => setPicked(n)}>
                  {n}
                </button>
              ))}
            </div>
            <p className="small-note">
              From {picked} you can step to {neighbours.join(' or ')}. The search must
              remember which vertices are already visited.
            </p>
          </div>

          <div className="glass card">
            <p className="panel-kicker">The loop problem</p>
            <h3 className="panel-title">Why we need visited[]</h3>
            <p className="body">
              This graph has cycles. Without a visited mark, a search could move
              V1 → V2 → V1 → V2 … forever. Mark a vertex when you first enter it, then
              never enter it again.
            </p>
            <div className="loop-demo" aria-hidden="true">
              <span className="loop-node">V1</span>
              <span className="loop-arrow">→</span>
              <span className="loop-node">V2</span>
              <span className="loop-arrow back">↺</span>
              <span className="loop-node">V1</span>
              <span className="dim">… endless</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-3">
        <div className="glass card">
          <span className="number-badge">01</span>
          <h3 className="panel-title">Visit every vertex</h3>
          <p className="body">
            Traversal gives a systematic way to reach all vertices — useful for search,
            counting components and checking connectivity.
          </p>
        </div>
        <div className="glass card">
          <span className="number-badge">02</span>
          <h3 className="panel-title">Avoid repeated paths</h3>
          <p className="body">
            A visited array stops the search from re-entering a vertex. This is what makes
            traversal stop in a graph with cycles.
          </p>
        </div>
        <div className="glass card">
          <span className="number-badge">03</span>
          <h3 className="panel-title">Two techniques</h3>
          <p className="body">
            Depth First Search dives deep and backtracks. Breadth First Search fans out level
            by level. Both take O(V + E) time on an adjacency list.
          </p>
        </div>
      </div>

      <div className="two-techniques">
        <div className="glass card technique">
          <div className="technique-visual dfs-visual" aria-hidden="true">
            <span>V1</span><i>→</i><span>V2</span><i>→</i><span>V4</span><i>→</i><span>V8</span>
            <b>↺ backtrack</b>
          </div>
          <h3 className="panel-title">Depth First Search</h3>
          <p className="body">
            Follow one edge as far as possible. At a dead end, return to the last vertex with
            an unexplored neighbour.
          </p>
          <span className="tag tag-cyan">stack / recursion</span>
        </div>
        <div className="glass card technique">
          <div className="technique-visual bfs-visual" aria-hidden="true">
            <span>V1</span><i>→</i><span>V2 · V3</span><i>→</i><span>V4 · V5 · V6 · V7</span>
          </div>
          <h3 className="panel-title">Breadth First Search</h3>
          <p className="body">
            Visit every neighbour of the current vertex first. Then move to the next level of
            distance from the start.
          </p>
          <span className="tag tag-violet">queue</span>
        </div>
      </div>
    </div>
  )
}
