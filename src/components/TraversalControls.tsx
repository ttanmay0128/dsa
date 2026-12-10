type Props = {
  index: number
  total: number
  playing: boolean
  atEnd: boolean
  onPlay: () => void
  onPause: () => void
  onNext: () => void
  onPrev: () => void
  onReset: () => void
  accent?: 'cyan' | 'violet'
}

export default function TraversalControls({
  index,
  total,
  playing,
  atEnd,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onReset,
  accent = 'cyan',
}: Props) {
  return (
    <div className={`controls ${accent === 'violet' ? 'controls-violet' : ''}`}>
      <div className="controls-main">
        <button
          className="btn btn-primary"
          onClick={playing ? onPause : onPlay}
          aria-label={playing ? 'Pause animation' : atEnd ? 'Replay animation' : 'Play animation'}
        >
          {playing ? (
            <>
              <span className="ico-pause" aria-hidden="true" /> Pause
            </>
          ) : (
            <>
              <span className="ico-play" aria-hidden="true" /> {atEnd ? 'Replay' : 'Play'}
            </>
          )}
        </button>
        <button className="icon-btn" onClick={onPrev} disabled={index === 0} aria-label="Previous step">
          ←
        </button>
        <button className="icon-btn" onClick={onNext} disabled={atEnd} aria-label="Next step">
          →
        </button>
        <button className="btn btn-ghost" onClick={onReset} aria-label="Reset animation">
          Reset
        </button>
      </div>
      <div className="controls-meter">
        <span className="mono">
          Step {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <div className="meter">
          <span
            style={{ width: `${((index + 1) / total) * 100}%` }}
            className={accent === 'violet' ? 'violet' : ''}
          />
        </div>
      </div>
    </div>
  )
}
