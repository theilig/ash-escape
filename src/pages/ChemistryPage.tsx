import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PuzzleView from '../components/PuzzleView'
import ChemistryMixingPuzzle from '../components/ChemistryMixingPuzzle'
import { useGame } from '../context/GameContext'

export default function ChemistryPage() {
  const navigate = useNavigate()
  const { completePuzzle } = useGame()
  const [goalsCompleted, setGoalsCompleted] = useState(0)

  const handleGoalCompleted = () => {
    setGoalsCompleted(prev => prev + 1)
  }

  // Check if all 4 goals are completed
  useEffect(() => {
    if (goalsCompleted === 4) {
      completePuzzle(2)
      navigate('/puzzle/d/intro')
    }
  }, [goalsCompleted, completePuzzle, navigate])

  const hints = [
    'Sometimes only 1 ingredient is enough, sometimes you need 2 or 3',
    'Too much or too little catalyst can be a problem',
    'Make sure to get the temperature right first'
  ]

  return (
    <PuzzleView
      title="Curiosity Near the Counter"
      prompt="A chemistry lab awaits"
      description=""
      hints={hints}
      onSubmit={() => {}}
      inputLabel=""
      statusMessage=""
    >
      <ChemistryMixingPuzzle onGoalCompleted={handleGoalCompleted} />
    </PuzzleView>
  )
}

