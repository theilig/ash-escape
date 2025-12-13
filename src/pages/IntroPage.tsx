import { useNavigate } from 'react-router-dom'

const IntroPage = () => {
  const navigate = useNavigate()

  const handleNext = () => {
    navigate('/puzzle/a/intro')
  }

  return (
    <div className="landing">
      <p>You wake to the sound of gentle purring… and the sharp click of a door locking.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>As your eyes adjust, you realize you are not alone.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Cats.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Dozens of them.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>They lounge atop bookshelves, curl around chalkboards filled with equations, and bat lazily at dangling keys—just out of reach.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>A sleek black cat hops onto a pedestal and stares directly at you.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>"Mrrrow," it says.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>A mechanical voice echoes through the room:</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>"Welcome, Human. You have entered the Purradox Palace."</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>"To escape, you must prove your worth."</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>"Solve our puzzles. Decode our numbers. Respect the math."</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>A nearby plaque reads:</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>"Only those who think logically, count carefully, and land on their feet will be released."</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>The cats blink in unison.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>The timer starts.</p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      <p>Good luck. Don't knock anything off the table.</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleNext}>
        Next
      </button>
    </div>
  )
}

export default IntroPage

