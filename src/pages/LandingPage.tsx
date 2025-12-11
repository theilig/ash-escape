import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  const navigate = useNavigate()

  const handleStart = () => {
    navigate('/puzzle/1')
  }

  return (
    <div className="landing">
      <p className="eyebrow">Cipherworks | Intelligence Briefing</p>
      <h1>Welcome to the Lucid Vault</h1>
      <p>
        You have one hour to breach the Lucid Vault. Each puzzle exposes another layer of the lock.
        Work quickly, share intel with your teammates, and watch the timer—it won&apos;t always be on
        your side.
      </p>
      <p>
        Hints are available, but every clue you reveal teaches the Vault how you think. When you&apos;re
        ready, hit start and the clock will begin immediately.
      </p>
      <button type="button" onClick={handleStart}>
        Start briefing
      </button>
    </div>
  )
}

export default LandingPage

