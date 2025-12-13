import type { ReactNode } from 'react'
import { useState } from 'react'
import { useGame } from '../context/GameContext'

interface PuzzleViewProps {
  title: string
  prompt: string
  description?: string
  hints?: ReactNode[]
  onSubmit: (attempt: string) => void
  children?: ReactNode
  inputLabel?: string
  statusMessage?: ReactNode
}

const PuzzleView = ({
  title,
  prompt,
  description,
  hints = [],
  onSubmit,
  children,
  inputLabel = 'Your working space',
  statusMessage,
}: PuzzleViewProps) => {
  const [attempt, setAttempt] = useState('')
  const [revealedHints, setRevealedHints] = useState(0)
  const [lastRevealTime, setLastRevealTime] = useState<number | null>(null)
  const { timeRemaining, totalDuration } = useGame()

  const elapsedMs = totalDuration - timeRemaining
  
  // First hint requires 1 minute elapsed
  // Subsequent hints require 1 minute since last reveal
  const canRevealNext = (() => {
    if (revealedHints >= hints.length) return false
    if (revealedHints === 0) {
      return elapsedMs >= 60000
    }
    if (lastRevealTime === null) return false
    const timeSinceLastReveal = elapsedMs - lastRevealTime
    return timeSinceLastReveal >= 60000
  })()

  const allHintsRevealed = revealedHints >= hints.length
  
  const nextUnlockMs = (() => {
    if (allHintsRevealed) return 0
    if (revealedHints === 0) {
      return Math.max(60000 - elapsedMs, 0)
    }
    if (lastRevealTime === null) return 0
    const timeSinceLastReveal = elapsedMs - lastRevealTime
    return Math.max(60000 - timeSinceLastReveal, 0)
  })()

  const handleRevealHint = () => {
    if (canRevealNext) {
      setRevealedHints((value) => Math.min(value + 1, hints.length))
      setLastRevealTime(elapsedMs)
    }
  }

  const formatCountdown = (milliseconds: number) => {
    const totalSeconds = Math.ceil(milliseconds / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    if (minutes > 0) {
      return `${minutes}m ${seconds.toString().padStart(2, '0')}s`
    }
    return `${seconds}s`
  }

  return (
    <section className="puzzle-card">
      <header>
        <h2>{title}</h2>
        <p className="puzzle-subtitle">{prompt}</p>
      </header>

      {description && <p className="puzzle-description">{description}</p>}

      {children}

      {inputLabel && inputLabel.trim() !== '' && inputLabel !== 'check' && (
        <label className="puzzle-input">
          <span>{inputLabel}</span>
          <textarea
            value={attempt}
            onChange={(event) => setAttempt(event.target.value)}
            placeholder="Enter your answer here..."
            rows={5}
          />
        </label>
      )}

      <div className="puzzle-actions">
        {hints.length > 0 && (
          <div className="hint-action">
            <button
              type="button"
              className="ghost"
              onClick={handleRevealHint}
              disabled={!canRevealNext || allHintsRevealed}
            >
              {allHintsRevealed ? 'All hints revealed' : 'Reveal next hint'}
            </button>
            {!canRevealNext && !allHintsRevealed && (
              <span className="hint-lock-message">
                Next hint unlocks in {formatCountdown(nextUnlockMs)}
              </span>
            )}
          </div>
        )}
        {inputLabel && inputLabel.trim() !== '' && inputLabel === 'check' && (
          <button type="button" onClick={() => onSubmit('')}>
            Check
          </button>
        )}
        {inputLabel && inputLabel.trim() !== '' && inputLabel !== 'check' && (
          <button type="button" onClick={() => onSubmit(attempt)}>
            Submit solution
          </button>
        )}
      </div>

      {statusMessage && <div className="puzzle-status">{statusMessage}</div>}

      {revealedHints > 0 && (
        <div className="hint-panel">
          {hints.slice(0, revealedHints).map((hint, index) => (
            <div key={index} className="hint-item">
              <p className="hint-label">Hint {index + 1}</p>
              {hint}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default PuzzleView

