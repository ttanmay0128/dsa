import type { SlideProps } from '../types'

const ROWS = [
  {
    label: 'Full form',
    dfs: 'Depth First Search',
    bfs: 'Breadth First Search',
  },
  {
    label: 'Traversal strategy',
    dfs: 'Go as deep as possible along one branch, then return.',
    bfs: 'Visit all vertices at the current level, then move deeper.',
  },
  {
    label: 'Data structure',
    dfs: 'Stack — the system call stack through recursion.',
    bfs: 'Queue — first in, first out.',
  },
  {
    label: 'Order of visiting',
    dfs: 'V1 → V2 → V4 → V8 → V5 → V6 → V3 → V7',
    bfs: 'V1 → V2 → V3 → V4 → V5 → V6 → V7 → V8',
  },
  {
    label: 'Memory usage',
    dfs: 'Holds the current path. O(V) worst case, less on wide graphs.',
    bfs: 'Holds the frontier. O(V); a wide graph fills the queue.',
  },
  {
    label: 'Shortest path',
    dfs: 'Not guaranteed. The first route found may be long.',
    bfs: 'Guaranteed in an unweighted graph: fewest edges.',
  },
  {
    label: 'Backtracking',
    dfs: 'Yes — it is the central idea of the method.',
    bfs: 'No — it never moves backwards; it moves outward.',
  },
  {
    label: 'Time complexity',
    dfs: 'O(V + E)',
    bfs: 'O(V + E)',
    strong: true,
  },
  {
    label: 'Suitable applications',
    dfs: 'Components, cycle detection, SCC, topological sort, mazes.',
    bfs: 'Shortest path in unweighted graphs, level order, web crawling, broadcasting.',
  },
  {
    label: 'Implementation',
    dfs: 'Recursive, or an explicit stack in a loop.',
    bfs: 'Iterative loop with a queue.',
  },
]

export default function CompareSection(_props: SlideProps) {
  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 7 · DFS vs BFS
        </p>
        <h2 className="h1">
          Same graph. <span className="text-grad">Two orders.</span>
        </h2>
        <p className="lead">
          Both searches visit every vertex once and cost O(V + E) time. They differ in the
          shape of the search, the structure they use and what they can promise.
        </p>
      </header>

      <div className="compare-hero">
        <div className="glass card compare-card">
          <div className="compare-head">
            <span className="tag tag-cyan">DFS</span>
            <span className="mono">stack</span>
          </div>
          <div className="depth-visual" aria-hidden="true">
            <div className="depth-lane">
              {['V1', 'V2', 'V4', 'V8'].map((v, i) => (
                <span key={v} className="depth-node" style={{ animationDelay: `${i * 220}ms` }}>
                  {v}
                </span>
              ))}
            </div>
            <span className="depth-arrow">↓ dive</span>
            <span className="depth-arrow back">↺ backtrack</span>
          </div>
          <p className="final-order small">V1 → V2 → V4 → V8 → V5 → V6 → V3 → V7</p>
          <p className="body small">Finds one deep route. Reverses at dead ends.</p>
        </div>

        <div className="glass card compare-card">
          <div className="compare-head">
            <span className="tag tag-violet">BFS</span>
            <span className="mono">queue</span>
          </div>
          <div className="levels-visual" aria-hidden="true">
            <div className="level-line"><span className="level-tag">L0</span><span className="level-chip reached">V1</span></div>
            <div className="level-line"><span className="level-tag">L1</span><span className="level-chip reached">V2</span><span className="level-chip reached">V3</span></div>
            <div className="level-line"><span className="level-tag">L2</span><span className="level-chip">V4</span><span className="level-chip">V5</span><span className="level-chip">V6</span><span className="level-chip">V7</span></div>
            <div className="level-line"><span className="level-tag">L3</span><span className="level-chip">V8</span></div>
          </div>
          <p className="final-order small">V1 → V2 → V3 → V4 → V5 → V6 → V7 → V8</p>
          <p className="body small">Sweeps each distance layer before the next.</p>
        </div>
      </div>

      <div className="glass panel compare-panel">
        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Comparison</th>
                <th scope="col"><span className="tag tag-cyan">DFS</span></th>
                <th scope="col"><span className="tag tag-violet">BFS</span></th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label} className={r.strong ? 'strong-row' : ''}>
                  <th scope="row">{r.label}</th>
                  <td className={r.strong ? 'mono' : ''}>{r.dfs}</td>
                  <td className={r.strong ? 'mono' : ''}>{r.bfs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="complexity-row">
        <div className="glass card complexity-card">
          <span className="panel-kicker">DFS time</span>
          <p className="complexity">O(V + E)</p>
          <p className="small-note">Each vertex and edge is handled once.</p>
        </div>
        <div className="glass card complexity-card">
          <span className="panel-kicker">BFS time</span>
          <p className="complexity">O(V + E)</p>
          <p className="small-note">Each vertex and edge is handled once.</p>
        </div>
        <div className="glass card complexity-card">
          <span className="panel-kicker">Space</span>
          <p className="complexity">O(V)</p>
          <p className="small-note">Stack depth for DFS, queue width for BFS.</p>
        </div>
      </div>

      <div className="callout">
        <span className="callout-icon">i</span>
        <p>
          Both complexities assume an adjacency list. With an adjacency matrix, scanning
          every row costs O(V²), so traversal becomes O(V²). Choose DFS for structure and
          cycles; choose BFS for distance and levels.
        </p>
      </div>
    </div>
  )
}
