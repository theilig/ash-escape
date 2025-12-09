import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import PuzzleView from '../components/PuzzleView'
import { useGame } from '../context/GameContext'
import FibonacciDragPuzzle from '../components/FibonacciDragPuzzle'
import type { FibonacciDragHandle } from '../components/FibonacciDragPuzzle'

const PuzzleTwoPage = () => {
  const { completePuzzle } = useGame()
  const navigate = useNavigate()
  const puzzleRef = useRef<FibonacciDragHandle>(null)

  const handleSubmit = async (_attempt: string) => {
    const ok = await puzzleRef.current?.startVerification()
    if (ok) {
      completePuzzle(2)
      navigate('/puzzle/3')
    }
  }

  return (
    <PuzzleView
      title="Door Number Two"
      prompt="There is a box that can store 50 blocks, and next to it a set of blocks"
      description=""
      hints={[]}
      onSubmit={handleSubmit}
      inputLabel=""
    >
      <FibonacciDragPuzzle ref={puzzleRef} />
    </PuzzleView>
  )
}

export default PuzzleTwoPage

