export type LocationEntry = {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  asset?: string
  includeInScatter?: boolean
}

export const puzzleLocations: LocationEntry[] = [
  {
    id: 'mocha',
    name: "Museum of Children's Art",
    address: '1221 Broadway, Oakland, CA',
    latitude: 37.8031,
    longitude: -122.2728,
    asset: 'mocha.png',
    includeInScatter: true,
  },
  {
    id: 'nut-tree',
    name: 'Nut Tree Plaza',
    address: '1661 E Monte Vista Ave, Vacaville, CA',
    latitude: 38.3675,
    longitude: -121.9574,
    asset: 'nuttree.png',
    includeInScatter: true,
  },
  {
    id: 'cfa-san-mateo',
    name: 'Chick-fil-A',
    address: '2210 Bridgepointe Pkwy, San Mateo, CA',
    latitude: 37.5605,
    longitude: -122.2861,
    asset: 'Chick-fil-A_Logo.svg',
    includeInScatter: true,
  },
  {
    id: 'del-taco',
    name: 'Del Taco',
    address: 'Pittman Road, Fairfield, CA',
    latitude: 38.2093,
    longitude: -122.1297,
    asset: 'Logo_of_Del_Taco.svg.png',
    includeInScatter: true,
  },
  {
    id: 'alpha-beta',
    name: 'Alpha Beta',
    address: 'Alamo Plaza, Alamo, CA',
    latitude: 37.8501,
    longitude: -122.0324,
    asset: 'Alpha_Beta_1969.webp',
    includeInScatter: true,
  },
  {
    id: 'rhombus',
    name: 'Rhombus Corporate HQ & Innovation Center',
    address: 'Hillview Avenue, Palo Alto, CA',
    latitude: 37.405,
    longitude: -122.145,
    asset: 'rhombus.png',
    includeInScatter: true,
  },
  {
    id: 'pier-39',
    name: 'PIER 39',
    address: 'The Embarcadero, San Francisco, CA',
    latitude: 37.8087,
    longitude: -122.4098,
    asset: 'san-francisco-pier-39-sign-260nw-307751021.webp',
    includeInScatter: true,
  },
  {
    id: 'cfa-redwood-city',
    name: 'Chick-fil-A',
    address: 'Whipple Avenue, Redwood City, CA',
    latitude: 37.5082,
    longitude: -122.2231,
    asset: 'chickfila.png',
    includeInScatter: true,
  },
  {
    id: 'gamma-ride',
    name: 'GAMMA Ride',
    address: '2200 Bridgepointe Pkwy, San Mateo, CA',
    latitude: 37.5615,
    longitude: -122.2848,
    asset: 'gammaride.png',
    includeInScatter: true,
  },
  {
    id: 'philz',
    name: 'Philz Coffee',
    address: 'Forest Avenue, Palo Alto, CA',
    latitude: 37.4506,
    longitude: -122.1611,
    asset: 'philz.jpeg',
    includeInScatter: true,
  },
]

export const homeLocation: LocationEntry = {
  id: 'home',
  name: 'Home Base',
  address: 'Downtown Palo Alto, CA',
  latitude: 37.4419,
  longitude: -122.143,
  includeInScatter: false,
}

export const allLocations: LocationEntry[] = [...puzzleLocations, homeLocation]

