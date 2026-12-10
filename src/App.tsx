import { useEffect, useRef, useState } from 'react'
import Background from './components/Background'
import TitleSection from './sections/Title'
import IntroSection from './sections/Intro'
import TerminologySection from './sections/Terminology'
import RepresentationsSection from './sections/Representations'
import TraversalIntroSection from './sections/TraversalIntro'
import DfsSection from './sections/Dfs'
import BfsSection from './sections/Bfs'
import CompareSection from './sections/Compare'
import RevisionSection from './sections/Revision'
import OperationsIntroSection from './sections/OperationsIntro'
import ComponentsSection from './sections/Components'
import SpanningSection from './sections/Spanning'
import BiconnectedSection from './sections/Biconnected'

const SECTIONS = [
  { id: 'title', label: 'Graph Lab', Comp: TitleSection },
  { id: 'intro', label: 'Introduction', Comp: IntroSection },
  { id: 'terminology', label: 'Terminology', Comp: TerminologySection },
  { id: 'representations', label: 'Representations', Comp: RepresentationsSection },
  { id: 'traversal', label: 'Traversal', Comp: TraversalIntroSection },
  { id: 'dfs', label: 'Depth First Search', Comp: DfsSection },
  { id: 'bfs', label: 'Breadth First Search', Comp: BfsSection },
  { id: 'compare', label: 'DFS vs BFS', Comp: CompareSection },
  { id: 'revision', label: 'Revision', Comp: RevisionSection },
  { id: 'operations', label: 'Elementary Operations', Comp: OperationsIntroSection },
  { id: 'components', label: 'Connected Components', Comp: ComponentsSection },
  { id: 'spanning', label: 'Spanning Trees', Comp: SpanningSection },
  { id: 'biconnected', label: 'Biconnected Components', Comp: BiconnectedSection },
]

export default function App() {
  const [index, setIndex] = useState(0)
  const mainRef = useRef<HTMLElement>(null)
  const total = SECTIONS.length
  const active = SECTIONS[index]

  const go = (i: number) => setIndex(Math.max(0, Math.min(total - 1, i)))
  const next = () => go(index + 1)
  const prev = () => go(index - 1)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        go(index + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        go(index - 1)
      } else if (e.key === 'Home') {
        go(0)
      } else if (e.key === 'End') {
        go(total - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, total])

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
    window.scrollTo({ top: 0 })
  }, [index])

  return (
    <div className="app">
      <Background />

      <header className="topbar">
        <div className="brand" onClick={() => go(0)} role="button" tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && go(0)}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            GRAPH<span>LAB</span>
          </span>
        </div>

        <div className="topbar-progress" aria-hidden="true">
          <div className="topbar-progress-fill" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>

        <div className="topbar-meta">
          <span className="section-count">
            {String(index + 1).padStart(2, '0')} <span>/ {String(total).padStart(2, '0')}</span>
          </span>
          <span className="topbar-label">{active.label}</span>
        </div>
      </header>

      <main className="deck" ref={mainRef}>
        <section className="slide" key={active.id}>
          <active.Comp onNext={next} onPrev={prev} onRestart={() => go(0)} />
        </section>
      </main>

      <nav className="navbar" aria-label="Presentation navigation">
        <button className="nav-btn" onClick={prev} disabled={index === 0} aria-label="Previous section">
          <span aria-hidden="true">←</span> Prev
        </button>

        <div className="nav-dots">
          {SECTIONS.map((s, i) => (
            <button
              key={s.id}
              className={`nav-dot ${i === index ? 'active' : ''} ${i < index ? 'done' : ''}`}
              onClick={() => go(i)}
              aria-label={`Go to ${s.label}`}
              aria-current={i === index ? 'step' : undefined}
              title={s.label}
            />
          ))}
        </div>

        <button className="nav-btn" onClick={next} disabled={index === total - 1} aria-label="Next section">
          Next <span aria-hidden="true">→</span>
        </button>
      </nav>

      <p className="key-hint">
        Use <kbd>←</kbd> <kbd>→</kbd> to move between sections
      </p>
    </div>
  )
}
