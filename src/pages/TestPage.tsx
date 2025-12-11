import { useState } from 'react'

type Criterion = {
  label: string
  evaluate: (input: string) => boolean
}

// First 50 digits of pi (including the 3 before the decimal point)
const PI_50_DIGITS = '31415926535897932384626433832795028841971693993751'

// Perfect numbers (numbers equal to the sum of their proper divisors)
// First few: 6, 28, 496, 8128, 33550336
const PERFECT_NUMBERS = new Set(['6', '28', '496', '8128', '33550336'])

const criteria: Criterion[] = [
  {
    label: 'There are more even digits than odd digits',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.split('').filter(c => /\d/.test(c))
      if (digits.length === 0) return false
      
      let oddCount = 0
      let evenCount = 0
      
      digits.forEach(digit => {
        const num = parseInt(digit, 10)
        if (num % 2 === 0) {
          evenCount++
        } else {
          oddCount++
        }
      })
      
      return evenCount > oddCount
    }
  },
  {
    label: 'The number is a sequence of 2-digit perfect squares',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.replace(/\D/g, '')
      
      // Must have even number of digits
      if (digits.length === 0 || digits.length % 2 !== 0) return false
      
      // Two-digit perfect squares: 16, 25, 36, 49, 64, 81
      const perfectSquares = new Set(['16', '25', '36', '49', '64', '81'])
      
      // Split into 2-digit chunks and check each
      for (let i = 0; i < digits.length; i += 2) {
        const chunk = digits.substring(i, i + 2)
        if (!perfectSquares.has(chunk)) {
          return false
        }
      }
      
      return true
    }
  },
  {
    label: 'The digits either continually increase or continually decrease',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.replace(/\D/g, '')
      
      if (digits.length <= 1) return true
      
      let isIncreasing = true
      let isDecreasing = true
      
      for (let i = 1; i < digits.length; i++) {
        const prev = parseInt(digits[i - 1], 10)
        const curr = parseInt(digits[i], 10)
        
        if (curr <= prev) {
          isIncreasing = false
        }
        if (curr >= prev) {
          isDecreasing = false
        }
      }
      
      return isIncreasing || isDecreasing
    }
  },
  {
    label: 'The number appears in the first 50 digits of pi',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.replace(/\D/g, '')
      
      if (digits.length === 0) return false
      
      return PI_50_DIGITS.includes(digits)
    }
  },
  {
    label: 'The number is divisible by 3',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.replace(/\D/g, '')
      
      if (digits.length === 0) return false
      
      const num = parseInt(digits, 10)
      return !isNaN(num) && num % 3 === 0
    }
  },
  {
    label: 'The number has an odd number of factors',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.replace(/\D/g, '')
      
      if (digits.length === 0) return false
      
      const num = parseInt(digits, 10)
      if (isNaN(num) || num <= 0) return false
      
      // Count factors
      let factorCount = 0
      for (let i = 1; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
          if (i * i === num) {
            // Perfect square case: i is the same as num/i
            factorCount++
          } else {
            // Both i and num/i are factors
            factorCount += 2
          }
        }
      }
      
      return factorCount % 2 === 1
    }
  },
  {
    label: 'The number has a perfect number hidden inside it',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.replace(/\D/g, '')
      
      if (digits.length === 0) return false
      
      // Check all substrings to see if any is a perfect number
      for (let i = 0; i < digits.length; i++) {
        for (let j = i + 1; j <= digits.length; j++) {
          const substring = digits.substring(i, j)
          // Skip substrings with leading zeros (except "0" itself)
          if (substring.length > 1 && substring[0] === '0') continue
          
          if (PERFECT_NUMBERS.has(substring)) {
            return true
          }
        }
      }
      
      return false
    }
  },
  {
    label: 'The number is larger when reversed',
    evaluate: (input: string) => {
      if (!input) return false
      const digits = input.replace(/\D/g, '')
      
      if (digits.length === 0) return false
      
      const original = parseInt(digits, 10)
      if (isNaN(original)) return false
      
      const reversed = parseInt(digits.split('').reverse().join(''), 10)
      
      return reversed > original
    }
  },
  // Add more criteria here as needed
]

export default function TestPage() {
  const [input, setInput] = useState('')

  return (
    <div className="test-page">
      <div className="test-container">
        <h1>Number Criteria Test</h1>
        <p className="test-description">
          Enter a number to see which criteria it satisfies
        </p>

        <div className="test-input-section">
          <label htmlFor="test-input">
            <span>Test Number</span>
            <input
              id="test-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter a number..."
              className="test-input"
            />
          </label>
        </div>

        <div className="test-criteria-list">
          <h2>Criteria Results</h2>
          {criteria.map((criterion, index) => {
            const result = criterion.evaluate(input)
            return (
              <div
                key={index}
                className={`test-criterion ${result ? 'test-criterion--true' : 'test-criterion--false'}`}
              >
                <span className="test-criterion-label">{criterion.label}</span>
                <span className={`test-criterion-badge ${result ? 'badge-true' : 'badge-false'}`}>
                  {result ? 'TRUE' : 'FALSE'}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

