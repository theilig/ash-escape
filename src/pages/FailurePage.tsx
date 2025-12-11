import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const FailurePage = () => {
  const { startGame } = useGame()
  const navigate = useNavigate()

  const handleRetry = () => {
    startGame()
    navigate('/puzzle/1')
  }

  return (
    <div className="result-page failure">
      <p className="eyebrow">Vault Status</p>
      <h1>Lockdown Engaged</h1>
      <p>
        The Lucid Vault detected your intrusion and sealed the chamber. The good news? Every failed
        breach maps another weakness. Reset the chronometer and strike again.
      </p>
      <button type="button" onClick={handleRetry}>
        Retry mission
      </button>
    </div>
  )
}

export default FailurePage

