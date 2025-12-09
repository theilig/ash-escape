import type { ReactNode } from 'react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

type GameStatus = 'idle' | 'running' | 'success' | 'failure'

interface ProgressState {
  solvedCount: number
  lastSolvedAt: number | null
  lastVelocity: number
}

interface GameContextValue {
  status: GameStatus
  timeRemaining: number
  totalDuration: number
  totalPuzzles: number
  solvedCount: number
  startGame: () => void
  completePuzzle: (nextSolvedCount: number) => void
  markSuccess: () => void
  forceFailure: () => void
}

const INITIAL_DURATION_MS = 60 * 60 * 1000
const TOTAL_PUZZLES = 3
const MIN_RATE = 2 / 3
const MAX_RATE = 2
const TARGET_VELOCITY = TOTAL_PUZZLES / (INITIAL_DURATION_MS / 1000)

const defaultProgress: ProgressState = {
  solvedCount: 0,
  lastSolvedAt: null,
  lastVelocity: TARGET_VELOCITY,
}

const GameContext = createContext<GameContextValue | undefined>(undefined)

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<GameStatus>('idle')
  const [timeRemaining, setTimeRemaining] = useState(INITIAL_DURATION_MS)
  const [progress, setProgress] = useState<ProgressState>(defaultProgress)

  const statusRef = useRef(status)
  const progressRef = useRef(progress)

  useEffect(() => {
    statusRef.current = status
  }, [status])

  useEffect(() => {
    progressRef.current = progress
  }, [progress])

  useEffect(() => {
    if (status !== 'running') return

    const timerId = window.setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          if (statusRef.current === 'running') {
            setStatus('failure')
          }
          return 0
        }

        const rate = computeRate(prev, progressRef.current)
        const next = Math.max(prev - 1000 * rate, 0)

        if (next === 0 && statusRef.current === 'running') {
          setStatus('failure')
        }

        return next
      })
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [status])

  const startGame = useCallback(() => {
    setStatus('running')
    setTimeRemaining(INITIAL_DURATION_MS)
    setProgress({
      solvedCount: 0,
      lastSolvedAt: Date.now(),
      lastVelocity: TARGET_VELOCITY,
    })
  }, [])

  const completePuzzle = useCallback((nextSolvedCount: number) => {
    setProgress((prev) => {
      if (nextSolvedCount <= prev.solvedCount) {
        return prev
      }

      const now = Date.now()
      const deltaSolved = nextSolvedCount - prev.solvedCount
      const referenceTimestamp = prev.lastSolvedAt ?? now
      const deltaSeconds = Math.max((now - referenceTimestamp) / 1000, 0.001)
      const velocity = deltaSolved / deltaSeconds

      return {
        solvedCount: Math.min(nextSolvedCount, TOTAL_PUZZLES),
        lastSolvedAt: now,
        lastVelocity: velocity,
      }
    })
  }, [])

  const markSuccess = useCallback(() => {
    setStatus('success')
  }, [])

  const forceFailure = useCallback(() => {
    setStatus('failure')
  }, [])

  const value = useMemo<GameContextValue>(
    () => ({
      status,
      timeRemaining,
      totalDuration: INITIAL_DURATION_MS,
      totalPuzzles: TOTAL_PUZZLES,
      solvedCount: progress.solvedCount,
      startGame,
      completePuzzle,
      markSuccess,
      forceFailure,
    }),
    [completePuzzle, markSuccess, progress.solvedCount, startGame, status, timeRemaining]
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export const useGame = (): GameContextValue => {
  const context = useContext(GameContext)

  if (!context) {
    throw new Error('useGame must be used within a GameProvider')
  }

  return context
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const computeRate = (remainingMs: number, progress: ProgressState) => {
  const remainingRatio = remainingMs / INITIAL_DURATION_MS
  const timeUsedRatio = 1 - remainingRatio
  const progressRatio = progress.solvedCount / TOTAL_PUZZLES
  const paceDelta = progressRatio - timeUsedRatio
  const paceAdjustment = -paceDelta * 0.5

  const velocityDelta = progress.lastVelocity - TARGET_VELOCITY
  const velocityAdjustment = -velocityDelta * 0.2

  const rawRate = 1 + paceAdjustment + velocityAdjustment
  return clamp(rawRate, MIN_RATE, MAX_RATE)
}

