import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import PuzzleView from '../components/PuzzleView'
import FibonacciDragPuzzle from '../components/FibonacciDragPuzzle'

export type FibonacciDragHandle = {
  startVerification: () => Promise<boolean>
}

const TranslationPage = () => {
  const { completePuzzle } = useGame()
  const navigate = useNavigate()
  const puzzleRef = useRef<FibonacciDragHandle>(null)
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = async () => {
    if (puzzleRef.current) {
      const isCorrect = await puzzleRef.current.startVerification()
      if (isCorrect) {
        completePuzzle(4)
        navigate('/puzzle/e/intro')
      } else {
        setStatusMessage('Check your arrangement')
      }
    }
  }

  return (
    <PuzzleView
      title="Things That Grow the Same Way Everywhere"
      prompt="There is a box that can store 50 blocks, and next to it a set of blocks"
      description=""
      hints={[
        'When you submit the first blocks light up when they are correct',
        'With one exception each group is higher than the one before',
        'The groups don\'t grow linearly, but they don\'t double either',
      ]}
      onSubmit={handleSubmit}
      inputLabel="check"
      statusMessage={statusMessage}
    >
      <FibonacciDragPuzzle ref={puzzleRef} />
    </PuzzleView>
  )
}

export default TranslationPage
