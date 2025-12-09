import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { fibWords } from '../data/fibonacciSyllables'

type Tile = {
  id: string
  text: string
  slotId: string
}

type Slot = {
  id: string
  value: number
  language: string
  expectedText: string
}

export type FibonacciDragHandle = {
  startVerification: () => Promise<boolean>
}

type SlotState = 'idle' | 'checking' | 'correct'

const FibonacciDragPuzzle = forwardRef<FibonacciDragHandle>((_, ref) => {
  const tiles = useMemo<Tile[]>(() => {
    const built: Tile[] = []
    fibWords.forEach((word, wordIndex) => {
      word.syllables.forEach((syllable, syllableIndex) => {
        built.push({
          id: `tile-${wordIndex}-${syllableIndex}`,
          text: syllable,
          slotId: `slot-${wordIndex}-${syllableIndex}`,
        })
      })
    })
    return shuffle(built)
  }, [])

  const slots = useMemo<Slot[]>(() => {
    const list: Slot[] = []
    fibWords.forEach((word, wordIndex) => {
      word.syllables.forEach((syllable, syllableIndex) => {
        list.push({
          id: `slot-${wordIndex}-${syllableIndex}`,
          value: word.value,
          language: word.language,
          expectedText: syllable,
        })
      })
    })
    return list
  }, [])

  const [placement, setPlacement] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(slots.map((slot) => [slot.id, null]))
  )

  const [tileLocation, setTileLocation] = useState<Record<string, string>>(() => {
    const pool = Object.fromEntries(tiles.map((tile) => [tile.id, 'pool']))
    return pool
  })

  const [slotState, setSlotState] = useState<Record<string, SlotState>>(() =>
    Object.fromEntries(slots.map((slot) => [slot.id, 'idle']))
  )

  // Ensure state stays in sync if the puzzle data changes (e.g., more tiles added)
  useEffect(() => {
    setPlacement(Object.fromEntries(slots.map((slot) => [slot.id, null])))
    setTileLocation(Object.fromEntries(tiles.map((tile) => [tile.id, 'pool'])))
    setSlotState(Object.fromEntries(slots.map((slot) => [slot.id, 'idle'])))
  }, [slots, tiles])

  const verifyingRef = useRef(false)

  const handleDrop = (slotId: string, tileId: string) => {
    const tile = tiles.find((t) => t.id === tileId)
    if (!tile) return

    setPlacement((prev) => {
      const next = { ...prev }

      // Remove this tile from any slot it currently occupies
      Object.entries(next).forEach(([slotKey, currentTile]) => {
        if (currentTile === tileId) {
          next[slotKey] = null
        }
      })

      // If another tile was in this slot, send it back to pool
      const displaced = next[slotId]
      if (displaced) {
        setTileLocation((prevLoc) => ({ ...prevLoc, [displaced]: 'pool' }))
      }

      next[slotId] = tileId
      return next
    })

    setTileLocation((prev) => ({ ...prev, [tileId]: slotId }))
  }

  const handleDragStart = (tileId: string, event: React.DragEvent) => {
    event.dataTransfer.setData('text/plain', tileId)
    const currentLocation = tileLocation[tileId]
    if (currentLocation && currentLocation !== 'pool') {
      setPlacement((prev) => ({ ...prev, [currentLocation]: null }))
      setTileLocation((prev) => ({ ...prev, [tileId]: 'pool' }))
    }
  }

  const getTileText = (tileId: string | null | undefined) =>
    tileId ? tiles.find((t) => t.id === tileId)?.text ?? '' : ''

  const isSolved = useMemo(
    () => slots.every((slot) => getTileText(placement[slot.id]) === slot.expectedText),
    [placement, slots]
  )

  useImperativeHandle(
    ref,
    () => ({
      startVerification: async () => {
        if (verifyingRef.current) return false
        verifyingRef.current = true
        setSlotState(Object.fromEntries(slots.map((slot) => [slot.id, 'idle'])))

        const checkDelay = () => new Promise((resolve) => setTimeout(resolve, 500))

        for (let slotIndex = 0; slotIndex < slots.length; slotIndex += 1) {
          const slot = slots[slotIndex]
          const expectedText = slot.expectedText
          const currentTileId = placement[slot.id]
          const currentText = getTileText(currentTileId)

          setSlotState((prev) => ({ ...prev, [slot.id]: 'checking' }))
          await checkDelay()

          if (currentText === expectedText) {
            setSlotState((prev) => ({ ...prev, [slot.id]: 'correct' }))
          } else {
            // clear all highlights immediately on first failure
            setSlotState(Object.fromEntries(slots.map((s) => [s.id, 'idle'])))
            verifyingRef.current = false
            return false
          }
        }

        verifyingRef.current = false
        // Clear highlights after a short pause
        setTimeout(() => {
          setSlotState(Object.fromEntries(slots.map((slot) => [slot.id, 'idle'])))
        }, 600)
        return true
      },
    }),
    [placement, slots]
  )

  return (
    <div className="fib-drag-layout">
      <div className="fib-targets">
        {fibWords.map((word, wordIndex) => (
          <div key={wordIndex} className="fib-row">
            <div className="fib-slots" aria-label={`Slots group ${wordIndex + 1}`}>
              {word.syllables.map((_syllable, syllableIndex) => {
                const slotId = `slot-${wordIndex}-${syllableIndex}`
                const tileId = placement[slotId]
                const tileText = tileId ? tiles.find((t) => t.id === tileId)?.text ?? '' : ''
                const state = slotState[slotId] ?? 'idle'
                return (
                  <div
                    key={slotId}
                    className={`fib-slot fib-slot--${state}`}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      const draggedId = event.dataTransfer.getData('text/plain')
                      handleDrop(slotId, draggedId)
                    }}
                  >
                    {tileId ? (
                      <button
                        className="fib-tile fib-tile--inline"
                        draggable
                        onDragStart={(event) => handleDragStart(tileId, event)}
                      >
                        {tileText}
                      </button>
                    ) : (
                      <span className="fib-slot-placeholder">drop</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="fib-pool" aria-label="Syllable pool">
        <div className="fib-pool-grid">
          {tiles.map((tile) => {
            const location = tileLocation[tile.id]
            if (location !== 'pool') return null
            return (
              <button
                key={tile.id}
                draggable
                onDragStart={(event) => handleDragStart(tile.id, event)}
                className="fib-tile"
              >
                {tile.text}
              </button>
            )
          })}
        </div>
      </div>

      {isSolved && <div className="fib-success">Sequence locked in. Proceed.</div>}
    </div>
  )
})

const shuffle = <T,>(list: T[]): T[] => {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default FibonacciDragPuzzle

