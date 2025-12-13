import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PuzzleView from '../components/PuzzleView'
import LogicGatesBoard, { evaluateCircuitForNumber } from '../components/LogicGatesBoard'
import { useGame } from '../context/GameContext'

export default function PuzzleSixPage() {
  const navigate = useNavigate()
  const { completePuzzle } = useGame()
  const [statusMessage, setStatusMessage] = useState('')
  const [currentNumber, setCurrentNumber] = useState('')

  const handleSubmit = (attempt: string) => {
    const trimmed = attempt.trim()
    
    // Update the circuit with the current number
    setCurrentNumber(trimmed)
    
    // Check if the number results in W being true
    if (evaluateCircuitForNumber(trimmed)) {
      completePuzzle(5)
      navigate('/puzzle/w/intro')
    } else {
      setStatusMessage('Incorrect')
    }
  }

  const hints = [
    'You can click on the inputs at the top to see what will happen if you change them from true to false and back',
    'Try to figure out which intermediate gates need to be either true or false',
    'Work from the bottom up'
  ]

  return (
    <PuzzleView
      title="Only When All Agree"
      prompt="A circuit board lies before you"
      description=""
      hints={hints}
      onSubmit={handleSubmit}
      statusMessage={statusMessage}
      inputLabel="Enter your answer"
    >
      <LogicGatesBoard testNumber={currentNumber} />
    </PuzzleView>
  )
}

