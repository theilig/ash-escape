import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PuzzleView from '../components/PuzzleView'
import LogoScatter from '../components/LogoScatter'
import DistanceTable from '../components/DistanceTable'
import { useGame } from '../context/GameContext'
import { allLocations, type LocationEntry } from '../data/locations'

export default function PuzzleFivePage() {
  const navigate = useNavigate()
  const { completePuzzle } = useGame()
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = (attempt: string) => {
    const trimmed = attempt.trim()
    const numericValue = parseInt(trimmed, 10)

    // Calculate the route sum
    const route = [
      'Home',
      'Alpha Beta',
      'GAMMA Ride',
      'Del Taco',
      'Museum of Children\'s Art',
      'Nut Tree Plaza',
      'Pier 39',
      'Rhombus HQ',
      'Philz Coffee',
      'Chick-fil-A (Redwood City)',
      'Home',
    ]

    // Calculate sum using the distance table logic
    const haversine = (lat1: number, lon1: number, lat2: number, lon2: number) => {
      const R = 6371 // Earth radius in km
      const dLat = ((lat2 - lat1) * Math.PI) / 180
      const dLon = ((lon2 - lon1) * Math.PI) / 180
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
      return R * c
    }

    let total = 0
    for (let i = 0; i < route.length - 1; i++) {
      const from = allLocations.find((loc: LocationEntry) => loc.name === route[i])
      const to = allLocations.find((loc: LocationEntry) => loc.name === route[i + 1])
      if (from && to) {
        const dist = haversine(from.latitude, from.longitude, to.latitude, to.longitude)
        total += Math.round(dist)
      }
    }

    if (numericValue === total) {
      completePuzzle(5)
      navigate('/puzzle/6')
    } else {
      setStatusMessage('Access Denied')
    }
  }

  const hints = [
    'The keypad looks like an odometer on a car.',
    'How do we know which place was visited first when he left home?',
    'Maybe the names have something to do with it.',
  ]

  return (
    <PuzzleView
      title="Door Number Five"
      prompt="There is a keypad here with numbers"
      description=""
      hints={hints}
      onSubmit={handleSubmit}
      statusMessage={statusMessage}
      inputLabel="What code should we try?"
    >
      <LogoScatter />
      <DistanceTable />
    </PuzzleView>
  )
}

