import { useState } from 'react'
import type { SlideProps } from '../types'

type Question = {
  q: string
  options: string[]
  correct: number
  explain: string
}

const QUESTIONS: Question[] = [
  {
    q: 'A path that starts and ends at the same vertex, with no other vertex repeated, is a…',
    options: ['Simple path', 'Cycle', 'Tree', 'Subgraph'],
    correct: 1,
    explain: 'A cycle closes on itself and repeats no other vertex.',
  },
  {
    q: 'An adjacency matrix for V vertices uses how much space?',
    options: ['O(V)', 'O(V + E)', 'O(V²)', 'O(E)'],
    correct: 2,
    explain: 'It stores a cell for every ordered pair of vertices, so V × V cells.',
  },
  {
    q: 'On the sample graph, DFS from V1 gives which order?',
    options: [
      'V1 → V2 → V3 → V4 → V5 → V6 → V7 → V8',
      'V1 → V2 → V4 → V8 → V5 → V6 → V3 → V7',
      'V1 → V2 → V3 → V5 → V4 → V7 → V6 → V8',
      'V1 → V4 → V2 → V8 → V5 → V3 → V6 → V7',
    ],
    correct: 1,
    explain: 'DFS dives V1 → V2 → V4 → V8, backtracks, then continues with V5, V6, V3, V7.',
  },
  {
    q: 'Which structure does BFS use to hold the vertices it has discovered?',
    options: ['Stack', 'Queue', 'Tree', 'Matrix'],
    correct: 1,
    explain: 'BFS uses a FIFO queue, so vertices are processed in discovery order.',
  },
  {
    q: 'Which search guarantees the fewest edges from the source in an unweighted graph?',
    options: ['DFS', 'BFS', 'Both', 'Neither'],
    correct: 1,
    explain: 'BFS reaches each vertex by the shortest number of edges in an unweighted graph.',
  },
  {
    q: 'A tree with n vertices contains exactly how many edges?',
    options: ['n', 'n + 1', 'n − 1', '2n'],
    correct: 2,
    explain: 'A connected graph with no cycles has n − 1 edges.',
  },
]

const RECAP = [
  {
    title: 'Graph',
    text: 'G = (V, E). Vertices are objects, edges are links. Edges may be directed or undirected.',
  },
  {
    title: 'Terminology',
    text: 'Adjacent, incident, multigraph, subgraph, path, length, simple path, cycle, connected, components, tree, strong connectivity, SCC.',
  },
  {
    title: 'Representations',
    text: 'Matrix: O(V²) space, O(1) edge check. Lists: O(V + E) space. Multilists: one shared edge node with two link fields.',
  },
  {
    title: 'Traversal',
    text: 'DFS uses a stack and backtracks. BFS uses a queue and moves level by level. Both take O(V + E) time.',
  },
]

export default function RevisionSection({ onRestart }: SlideProps) {
  const [qi, setQi] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<boolean[]>([])

  const question = QUESTIONS[qi]
  const done = qi >= QUESTIONS.length

  const answer = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    const ok = i === question.correct
    if (ok) setScore((s) => s + 1)
    setAnswered((a) => {
      const copy = [...a]
      copy[qi] = ok
      return copy
    })
  }

  const nextQuestion = () => {
    setPicked(null)
    setQi((i) => i + 1)
  }

  const restartQuiz = () => {
    setQi(0)
    setPicked(null)
    setScore(0)
    setAnswered([])
  }

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 8 · REVISION &amp; CONCLUSION
        </p>
        <h2 className="h1">
          Check what <span className="text-grad">stuck</span>.
        </h2>
        <p className="lead">
          Six quick questions, then a one-screen recap of the whole session.
        </p>
      </header>

      <div className="grid-2 quiz-layout">
        <div className="glass panel quiz-panel">
          <div className="panel-head">
            <div>
              <p className="panel-kicker">Knowledge check</p>
              <h3 className="panel-title">
                {done ? 'Quiz complete' : `Question ${qi + 1} of ${QUESTIONS.length}`}
              </h3>
            </div>
            <span className="tag tag-cyan">Score {score}</span>
          </div>

          {!done ? (
            <>
              <div className="quiz-progress">
                {QUESTIONS.map((_, i) => (
                  <span
                    key={i}
                    className={`quiz-pip ${i === qi ? 'active' : ''} ${answered[i] === true ? 'ok' : answered[i] === false ? 'bad' : ''}`}
                  />
                ))}
              </div>
              <p className="quiz-question">{question.q}</p>
              <div className="quiz-options">
                {question.options.map((opt, i) => {
                  const state =
                    picked === null
                      ? ''
                      : i === question.correct
                        ? 'correct'
                        : i === picked
                          ? 'wrong'
                          : 'muted'
                  return (
                    <button
                      key={opt}
                      className={`quiz-option ${state}`}
                      onClick={() => answer(i)}
                      disabled={picked !== null}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                      <span>{opt}</span>
                    </button>
                  )
                })}
              </div>

              {picked !== null && (
                <div className={`quiz-feedback ${picked === question.correct ? 'ok' : 'bad'}`}>
                  <p className="feedback-title">
                    {picked === question.correct ? 'Correct.' : 'Not quite.'}
                  </p>
                  <p className="body small">{question.explain}</p>
                  <button className="btn btn-primary" onClick={nextQuestion}>
                    {qi === QUESTIONS.length - 1 ? 'See result' : 'Next question'} →
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="quiz-result">
              <p className="result-score">
                {score}<span> / {QUESTIONS.length}</span>
              </p>
              <p className="body">
                {score === QUESTIONS.length
                  ? 'Perfect. You know the material.'
                  : score >= 4
                    ? 'Good work. Review the missed ideas and you are ready.'
                    : 'Review the terminology and traversal sections, then try again.'}
              </p>
              <div className="result-actions">
                <button className="btn btn-primary" onClick={restartQuiz}>Try again</button>
                <button className="btn btn-ghost" onClick={onRestart}>Back to title</button>
              </div>
            </div>
          )}
        </div>

        <div className="glass panel recap-panel">
          <p className="panel-kicker">One-screen recap</p>
          <div className="recap-list">
            {RECAP.map((r, i) => (
              <div key={r.title} className="recap-item">
                <span className="number-badge small-badge">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="recap-title">{r.title}</p>
                  <p className="body small">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="recap-orders">
            <div>
              <span className="panel-kicker">DFS · V1 start</span>
              <p className="mono small">V1 V2 V4 V8 V5 V6 V3 V7</p>
            </div>
            <div>
              <span className="panel-kicker">BFS · V1 start</span>
              <p className="mono small">V1 V2 V3 V4 V5 V6 V7 V8</p>
            </div>
          </div>
        </div>
      </div>

      <div className="conclusion glass">
        <div>
          <p className="panel-kicker">Conclusion</p>
          <h3 className="conclusion-title">
            A graph is only a set of connections. The traversal gives it an order.
          </h3>
          <p className="body">
            Vertices and edges describe the structure. Terminology gives us precise words for
            it. Representations let a computer store it. DFS and BFS let us walk it — one
            dives, one spreads, and both finish in O(V + E).
          </p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={onRestart}>
          Restart the session ↺
        </button>
      </div>

      <footer className="final-footer">
        <span>Graphs · Terminology · Representations · Traversal</span>
        <span className="mono">DSA · Interactive Learning</span>
      </footer>
    </div>
  )
}
