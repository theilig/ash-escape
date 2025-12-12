import { useState, useEffect } from 'react'

interface LogicGatesBoardProps {
  testNumber?: string
}

// Helper functions for evaluation
const hasMoreOddThanEven = (num: string): boolean => {
  let oddCount = 0
  let evenCount = 0
  for (const digit of num) {
    const d = parseInt(digit)
    if (d % 2 === 0) evenCount++
    else oddCount++
  }
  return oddCount > evenCount
}

const hasLessThan12Digits = (num: string): boolean => {
  return num.length < 12
}

const isDivisibleBy9 = (num: string): boolean => {
  const n = parseInt(num)
  return !isNaN(n) && n % 9 === 0
}

const isInFirstDigitsOfPi = (num: string): boolean => {
  const piDigits = '31415926535897932384626433832795028841971693993751'
  return piDigits.includes(num)
}

const containsTwoDigitPerfectSquare = (num: string): boolean => {
  const perfectSquares = ['16', '25', '36', '49', '64', '81']
  return perfectSquares.some(sq => num.includes(sq))
}

const isLargerWhenReversed = (num: string): boolean => {
  const reversed = num.split('').reverse().join('')
  return parseInt(reversed) > parseInt(num)
}

const containsPerfectNumber = (num: string): boolean => {
  const perfectNumbers = ['6', '28', '496', '8128']
  return perfectNumbers.some(pn => num.includes(pn))
}

const startsWithTwoDigitPrime = (num: string): boolean => {
  if (num.length < 2) return false
  const firstTwo = num.substring(0, 2)
  const twoDigitPrimes = ['11', '13', '17', '19', '23', '29', '31', '37', '41', '43', '47', '53', '59', '61', '67', '71', '73', '79', '83', '89', '97']
  return twoDigitPrimes.includes(firstTwo)
}

// Export function to check if a number results in W being true
export const evaluateCircuitForNumber = (testNumber: string): boolean => {
  if (!testNumber) return false

  const a = hasMoreOddThanEven(testNumber)
  const b = hasLessThan12Digits(testNumber)
  const c = isDivisibleBy9(testNumber)
  const d = isInFirstDigitsOfPi(testNumber)
  const e = containsTwoDigitPerfectSquare(testNumber)
  const f = isLargerWhenReversed(testNumber)
  const g = containsPerfectNumber(testNumber)
  const h = startsWithTwoDigitPrime(testNumber)

  // Layer 1
  const i = a && b
  const j = c || !d
  const k = e || f
  const l = g && h
  const m = !a || e
  const n = !b || f
  const o = c || !g
  const p = d && h

  // Layer 2
  const q = !i || j
  const r = k || !l
  const s = !(m && n)
  const t = o || !p

  // Layer 3
  const u = !(q || r)
  const v = s && !t

  // Final
  const w = u && v

  return w
}

const LogicGatesBoard = ({ testNumber = '' }: LogicGatesBoardProps) => {
  // Input states (a-h)
  const [inputs, setInputs] = useState<Record<string, boolean>>({
    a: false,
    b: false,
    c: false,
    d: false,
    e: false,
    f: false,
    g: false,
    h: false,
  })

  const toggleInput = (id: string) => {
    setInputs(prev => ({ ...prev, [id]: !prev[id] }))
  }

  // Update inputs when testNumber changes
  useEffect(() => {
    if (testNumber) {
      setInputs({
        a: hasMoreOddThanEven(testNumber),
        b: hasLessThan12Digits(testNumber),
        c: isDivisibleBy9(testNumber),
        d: isInFirstDigitsOfPi(testNumber),
        e: containsTwoDigitPerfectSquare(testNumber),
        f: isLargerWhenReversed(testNumber),
        g: containsPerfectNumber(testNumber),
        h: startsWithTwoDigitPrime(testNumber),
      })
    }
  }, [testNumber])

  // Helper to get input value
  const getInput = (name: string): boolean => inputs[name] || false

  // Layer 1 - Custom logic expressions
  const i = getInput('a') && getInput('b')      // A AND B
  const j = getInput('c') || !getInput('d')     // C OR (NOT D)
  const k = getInput('e') || getInput('f')      // E OR F
  const l = getInput('g') && getInput('h')      // G AND H
  const m = !getInput('a') || getInput('e')     // NOT(A) OR E
  const n = !getInput('b') || getInput('f')     // NOT(B) OR F
  const o = getInput('c') || !getInput('g')     // C OR NOT(G)
  const p = getInput('d') && getInput('h')      // D AND H

  // Layer 2
  const q = !i || j                              // NOT(I) OR J
  const r = k || !l                              // K OR NOT(L)
  const s = !(m && n)                            // NOT(M AND N)
  const t = o || !p                              // O OR NOT(P)

  // Layer 3
  const u = !(q || r)                            // NOT(Q OR R)
  const v = s && !t                              // S AND NOT(T)

  // Final
  const w = u && v                               // U AND V

  const renderInput = (id: string) => (
    <div key={id} className="logic-input" onClick={() => toggleInput(id)}>
      <div className={`logic-node ${inputs[id] ? 'logic-node--true' : 'logic-node--false'}`}>
        {id.toUpperCase()}
      </div>
      <div className="logic-value">{inputs[id] ? 'TRUE' : 'FALSE'}</div>
    </div>
  )

  const renderGate = (id: string, label: string, output: boolean) => {
    return (
      <div key={id} className="logic-gate">
        <div className="logic-gate-label">{id.toUpperCase()}</div>
        <div className="logic-gate-inputs">{label}</div>
        <div className={`logic-node ${output ? 'logic-node--true' : 'logic-node--false'}`}>
          {output ? 'TRUE' : 'FALSE'}
        </div>
      </div>
    )
  }

  return (
    <div className="logic-gates-container">
      <div className="logic-row">
        <div className="logic-row-label">Inputs</div>
        <div className="logic-row-content">
          {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map(renderInput)}
        </div>
      </div>

      <div className="logic-row">
        <div className="logic-row-label">Layer 1</div>
        <div className="logic-row-content">
          {renderGate('i', 'A AND B', i)}
          {renderGate('j', 'C OR (NOT D)', j)}
          {renderGate('k', 'E OR F', k)}
          {renderGate('l', 'G AND H', l)}
          {renderGate('m', 'NOT(A) OR E', m)}
          {renderGate('n', 'NOT(B) OR F', n)}
          {renderGate('o', 'C OR NOT(G)', o)}
          {renderGate('p', 'D AND H', p)}
        </div>
      </div>

      <div className="logic-row">
        <div className="logic-row-label">Layer 2</div>
        <div className="logic-row-content">
          {renderGate('q', 'NOT(I) OR J', q)}
          {renderGate('r', 'K OR NOT(L)', r)}
          {renderGate('s', 'NOT(M AND N)', s)}
          {renderGate('t', 'O OR NOT(P)', t)}
        </div>
      </div>

      <div className="logic-row">
        <div className="logic-row-label">Layer 3</div>
        <div className="logic-row-content">
          {renderGate('u', 'NOT(Q OR R)', u)}
          {renderGate('v', 'S AND NOT(T)', v)}
        </div>
      </div>

      <div className="logic-row">
        <div className="logic-row-label">Output</div>
        <div className="logic-row-content">
          {renderGate('w', 'U AND V', w)}
        </div>
      </div>
    </div>
  )
}

export default LogicGatesBoard
