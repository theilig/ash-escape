import { Outlet, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import TimerBanner from './TimerBanner'
import { useGame } from '../context/GameContext'

const PuzzleLayout = () => {
  const { status, startGame } = useGame()
  const navigate = useNavigate()

  useEffect(() => {
    if (status === 'idle') {
      // Start the game when entering puzzle area for the first time
      startGame()
    }

    if (status === 'success') {
      navigate('/success', { replace: true })
    }
  }, [navigate, status, startGame])

  return (
    <div className="puzzle-layout">
      <TimerBanner />
      <main className="puzzle-main">
        <Outlet />
      </main>
    </div>
  )
}

export default PuzzleLayout

