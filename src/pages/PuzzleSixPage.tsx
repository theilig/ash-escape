import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PuzzleView from '../components/PuzzleView'
import LogicGatesBoard from '../components/LogicGatesBoard'
import { useGame } from '../context/GameContext'

export default function PuzzleSixPage() {
  const navigate = useNavigate()
  const { completePuzzle, markSuccess } = useGame()
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = (attempt: string) => {
    const trimmed = attempt.trim().toUpperCase()
    
    // TODO: Add solution validation logic
    if (trimmed === 'TEMP_SOLUTION') {
      completePuzzle(6)
      markSuccess()
      navigate('/success')
    } else {
      setStatusMessage('Incorrect')
    }
  }

  const hints = [
    'First hint for logic gates puzzle',
    'Second hint for logic gates puzzle',
    'Third hint for logic gates puzzle'
  ]

  return (
    <PuzzleView
      title="Door Number Six"
      prompt="A circuit board lies before you"
      description=""
      hints={hints}
      onSubmit={handleSubmit}
      statusMessage={statusMessage}
      inputLabel="Enter your answer"
    >
      <LogicGatesBoard />
    </PuzzleView>
  )
}

