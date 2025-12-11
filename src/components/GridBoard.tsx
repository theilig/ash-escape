import { useState } from 'react'

type CellState = 'empty' | 'white' | 'red'

export default function GridBoard() {
  // Create 5 grids, each with 25 cells (5x5)
  const [grids, setGrids] = useState<CellState[][][]>(() =>
    Array(5).fill(null).map(() =>
      Array(5).fill(null).map(() =>
        Array(5).fill('empty')
      )
    )
  )

  const columns = ['A', 'B', 'C', 'D', 'E']
  const rows = ['1', '2', '3', '4', '5']

  const cycleCell = (gridIndex: number, row: number, col: number) => {
    setGrids(prev => {
      const newGrids = prev.map(grid => grid.map(row => [...row]))
      const currentState = newGrids[gridIndex][row][col]
      
      // Cycle: empty -> white -> red -> empty
      if (currentState === 'empty') {
        newGrids[gridIndex][row][col] = 'white'
      } else if (currentState === 'white') {
        newGrids[gridIndex][row][col] = 'red'
      } else {
        newGrids[gridIndex][row][col] = 'empty'
      }
      
      return newGrids
    })
  }

  return (
    <div className="grid-board-container">
      {grids.map((grid, gridIndex) => (
        <div key={gridIndex} className="single-grid">
          <div className="grid-header">Grid {gridIndex + 1}</div>
          <table className="grid-table">
            <thead>
              <tr>
                <th></th>
                {columns.map(col => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((rowLabel, rowIndex) => (
                <tr key={rowLabel}>
                  <th>{rowLabel}</th>
                  {columns.map((colLabel, colIndex) => (
                    <td
                      key={`${rowLabel}${colLabel}`}
                      className={`grid-cell grid-cell--${grid[rowIndex][colIndex]}`}
                      onClick={() => cycleCell(gridIndex, rowIndex, colIndex)}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}

