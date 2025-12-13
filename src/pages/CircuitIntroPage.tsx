import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const CircuitIntroPage = () => {
  const navigate = useNavigate()
  const { pauseGame, resumeGame } = useGame()

  useEffect(() => {
    pauseGame()
  }, [pauseGame])

  const handleNext = () => {
    resumeGame()
    navigate('/puzzle/e')
  }

  return (
    <div className="landing">
      <p>The air hums softly here.</p>
      <p>&nbsp;</p>
      <p>Metal panels line the walls, etched with clean lines and branching paths that lead from one symbol to the next. Some paths glow faintly. Others remain dark, waiting.</p>
      <p>&nbsp;</p>
      <p>A series of strange devices sit mounted along the circuit—each one simple on its own, yet oddly stubborn when taken together. Wires loop between them in careful patterns, as if someone expected the flow to be questioned.</p>
      <p>&nbsp;</p>
      <p>A cat sits atop the highest panel, tail flicking back and forth in time with the hum.</p>
      <p>&nbsp;</p>
      <p>Each flick causes a light somewhere else to blink.</p>
      <p>&nbsp;</p>
      <p>Another cat presses two paw pads down at once on a pressure plate. Nothing happens. It presses one. A light flashes, then fades.</p>
      <p>&nbsp;</p>
      <p>A small plaque beneath the final device reads:</p>
      <p>&nbsp;</p>
      <p>"We are not convinced by maybes."</p>
      <p>&nbsp;</p>
      <p>"Only certainty passes."</p>
      <p>&nbsp;</p>
      <p>The last mechanism remains dark—</p>
      <p>&nbsp;</p>
      <p>not broken,</p>
      <p>&nbsp;</p>
      <p>not locked,</p>
      <p>&nbsp;</p>
      <p>just… unconvinced.</p>
      <p>&nbsp;</p>
      <p>The cats wait, unblinking, as if they already know that this room is less about force—</p>
      <p>&nbsp;</p>
      <p>and more about agreement.</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleNext}>
        Next
      </button>
    </div>
  )
}

export default CircuitIntroPage

