import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const SuccessPage = () => {
  const { startGame } = useGame()
  const navigate = useNavigate()

  const handleReplay = () => {
    startGame()
    navigate('/puzzle/1')
  }

  return (
    <div className="result-page success">
      <p className="eyebrow">Vault Status</p>
      <h1>Access Granted</h1>
      <p>The final lock clicks open.</p>
      <p>&nbsp;</p>
      <p>The room grows quiet.</p>
      <p>&nbsp;</p>
      <p>One by one, the cats stop what they're doing.</p>
      <p>&nbsp;</p>
      <p>The black cat from before pads forward and studies you carefully.</p>
      <p>&nbsp;</p>
      <p>Then—</p>
      <p>&nbsp;</p>
      <p>It nods.</p>
      <p>&nbsp;</p>
      <p>The mechanical voice returns:</p>
      <p>&nbsp;</p>
      <p>"Puzzle completion verified."</p>
      <p>&nbsp;</p>
      <p>"Mathematical competence… acceptable."</p>
      <p>&nbsp;</p>
      <p>The door swings open, flooding the room with light.</p>
      <p>&nbsp;</p>
      <p>As you step toward freedom, a small bell jingles behind you.</p>
      <p>&nbsp;</p>
      <p>The black cat sits proudly atop a stack of solved equations.</p>
      <p>&nbsp;</p>
      <p>"Mrrrow," it says again.</p>
      <p>&nbsp;</p>
      <p>A final plaque slides into view:</p>
      <p>&nbsp;</p>
      <p>"You may leave…</p>
      <p>&nbsp;</p>
      <p>…but remember:</p>
      <p>&nbsp;</p>
      <p>the cats were always better at math than you thought."</p>
      <p>&nbsp;</p>
      <p>The door closes softly behind you.</p>
      <p>&nbsp;</p>
      <p>Somewhere inside the palace, a laser pointer clicks on.</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleReplay}>
        Run it back
      </button>
    </div>
  )
}

export default SuccessPage

