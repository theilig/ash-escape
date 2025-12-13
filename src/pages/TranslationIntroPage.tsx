import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const TranslationIntroPage = () => {
  const navigate = useNavigate()
  const { pauseGame, resumeGame } = useGame()

  useEffect(() => {
    pauseGame()
  }, [pauseGame])

  const handleNext = () => {
    resumeGame()
    navigate('/puzzle/r')
  }

  return (
    <div className="landing">
      <p>This room is quieter than the last.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Wooden blocks are scattered across a low mat, each one marked with careful symbols—some familiar, some curved, some made of strokes you don't recognize at all. A few blocks share patterns. Others repeat in ways that feel deliberate.</p>
      <p>&nbsp;</p>
      <p>A pair of cats sit opposite each other, batting the blocks back and forth.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>One taps a block once.</p>
      <p>&nbsp;</p>
      <p>Another taps a different block twice.</p>
      <p>&nbsp;</p>
      <p>The first taps again.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>The rhythm continues.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Nearby, a rotating stand slowly turns, revealing the same idea written in different scripts—never the same twice in a row.</p>
      <p>&nbsp;</p>
      <p>Etched into the floor beneath the blocks is a simple phrase:</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>"Some patterns do not belong to a single tongue."</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>One cat curls up and closes its eyes, as if counting in its sleep.</p>
      <p>&nbsp;</p>
      <p>Another watches you intently, tail swaying in a steady, expectant tempo.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Whatever the cats are playing, it isn't random.</p>
      <p>&nbsp;</p>
      <p>And whatever the blocks are saying, they seem to be saying it… again, and again, and again—each time a little longer than before.</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleNext}>
        Next
      </button>
    </div>
  )
}

export default TranslationIntroPage

