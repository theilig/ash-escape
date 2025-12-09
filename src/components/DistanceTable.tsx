import { useMemo } from 'react'
import { allLocations } from '../data/locations'

type DistanceRow = {
  id: string
  label: string
}

const EARTH_RADIUS_KM = 6371

const DistanceTable = () => {
  const rows = useMemo<DistanceRow[]>(
    () =>
      allLocations.map((location) => ({
        id: location.id,
        label: location.id === 'home' ? 'Home Base (Palo Alto, CA)' : location.name,
      })),
    []
  )

  const matrix = useMemo(
    () =>
      allLocations.map((origin) =>
        allLocations.map((target) => {
          if (origin.id === target.id) {
            return 0
          }
          return haversineKm(origin.latitude, origin.longitude, target.latitude, target.longitude)
        })
      ),
    []
  )

  return (
    <section className="distance-panel">
      <header className="distance-panel__header">
        <p className="eyebrow">Range Diagnostics</p>
        <h3>Inter-site distance matrix</h3>
        <p>All figures rounded to the nearest 0.1 km. Home Base anchors central Palo Alto.</p>
      </header>

      <div className="distance-table__wrapper" role="region" aria-label="Distance matrix in kilometers">
        <table className="distance-table">
          <thead>
            <tr>
              <th scope="col">From / To</th>
              {rows.map((row) => (
                <th key={row.id} scope="col">
                  <span>{row.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={row.id}>
                <th scope="row">
                  <span>{row.label}</span>
                </th>
                {rows.map((column, columnIndex) => (
                  <td key={column.id}>
                    {rowIndex === columnIndex ? (
                      <span className="distance-table__dash">—</span>
                    ) : (
                      <span>{formatDistance(matrix[rowIndex][columnIndex])}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

const haversineKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return EARTH_RADIUS_KM * c
}

const formatDistance = (value: number) => Math.round(value)

export default DistanceTable

