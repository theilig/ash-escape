import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  const navigate = useNavigate()

  const handleStart = () => {
    navigate('/intro')
  }

  return (
    <div className="landing">
      <p className="eyebrow">Cipherworks | Intelligence Briefing</p>
      <h1>The Purradox Palace</h1>
      <p>
        You are trapped inside a mysterious mansion ruled not by humans… but by cats.
      </p>
      <p>
        Every lock, lever, and scratching post hides a puzzle, because cats—naturally—believe numbers are the true toys of the universe.
      </p>
      <button type="button" onClick={handleStart}>
        Next
      </button>
    </div>
  )
}

export default LandingPage

