import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import PuzzleView from '../components/PuzzleView'
import TangramBoard from '../components/TangramBoard'

const PuzzleThreePage = () => {
  const { completePuzzle } = useGame()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState<string | null>(null)

  const handleSubmit = (attempt: string) => {
    const normalized = attempt.trim().toUpperCase()
    if (normalized === 'CANDLES') {
      setFeedback(null)
      completePuzzle(3)
      navigate('/puzzle/4')
    } else {
      setFeedback('Incorrect. Try again.')
    }
  }

  return (
    <PuzzleView
      title="Door Number Three"
      prompt=""
      description=""
      hints={[
        <p key="hint-1">CNDESLA seems like a weird password</p>,
        <p key="hint-2">My birtthday wish would be to know the answer</p>,
        <p key="hint-3">maybe make an object that will spell out the answer</p>,
      ]}
      onSubmit={handleSubmit}
      inputLabel="Enter the solution"
      statusMessage={feedback ? <p className="puzzle-feedback">{feedback}</p> : null}
    >
      <TangramBoard />
    </PuzzleView>
  )
}

export default PuzzleThreePage
