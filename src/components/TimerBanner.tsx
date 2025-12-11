import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const formatTime = (milliseconds: number) => {
  const totalSeconds = Math.ceil(milliseconds / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const parts = [minutes.toString().padStart(2, '0'), seconds.toString().padStart(2, '0')]
  if (hours > 0) {
    parts.unshift(hours.toString().padStart(2, '0'))
  }

  return parts.join(':')
}

const TimerBanner = () => {
  const { status, timeRemaining } = useGame()
  const navigate = useNavigate()

  useEffect(() => {
    if (status === 'failure') {
      navigate('/failure', { replace: true })
    }
  }, [navigate, status])

  return (
    <div className="timer-banner">
      <div className="timer-content">
        <span className="timer-label">Time remaining</span>
        <span className="timer-value">{formatTime(timeRemaining)}</span>
      </div>
    </div>
  )
}

export default TimerBanner

