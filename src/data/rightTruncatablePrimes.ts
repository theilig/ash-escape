/**
 * All right-truncatable primes (primes where every prefix is also prime)
 * Right-truncatable means you can remove digits from the RIGHT
 * Source: https://www.worldofnumbers.com/truncat.htm
 */

function isPrime(n: number): boolean {
  if (n < 2) return false
  if (n === 2) return true
  if (n % 2 === 0) return false
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false
  }
  return true
}

function hasAllPrefixPrimes(n: number): boolean {
  const s = n.toString()
  // Check all prefixes (what remains after removing from the right)
  for (let i = 1; i <= s.length; i++) {
    const prefix = parseInt(s.slice(0, i), 10)
    if (!isPrime(prefix)) return false
  }
  return true
}

export const RIGHT_TRUNCATABLE_PRIMES = [
  2, 3, 5, 7, 23, 29, 31, 37, 53, 59, 71, 73, 79, 233, 239, 293, 311, 313, 317, 373,
  379, 593, 599, 719, 733, 739, 797, 2333, 2339, 2393, 2399, 2939, 3119, 3137, 3733, 3739,
  3793, 3797, 5939, 7193, 7331, 7333, 7393, 23333, 23339, 23399, 23993, 29399, 31193, 31379,
  37337, 37339, 37397, 59393, 59399, 71933, 73331, 73939, 233993, 239933, 293999, 373379, 373393,
  593933, 593993, 719333, 739391, 739393, 739397, 739399, 2339933, 2399333, 2939999, 3733799, 5939333,
  7393913, 7393931, 7393933, 23399339, 29399999, 37337999, 59393339, 73939133
]

export const isRightTruncatablePrime = (n: number): boolean => {
  // First check if it's in our known list for performance
  if (RIGHT_TRUNCATABLE_PRIMES.includes(n)) {
    return true
  }
  // For numbers not in our list, verify using the algorithm
  return hasAllPrefixPrimes(n)
}

export const getRightTruncatablePrimeIndex = (n: number): number => {
  return RIGHT_TRUNCATABLE_PRIMES.indexOf(n)
}

export const getDateForPrimeIndex = (index: number): string => {
  // First 60 primes (indices 0-59) are the previous passwords
  // Total: 83 primes (indices 0-82)
  // Index 59 (60th password) → December 12, 2025
  // Index 0 (1st password) → 59 days earlier → October 14, 2025
  const baseIndex = 59 // December 12, 2025
  const baseDate = new Date(2025, 11, 12) // December 12, 2025 (month is 0-indexed)
  const daysFromBase = index - baseIndex
  const targetDate = new Date(baseDate)
  targetDate.setDate(baseDate.getDate() + daysFromBase)
  
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }
  return targetDate.toLocaleDateString('en-US', options)
}
