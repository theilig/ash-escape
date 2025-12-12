import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PuzzleView from '../components/PuzzleView'
import ChemistryMixingPuzzle from '../components/ChemistryMixingPuzzle'
import { useGame } from '../context/GameContext'

export default function PuzzleSevenPage() {
  const navigate = useNavigate()
  const { completePuzzle, markSuccess } = useGame()
  const [goalsCompleted, setGoalsCompleted] = useState(0)

  const handleGoalCompleted = () => {
    setGoalsCompleted(prev => prev + 1)
  }

  // Check if all 4 goals are completed
  useEffect(() => {
    if (goalsCompleted === 4) {
      completePuzzle(7)
      markSuccess()
      navigate('/success')
    }
  }, [goalsCompleted, completePuzzle, markSuccess, navigate])

  const hints = [
    'First hint for chemistry puzzle',
    'Second hint for chemistry puzzle',
    'Third hint for chemistry puzzle'
  ]

  return (
    <PuzzleView
      title="Door Number Seven"
      prompt="A chemistry lab awaits"
      description=""
      hints={hints}
      onSubmit={() => {}}
      statusMessage=""
    >
      <ChemistryMixingPuzzle onGoalCompleted={handleGoalCompleted} />
    </PuzzleView>
  )
}

