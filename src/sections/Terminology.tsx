import { useState } from 'react'
import GraphView from '../components/GraphView'
import { TERMS } from '../data/terms'
import type { SlideProps } from '../types'

export default function TerminologySection(_props: SlideProps) {
  const [activeId, setActiveId] = useState(TERMS[0].id)
  const [revealed, setRevealed] = useState(false)
  const [seen, setSeen] = useState<string[]>([TERMS[0].id])

  const term = TERMS.find((t) => t.id === activeId)!
  const index = TERMS.findIndex((t) => t.id === activeId)

  const select = (id: string) => {
    setActiveId(id)
    setRevealed(false)
    setSeen((s) => (s.includes(id) ? s : [...s, id]))
  }

  const step = (dir: number) => {
    const next = (index + dir + TERMS.length) % TERMS.length
    select(TERMS[next].id)
  }

  return (
    <div className="section-stack">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> PART 2 · GRAPH TERMINOLOGY
        </p>
        <h2 className="h1">
          The words we use to <span className="text-grad">describe graphs</span>.
        </h2>
        <p className="lead">
          Pick a term, study its diagram, then reveal the definition.
          <span className="seen-count"> {seen.length} / {TERMS.length} explored</span>
        </p>
      </header>

      <div className="term-workspace">
        <aside className="term-index glass" aria-label="Terminology list">
          <div className="term-index-head">
            <span>Concepts</span>
            <span className="mono">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className="term-index-list">
            {TERMS.map((t, i) => (
              <button
                key={t.id}
                className={`term-btn ${t.id === activeId ? 'active' : ''} ${seen.includes(t.id) ? 'seen' : ''}`}
                onClick={() => select(t.id)}
                aria-pressed={t.id === activeId}
              >
                <span className="term-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="term-btn-name">{t.name}</span>
                {seen.includes(t.id) && <span className="term-tick" aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>
        </aside>

        <article className="glass term-detail" key={term.id}>
          <div className="term-detail-head">
            <div>
              <p className="panel-kicker">Term {String(index + 1).padStart(2, '0')}</p>
              <h3 className="term-title">{term.name}</h3>
              <p className="term-tagline">{term.tagline}</p>
            </div>
            <div className="step-arrows">
              <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous term">←</button>
              <button className="icon-btn" onClick={() => step(1)} aria-label="Next term">→</button>
            </div>
          </div>

          <div className="term-body">
            <div className="term-figure">
              <GraphView
                graph={term.graph}
                directed={term.directed}
                highlightNodes={term.highlightNodes}
                dimNodes={term.dimNodes}
                highlightEdges={term.highlightEdges}
                radius={5.4}
              />
              <p className="figure-caption">{term.diagramNote}</p>
            </div>

            <div className="term-explainer">
              {!revealed ? (
                <button className="reveal-card" onClick={() => setRevealed(true)}>
                  <span className="reveal-icon">◈</span>
                  <span className="reveal-title">Reveal the definition</span>
                  <span className="reveal-sub">Read the diagram first. Then tap here.</span>
                </button>
              ) : (
                <div className="reveal-content">
                  <div className="def-block">
                    <p className="def-label">Definition</p>
                    <p className="body">{term.definition}</p>
                  </div>
                  <div className="def-block simple-block">
                    <p className="def-label">In simple words</p>
                    <p className="body">{term.simple}</p>
                  </div>
                  <div className="example-block">
                    <span className="example-tag">Example</span>
                    <p className="body">{term.example}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="term-footer">
            <div className="term-progress" aria-hidden="true">
              <span style={{ width: `${((index + 1) / TERMS.length) * 100}%` }} />
            </div>
            <span className="small-note">Click a term on the left to explore another concept.</span>
          </div>
        </article>
      </div>
    </div>
  )
}
