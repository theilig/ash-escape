import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PuzzleView from '../components/PuzzleView'
import GridBoard from '../components/GridBoard'
import { useGame } from '../context/GameContext'

export default function PuzzleOnePage() {
  const navigate = useNavigate()
  const { completePuzzle } = useGame()
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = (attempt: string) => {
    const trimmed = attempt.trim()
    
    // TODO: Add solution validation logic
    if (trimmed === 'TEMP_SOLUTION') {
      completePuzzle(1)
      navigate('/puzzle/2')
    } else {
      setStatusMessage('Incorrect')
    }
  }

  const hints = [
    'First hint for grid puzzle',
    'Second hint for grid puzzle',
    'Third hint for grid puzzle'
  ]

  return (
    <PuzzleView
      title="Door Number One"
      prompt="Five grids appear before you"
      description=""
      hints={hints}
      onSubmit={handleSubmit}
      statusMessage={statusMessage}
      inputLabel="Enter your answer"
    >
      <GridBoard />
    </PuzzleView>
  )
}
