import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import PuzzleView from '../components/PuzzleView'

const PasswordPage = () => {
  const { completePuzzle, markSuccess } = useGame()
  const navigate = useNavigate()
  const [newPassword, setNewPassword] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPasswordFeedback, setNewPasswordFeedback] = useState('')
  const [currentPasswordFeedback, setCurrentPasswordFeedback] = useState('')

  // The last 4 passwords (Pascal's triangle diagonals)
  const lastFourPasswords = [
    '11111111',
    '12345678',
    '13610152128',
    '1410203556'
  ]

  const handleNewPasswordChange = (value: string) => {
    setNewPassword(value)
    
    if (!value) {
      setNewPasswordFeedback('')
      return
    }

    // Check if it matches any of the last 4 passwords
    if (lastFourPasswords.includes(value)) {
      setNewPasswordFeedback('You cannot repeat one of your last 4 passwords')
      return
    }

    // Valid password
    setNewPasswordFeedback('')
  }

  const handleCurrentPasswordChange = (value: string) => {
    setCurrentPassword(value)
    setCurrentPasswordFeedback('')
  }

  const handleSubmit = () => {
    // Check if new password is valid (not one of the last 4)
    if (!newPassword) {
      setNewPasswordFeedback('New password is required')
      return
    }
    
    if (lastFourPasswords.includes(newPassword)) {
      setNewPasswordFeedback('You cannot repeat one of your last 4 passwords')
      return
    }
    
    // Check if current password starts with 15153570
    if (currentPassword.startsWith('15153570')) {
      completePuzzle(6)
      markSuccess()
      navigate('/success')
      return
    }
    
    setCurrentPasswordFeedback('Invalid current password')
  }

  return (
    <PuzzleView
      title="You've Used This Before"
      prompt="Password Reset Required"
      description=""
      hints={[
        <p key="hint-1">Only 8 rows are sufficient</p>,
        <p key="hint-2">It seems like not many characters are valid</p>,
        <p key="hint-3">Find the pattern of the previous passwords to deduce the current one</p>,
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

        <button type="button" onClick={handleSubmit} className="password-submit-btn">
          Submit
        </button>
      </div>
    </PuzzleView>
  )
}

export default PasswordPage
