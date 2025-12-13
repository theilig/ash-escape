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

type GameStatus = 'idle' | 'running' | 'paused' | 'success' | 'failure'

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
  pauseGame: () => void
  resumeGame: () => void
  completePuzzle: (nextSolvedCount: number) => void
  markSuccess: () => void
  forceFailure: () => void
}

const INITIAL_DURATION_MS = 60 * 60 * 1000
const TOTAL_PUZZLES = 6
const MIN_RATE = 0.5  // Timer ticks at least 1 second per 2 real seconds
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
  const gameStartTimeRef = useRef<number | null>(null)
  const rafIdRef = useRef<number | null>(null)
  const lastUpdateTimeRef = useRef<number>(Date.now())

  const statusRef = useRef(status)
  const progressRef = useRef(progress)

  useEffect(() => {
    statusRef.current = status
  }, [status])

  useEffect(() => {
    progressRef.current = progress
  }, [progress])

  useEffect(() => {
    // Only run the animation loop when status is 'running'
    if (status !== 'running') {
      // Stop the loop if it was running
      if (rafIdRef.current !== null) {
        console.log('Status changed to', status, '- stopping animation loop')
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      return
    }

    // Status is 'running' - start the loop if not already running
    if (rafIdRef.current !== null) {
      console.log('Animation loop already running')
      return
    }

    console.log('Starting requestAnimationFrame loop for status:', status)
    lastUpdateTimeRef.current = Date.now()
    
    const tick = () => {
      // Double-check status
      if (statusRef.current !== 'running') {
        console.log('Status changed to', statusRef.current, 'stopping loop')
        rafIdRef.current = null
        return
      }
      
      const now = Date.now()
      const realElapsed = now - lastUpdateTimeRef.current
      lastUpdateTimeRef.current = now
      
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          if (statusRef.current === 'running') {
            setStatus('failure')
          }
          return 0
        }

        const rate = computeRate(prev, progressRef.current)
        const gameTimeElapsed = realElapsed * rate
        const next = Math.max(prev - gameTimeElapsed, 0)

        if (next === 0 && statusRef.current === 'running') {
          setStatus('failure')
        }

        return next
      })

      // Schedule next frame only if still running
      if (statusRef.current === 'running') {
        rafIdRef.current = requestAnimationFrame(tick)
      } else {
        rafIdRef.current = null
      }
    }

    // Start the loop
    rafIdRef.current = requestAnimationFrame(tick)
    console.log('Animation loop started')

    // Cleanup when status changes or unmount
    return () => {
      console.log('Cleaning up animation frame', rafIdRef.current)
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
    }
  }, [status]) // Depend on status so it restarts/stops when status changes

  const startGame = useCallback(() => {
    const initialProgress = {
      solvedCount: 0,
      lastSolvedAt: null,
      lastVelocity: TARGET_VELOCITY,
    }
    gameStartTimeRef.current = Date.now()
    setStatus('running')
    setTimeRemaining(INITIAL_DURATION_MS)
    setProgress(initialProgress)
  }, [])

  const pauseGame = useCallback(() => {
    setStatus('paused')
  }, [])

  const resumeGame = useCallback(() => {
    setStatus('running')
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
      pauseGame,
      resumeGame,
      completePuzzle,
      markSuccess,
      forceFailure,
    }),
    [completePuzzle, markSuccess, pauseGame, progress.solvedCount, resumeGame, startGame, status, timeRemaining]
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
  // Safety check: ensure we have valid inputs
  if (!isFinite(remainingMs) || remainingMs < 0) return 1
  if (!progress || typeof progress.solvedCount !== 'number') return 1
  
  const remainingRatio = remainingMs / INITIAL_DURATION_MS
  const timeUsedRatio = 1 - remainingRatio
  const progressRatio = progress.solvedCount / TOTAL_PUZZLES
  const paceDelta = progressRatio - timeUsedRatio
  const paceAdjustment = -paceDelta * 0.5

  const velocityDelta = progress.lastVelocity - TARGET_VELOCITY
  const velocityAdjustment = -velocityDelta * 0.2

  const rawRate = 1 + paceAdjustment + velocityAdjustment
  
  // Ensure rate is always a valid number
  if (!isFinite(rawRate) || isNaN(rawRate)) return 1
  
  return clamp(rawRate, MIN_RATE, MAX_RATE)
}

