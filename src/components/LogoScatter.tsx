import { useMemo } from 'react'
import { puzzleLocations } from '../data/locations'

type ScatterLogo = {
  id: string
  name: string
  address: string
  asset: string
  rotation: number
  offsetY: number
  hue: number
  scale: number
}

const LogoScatter = () => {
  const scatter = useMemo<ScatterLogo[]>(
    () =>
      puzzleLocations
        .filter((location) => location.includeInScatter)
        .map((location, index) => ({
          id: `${location.id}-${index}`,
          name: location.name,
          address: location.address,
          asset: location.asset ?? '',
          rotation: (Math.random() - 0.5) * 14,
          offsetY: (Math.random() - 0.5) * 8,
          hue: 200 + Math.floor(Math.random() * 40),
          scale: 0.95 + Math.random() * 0.15,
        })),
    []
  )

  return (
    <div className="logo-field" aria-label="Assorted storefront logos">
      {scatter.map((logo, index) => (
        <figure
          key={logo.id}
          className="logo-card"
          style={{
            transform: `translateY(${logo.offsetY}%) rotate(${logo.rotation}deg) scale(${logo.scale})`,
            zIndex: index % 4,
          }}
        >
          <div className="logo-card__media" style={{ background: `hsla(${logo.hue}, 35%, 18%, 0.65)` }}>
            <img src={`/logos/${logo.asset}`} alt={`${logo.name} logo`} loading="lazy" />
          </div>
          <figcaption className="logo-caption">
            <strong>{logo.name}</strong>
            <span>{logo.address}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export default LogoScatter

