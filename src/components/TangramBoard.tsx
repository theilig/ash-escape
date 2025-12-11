import { useEffect, useMemo, useRef, useState } from 'react'

type TangramPiece = {
  id: string
  points: string
  color: string
  initial: { x: number; y: number }
  initialRotation?: number
  letter: string
}

type TangramPieceWithCentroid = TangramPiece & {
  centroid: { x: number; y: number }
}

type PieceState = {
  x: number
  y: number
  rotation: number
}

const PIECES: TangramPiece[] = [
  {
    id: 'large-1',
    color: '#6dd3ff',
    points: '0,0 0,100 50,50',
    initial: { x: 345, y: 189 },
    letter: 'L',
    initialRotation: 45,
  },
  {
    id: 'large-2',
    color: '#82ffa1',
    points: '0,100 100,100 50,50',
    initial: { x: 202, y: 193 },
    letter: 'S',
    initialRotation: -45,
  },
  {
    id: 'medium',
    color: '#ffb36d',
    points: '50,50 100,100 100,50',
    initial: { x: 160, y: 125 },
    letter: 'N',
    initialRotation: -15,
  },
  {
    id: 'square',
    color: '#ff7f9f',
    points: '50,50 75,25 100,50 75,75',
    initial: { x: 238, y: 154 },
    letter: 'A',
    initialRotation: 45,
  },
  {
    id: 'para',
    color: '#c0a6ff',
    points: '0,0 0,50 25,75 25,25',
    initial: { x: 319, y: 120 },
    letter: 'C',
    initialRotation: 45,
  },
  {
    id: 'small-1',
    color: '#ffd86d',
    points: '50,0 100,0, 75,25',
    initial: { x: 306, y: 262},
    letter: 'D',
    initialRotation: 225,
  },
  {
    id: 'small-2',
    color: '#7dd6c6',
    points: '25,25 75,25 50,50',
    initial: { x: 237, y: 155 },
    letter: 'E',
    initialRotation: 45,
  },
]

const TangramBoard = () => {
  const boardRef = useRef<HTMLDivElement | null>(null)
  const labeledPieces: TangramPieceWithCentroid[] = useMemo(
    () => PIECES.map((piece) => ({ ...piece, centroid: computeCentroid(piece.points) })),
    []
  )

  const [positions, setPositions] = useState<Record<string, PieceState>>(() =>
    Object.fromEntries(
      labeledPieces.map((piece) => [piece.id, { ...piece.initial, rotation: piece.initialRotation ?? 0 }])
    )
  )
  const [activePiece, setActivePiece] = useState<string | null>(null)
  const [hoveredPiece, setHoveredPiece] = useState<string | null>(null)

  useEffect(() => {
    boardRef.current?.focus()
  }, [])

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    const data = event.dataTransfer.getData('text/plain')
    if (!data) return
    const parsed = JSON.parse(data) as { id: string; offsetX: number; offsetY: number }
    const boardRect = boardRef.current?.getBoundingClientRect()
    if (!boardRect) return
    const x = event.clientX - boardRect.left - parsed.offsetX
    const y = event.clientY - boardRect.top - parsed.offsetY
    setPositions((prev) => {
      const current = prev[parsed.id]
      if (!current) return prev
      return { ...prev, [parsed.id]: { ...current, x, y } }
    })
  }

  const rotatePiece = (id: string, delta: number) => {
    setPositions((prev) => {
      const current = prev[id]
      if (!current) return prev
      return { ...prev, [id]: { ...current, rotation: current.rotation + delta } }
    })
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const targetId = hoveredPiece ?? activePiece
    if (!targetId) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      rotatePiece(targetId, -5)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      rotatePiece(targetId, 5)
    }
  }

  return (
    <div className="tangram-wrapper">
      <div
        ref={boardRef}
        className="tangram-board"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        aria-label="Tangram board"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <svg className="tangram-svg" width="100%" height="100%" viewBox="0 0 600 400">
          {labeledPieces.map((piece) => {
            const pos = positions[piece.id]
            const angleRad = (pos.rotation * Math.PI) / 180
            const rotatedCentroid = rotatePoint(piece.centroid, angleRad)
            const labelX = pos.x + rotatedCentroid.x
            const labelY = pos.y + rotatedCentroid.y
            return (
              <g
                key={piece.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onMouseEnter={() => setHoveredPiece(piece.id)}
                onMouseLeave={() => setHoveredPiece((current) => (current === piece.id ? null : current))}
                onMouseDown={(e) => {
                  e.preventDefault()
                  setActivePiece(piece.id)
                  const boardRect = boardRef.current?.getBoundingClientRect()
                  if (!boardRect) return
                  const offsetX = e.clientX - boardRect.left - pos.x
                  const offsetY = e.clientY - boardRect.top - pos.y
                  const handleMove = (moveEvent: MouseEvent) => {
                    const x = moveEvent.clientX - boardRect.left - offsetX
                    const y = moveEvent.clientY - boardRect.top - offsetY
                    setPositions((prev) => {
                      const current = prev[piece.id]
                      if (!current) return prev
                      return { ...prev, [piece.id]: { ...current, x, y } }
                    })
                  }
                  const handleUp = () => {
                    window.removeEventListener('mousemove', handleMove)
                    window.removeEventListener('mouseup', handleUp)
                  }
                  window.addEventListener('mousemove', handleMove)
                  window.addEventListener('mouseup', handleUp)
                }}
              >
                <polygon
                  points={piece.points}
                  fill={piece.color}
                  transform={`rotate(${pos.rotation})`}
                  className="tangram-piece"
                />
                <text
                  x={labelX - pos.x}
                  y={labelY - pos.y}
                  fill="#f7f9ff"
                  fontSize="16"
                  fontWeight="700"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  pointerEvents="none"
                >
                  {piece.letter}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

export default TangramBoard

const computeCentroid = (points: string) => {
  const coords = points
    .trim()
    .split(/\s+/)
    .map((pair) => pair.split(',').map((n) => Number(n)) as [number, number])
  let area = 0
  let cx = 0
  let cy = 0
  for (let i = 0, len = coords.length, j = len - 1; i < len; j = i, i += 1) {
    const [x0, y0] = coords[j]
    const [x1, y1] = coords[i]
    const f = x0 * y1 - x1 * y0
    area += f
    cx += (x0 + x1) * f
    cy += (y0 + y1) * f
  }
  area *= 0.5
  const factor = area === 0 ? 0 : 1 / (6 * area)
  return {
    x: cx * factor,
    y: cy * factor,
  }
}

const rotatePoint = (point: { x: number; y: number }, angleRad: number) => {
  const cos = Math.cos(angleRad)
  const sin = Math.sin(angleRad)
  return {
    x: point.x * cos - point.y * sin,
    y: point.x * sin + point.y * cos,
  }
}

