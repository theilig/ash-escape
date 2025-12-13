import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const PasswordIntroPage = () => {
  const navigate = useNavigate()
  const { pauseGame, resumeGame } = useGame()

  useEffect(() => {
    pauseGame()
  }, [pauseGame])

  const handleNext = () => {
    resumeGame()
    navigate('/puzzle/w')
  }

  return (
    <div className="landing">
      <p>The room narrows into something unmistakably modern.</p>
      <p>&nbsp;</p>
      <p>A single terminal glows softly on a desk that has been thoroughly claimed by cat hair. The screen shows a familiar request:</p>
      <p>&nbsp;</p>
      <p>Change Password</p>
      <p>&nbsp;</p>
      <p>Below it, a list scrolls slowly—entries marked invalid, rejected, already used.</p>
      <p>&nbsp;</p>
      <p>A cat sits on the keyboard.</p>
      <p>&nbsp;</p>
      <p>You gently nudge it aside. It immediately steps back onto a different key.</p>
      <p>&nbsp;</p>
      <p>As you test possibilities, the system responds with quiet insistence:</p>
      <p>&nbsp;</p>
      <p>"Password previously used."</p>
      <p>&nbsp;</p>
      <p>Again.</p>
      <p>&nbsp;</p>
      <p>And again.</p>
      <p>&nbsp;</p>
      <p>The rejected passwords aren't random. They follow a pattern—simple at first, then steadily growing more elaborate. Each one feels related to the last, as if they were once part of the same structure, viewed from slightly different angles.</p>
      <p>&nbsp;</p>
      <p>Pinned beside the screen is a yellowing note:</p>
      <p>&nbsp;</p>
      <p>"We do not forget old habits."</p>
      <p>&nbsp;</p>
      <p>"We build on them."</p>
      <p>&nbsp;</p>
      <p>Beneath it, scribbled in pencil:</p>
      <p>&nbsp;</p>
      <p>"The edges are boring."</p>
      <p>&nbsp;</p>
      <p>"The interesting parts are just inside."</p>
      <p>&nbsp;</p>
      <p>One cat begins tapping the desk in a slow, steady rhythm—</p>
      <p>&nbsp;</p>
      <p>one tap,</p>
      <p>&nbsp;</p>
      <p>then a longer pause,</p>
      <p>&nbsp;</p>
      <p>then more taps than before.</p>
      <p>&nbsp;</p>
      <p>The system isn't asking you to invent something new.</p>
      <p>&nbsp;</p>
      <p>It's asking whether you can recognize what has already been used…</p>
      <p>&nbsp;</p>
      <p>and see what naturally comes next.</p>
      <p>&nbsp;</p>
      <button type="button" onClick={handleNext}>
        Next
      </button>
    </div>
  )
}

export default PasswordIntroPage

