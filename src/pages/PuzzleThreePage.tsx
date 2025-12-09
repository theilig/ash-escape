import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import PuzzleView from '../components/PuzzleView'
import TangramBoard from '../components/TangramBoard'

const PuzzleThreePage = () => {
  const { completePuzzle } = useGame()
  const navigate = useNavigate()

  const handleSubmit = () => {
    completePuzzle(1)
    navigate('/puzzle/2')
  }

  return (
    <PuzzleView
      title="Door Number One"
      prompt="Assemble the tangram to unlock the seal"
      description=""
      hints={[]}
      onSubmit={handleSubmit}
      inputLabel=""
    >
      <TangramBoard />
    </PuzzleView>
  )
}

export default PuzzleThreePage

