import { useCallback, useEffect, useState } from 'react'

export function useStepper(total: number, interval = 1200) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    if (index >= total - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => setIndex((i) => Math.min(i + 1, total - 1)), interval)
    return () => window.clearTimeout(timer)
  }, [playing, index, total, interval])

  const play = useCallback(() => {
    setIndex((i) => (i >= total - 1 ? 0 : i))
    setPlaying(true)
  }, [total])

  const pause = useCallback(() => setPlaying(false), [])
  const reset = useCallback(() => {
    setPlaying(false)
    setIndex(0)
  }, [])
  const next = useCallback(() => {
    setPlaying(false)
    setIndex((i) => Math.min(i + 1, total - 1))
  }, [total])
  const prev = useCallback(() => {
    setPlaying(false)
    setIndex((i) => Math.max(i - 1, 0))
  }, [])

  return { index, playing, play, pause, reset, next, prev, atEnd: index >= total - 1 }
}
