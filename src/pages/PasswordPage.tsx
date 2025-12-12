import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import PuzzleView from '../components/PuzzleView'
import {
  isRightTruncatablePrime,
  getRightTruncatablePrimeIndex,
  getDateForPrimeIndex,
} from '../data/rightTruncatablePrimes'

const PasswordPage = () => {
  const { completePuzzle, markSuccess } = useGame()
  const navigate = useNavigate()
  const [newPassword, setNewPassword] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPasswordFeedback, setNewPasswordFeedback] = useState('')
  const [currentPasswordFeedback, setCurrentPasswordFeedback] = useState('')

  const handleNewPasswordChange = (value: string) => {
    setNewPassword(value)
    
    if (!value) {
      setNewPasswordFeedback('')
      return
    }

    // Check if it's a valid integer
    const num = parseInt(value, 10)
    if (isNaN(num) || num.toString() !== value) {
      setNewPasswordFeedback('Invalid Password')
      return
    }

    // Check if it's a right truncatable prime
    if (!isRightTruncatablePrime(num)) {
      setNewPasswordFeedback('Invalid Password')
      return
    }

    // Check if it's one of the first 60 (indices 0-59)
    const index = getRightTruncatablePrimeIndex(num)
    if (index >= 0 && index < 60) {
      const date = getDateForPrimeIndex(index)
      setNewPasswordFeedback(`Password already used on ${date}\nYou cannot re-use one of your last 60 passwords`)
      return
    }

    // Valid but not in first 60
    setNewPasswordFeedback('')
  }

  const handleCurrentPasswordChange = (value: string) => {
    setCurrentPassword(value)
    setCurrentPasswordFeedback('')
  }

  const handleSubmit = () => {
    const currentNum = parseInt(currentPassword, 10)
    
    // The 61st prime (index 60) is the correct current password
    if (isRightTruncatablePrime(currentNum)) {
      const index = getRightTruncatablePrimeIndex(currentNum)
      if (index === 60) {
        // Correct: the 61st prime
        completePuzzle(6)
        markSuccess()
        navigate('/success')
        return
      }
    }
    
    setCurrentPasswordFeedback('Invalid current password')
  }

  return (
    <PuzzleView
      title="Door Number Two"
      prompt="Password Reset Required"
      description=""
      hints={[
        <p key="hint-1">Only certain characters appear to be allowed</p>,
        <p key="hint-2">Do the early passwords help figure out the later ones?</p>,
        <p key="hint-3">Some numbers appear to only be valid at the beginning, others are only valid when they aren't first (and some not at all)</p>,
      ]}
      onSubmit={handleSubmit}
      inputLabel=""
    >
      <div className="password-reset-panel">
        <p className="password-warning">Your password has expired. Please create a new password.</p>
        
        <div className="password-field">
          <label htmlFor="new-password">
            <span>New Password</span>
            <input
              id="new-password"
              type="text"
              value={newPassword}
              onChange={(e) => handleNewPasswordChange(e.target.value)}
              placeholder="Enter new password"
              className="password-input"
            />
          </label>
          {newPasswordFeedback && (
            <p className="password-feedback">{newPasswordFeedback}</p>
          )}
        </div>

        <div className="password-field">
          <label htmlFor="current-password">
            <span>Current Password</span>
            <input
              id="current-password"
              type="text"
              value={currentPassword}
              onChange={(e) => handleCurrentPasswordChange(e.target.value)}
              placeholder="Enter current password"
              className="password-input"
            />
          </label>
          {currentPasswordFeedback && (
            <p className="password-feedback">{currentPasswordFeedback}</p>
          )}
        </div>
      </div>
    </PuzzleView>
  )
}

export default PasswordPage
