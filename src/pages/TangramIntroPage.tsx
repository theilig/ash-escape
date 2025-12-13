import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const TangramIntroPage = () => {
  const navigate = useNavigate()
  const { startGame } = useGame()

  const handleStart = () => {
    startGame()
    navigate('/puzzle/a')
  }

  return (
    <div className="landing">
      <p>The room looks orderly at first…</p>
      <p>&nbsp;</p>
      <p>Then you notice it.</p>
      <p>&nbsp;</p>
      <p>Flat shapes lie scattered across the floor, edges nudged apart as if something passed through recently. A few pieces overlap at odd angles. Others have been pushed just far enough to break whatever neat arrangement once existed.</p>
      <p>&nbsp;</p>
      <p>On a nearby shelf, a cat stretches, extends one paw, and casually bats a shape so it slides a few inches away.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>The black cat yawns.</p>
      <p>&nbsp;</p>
      <p>A small brass plate beneath the pieces reads:</p>
      <p>&nbsp;</p>
      <p>"We do not knock things over.</p>
      <p>&nbsp;</p>
      <p>We merely improve their position."</p>
      <p>&nbsp;</p>
      <p>The cats watch you closely—</p>
      <p>&nbsp;</p>
      <p>not impatient,</p>
      <p>&nbsp;</p>
      <p>not helpful,</p>
      <p>&nbsp;</p>
      <p>just curious to see whether you can put things back the way they clearly meant them to be.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleStart}>
        Begin
      </button>
    </div>
  )
}

export default TangramIntroPage

