import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const LogoIntroPage = () => {
  const navigate = useNavigate()
  const { pauseGame, resumeGame } = useGame()

  useEffect(() => {
    pauseGame()
  }, [pauseGame])

  const handleNext = () => {
    resumeGame()
    navigate('/puzzle/d')
  }

  return (
    <div className="landing">
      <p>A wide table fills the center of the room, covered in maps, notes, and thin strings stretched between small wooden markers.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Each marker bears a name—short, elegant, and oddly familiar. Some begin the same way your math books once did. Others feel like they belong on old signs, half-erased by time.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>A cat bats at a loose string, sending it sliding across several locations in a slow, deliberate arc. The path changes. The knot tightens. The cat seems pleased.</p>
      <p>&nbsp;</p>
      <p>Tacked to the wall is a note written in tidy handwriting:</p>
      <p>&nbsp;</p>
      <p>"A proper outing begins at home.</p>
      <p>&nbsp;</p>
      <p>It ends there too.</p>
      <p>&nbsp;</p>
      <p>Everything in between should be… efficient."</p>
      <p>&nbsp;</p>
      <p>Below it, in messier script:</p>
      <p>&nbsp;</p>
      <p>"Names matter. Order matters."</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleNext}>
        Next
      </button>
    </div>
  )
}

export default LogoIntroPage

