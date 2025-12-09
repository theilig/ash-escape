import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import PuzzleView from '../components/PuzzleView'
import LogoScatter from '../components/LogoScatter'
import DistanceTable from '../components/DistanceTable'
import { allLocations } from '../data/locations'

const ROUTE_ORDER = [
  'home',
  'alpha-beta',
  'gamma-ride',
  'del-taco',
  'mocha',
  'nut-tree',
  'pier-39',
  'rhombus',
  'philz',
  'cfa-redwood-city',
  'home',
] as const

const PuzzleOnePage = () => {
  const { completePuzzle, markSuccess } = useGame()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState<string | null>(null)

  const secretCode = useMemo(() => {
    const lookup = Object.fromEntries(allLocations.map((location) => [location.id, location]))
    let total = 0
    for (let i = 1; i < ROUTE_ORDER.length; i += 1) {
      const prev = lookup[ROUTE_ORDER[i - 1]]
      const next = lookup[ROUTE_ORDER[i]]
      if (!prev || !next) continue
      total += haversineKm(prev.latitude, prev.longitude, next.latitude, next.longitude)
    }
    return Math.round(total)
  }, [])

  const handleSubmit = (attempt: string) => {
    const normalized = attempt.replace(/[^\d]/g, '')
    if (!normalized) {
      setFeedback('Enter a numeric code before submitting.')
      return
    }

    if (Number(normalized) === secretCode) {
      setFeedback(null)
      completePuzzle(3)
      markSuccess()
      navigate('/success')
    } else {
      setFeedback('Access denied. Check your route and try again.')
    }
  }

  return (
    <PuzzleView
      title="Door Number Three"
      prompt="There is a keypad here with numbers"
      description=""
      hints={[
        <p key="hint-1">The keypad looks like an odometer on a car.</p>,
        <p key="hint-2">How do we know which place was visited first when he left home?</p>,
        <p key="hint-3">Maybe the names have something to do with it.</p>,
      ]}
      onSubmit={handleSubmit}
      inputLabel="What code should we try?"
      statusMessage={feedback ? <p className="puzzle-feedback">{feedback}</p> : null}
    >
      <LogoScatter />
      <DistanceTable />
    </PuzzleView>
  )
}

const haversineKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return 6371 * c
}

export default PuzzleOnePage

