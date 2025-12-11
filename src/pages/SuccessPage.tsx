import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const SuccessPage = () => {
  const { startGame } = useGame()
  const navigate = useNavigate()

  const handleReplay = () => {
    startGame()
    navigate('/puzzle/1')
  }

  return (
    <div className="result-page success">
      <p className="eyebrow">Vault Status</p>
      <h1>Access Granted</h1>
      <p>
        You stabilized the relay, bypassed the Lucid Vault, and lived to decipher another day. The
        system is already rebuilding—want to take it down again?
      </p>
      <button type="button" onClick={handleReplay}>
        Run it back
      </button>
    </div>
  )
}

export default SuccessPage

