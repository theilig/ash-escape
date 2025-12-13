import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const ChemistryIntroPage = () => {
  const navigate = useNavigate()
  const { pauseGame, resumeGame } = useGame()

  useEffect(() => {
    pauseGame()
  }, [pauseGame])

  const handleNext = () => {
    resumeGame()
    navigate('/puzzle/n')
  }

  return (
    <div className="landing">
      <p>The next room smells faintly of metal, chalk, and something sweet you can't quite identify.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Glass vessels line a low counter—some clear, some clouded, some faintly warm to the touch. A few have been tipped just enough that their contents swirl lazily inside.</p>
      <p>&nbsp;</p>
      <p>A cat sits among them, tail wrapped neatly around its paws, watching a thin stream of liquid drip from one container into another.</p>
      <p>&nbsp;</p>
      <p>Plink.</p>
      <p>&nbsp;</p>
      <p>The cat's ears flick.</p>
      <p>&nbsp;</p>
      <p>A warning label hangs crooked on the wall, scratched and faded:</p>
      <p>&nbsp;</p>
      <p>"Do not mix unless you are prepared for the consequences."</p>
      <p>&nbsp;</p>
      <p>Another note, clearly added later in claw marks, reads:</p>
      <p>&nbsp;</p>
      <p>"Also: we mix everything."</p>
      <p>&nbsp;</p>
      <p>The cats have already tested some combinations.</p>
      <p>&nbsp;</p>
      <p>Some left residue.</p>
      <p>&nbsp;</p>
      <p>Some left heat.</p>
      <p>&nbsp;</p>
      <p>Some left nothing at all.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>They look to you now, as if to say—</p>
      <p>&nbsp;</p>
      <p>Surely you can do better than knocking it over at random.</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleNext}>
        Next
      </button>
    </div>
  )
}

export default ChemistryIntroPage

