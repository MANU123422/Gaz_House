export type PointOfSale = {
  id: string
  name: string
  brand: string
  lat: number
  lon: number
  type: 'Station-service' | 'Dépôt de gaz'
}

// Coordinates and names are from OpenStreetMap; availability of bottled LPG is unverified.
export const pointsOfSale: PointOfSale[] = [
  { id: 'shell-selmer', name: 'Shell Yopougon Selmer', brand: 'Shell', lat: 5.3409004, lon: -4.0621747, type: 'Station-service' },
  { id: 'total-selmer', name: 'Total Yop Selmer', brand: 'TotalEnergies', lat: 5.3406146, lon: -4.0640222, type: 'Station-service' },
  { id: 'total-bel-air', name: 'Total Yop Bel Air', brand: 'TotalEnergies', lat: 5.3482626, lon: -4.0635814, type: 'Station-service' },
  { id: 'petro-ivoire-1', name: 'Pétro Ivoire', brand: 'Pétro Ivoire', lat: 5.3463515, lon: -4.0631462, type: 'Station-service' },
  { id: 'petroci-1', name: 'Station Pétroci', brand: 'PETROCI', lat: 5.3434723, lon: -4.0731592, type: 'Station-service' },
  { id: 'afriquia', name: 'Afriquia Yopougon', brand: 'Afriquia', lat: 5.3517568, lon: -4.0630085, type: 'Station-service' },
  { id: 'petroci-2', name: 'Station Pétroci Bonikro', brand: 'PETROCI', lat: 5.3463392, lon: -4.0999213, type: 'Station-service' },
  { id: 'total-banco-nord', name: 'Total Yop Banco Nord', brand: 'TotalEnergies', lat: 5.3665453, lon: -4.0909565, type: 'Station-service' },
  { id: 'petro-ivoire-bonikro', name: 'Pétro Ivoire Bonikro', brand: 'Pétro Ivoire', lat: 5.3507676, lon: -4.1037487, type: 'Station-service' },
  { id: 'total-autoroute', name: 'TotalEnergies Autoroute du Nord', brand: 'TotalEnergies', lat: 5.3608816, lon: -4.0760448, type: 'Station-service' },
  { id: 'star-oil-annaneraie', name: 'Star Oil Ananeraie', brand: 'Star Oil', lat: 5.35497, lon: -4.1024442, type: 'Station-service' },
  { id: 'ola-banco', name: 'Ola Energy Banco', brand: 'Ola Energy', lat: 5.3691385, lon: -4.0809301, type: 'Station-service' },
  { id: 'petro-ivoire-2', name: 'Pétro Ivoire', brand: 'Pétro Ivoire', lat: 5.3596842, lon: -4.0848409, type: 'Station-service' },
  { id: 'shell-verte', name: 'Shell Yopougon Cité Verte', brand: 'Shell', lat: 5.3300902, lon: -4.104225, type: 'Station-service' },
  { id: 'corlay', name: 'Station Corlay', brand: 'Corlay', lat: 5.3267987, lon: -4.0914569, type: 'Station-service' },
  { id: 'petro-ivoire-3', name: 'Pétro Ivoire', brand: 'Pétro Ivoire', lat: 5.3351229, lon: -4.09061, type: 'Station-service' },
  { id: 'vinko', name: 'Station Vinko Petroleum', brand: 'Vinko Petroleum', lat: 5.3593661, lon: -4.1007187, type: 'Station-service' },
  { id: 'shell-autoroute', name: 'Shell Autoroute du Nord', brand: 'Shell', lat: 5.3678903, lon: -4.1017669, type: 'Station-service' },
  { id: 'total-banco-sud', name: 'Total Yop Banco Sud', brand: 'TotalEnergies', lat: 5.3286994, lon: -4.0605202, type: 'Station-service' },
  { id: 'star-oil', name: 'Star Oil Yopougon', brand: 'Star Oil', lat: 5.3379912, lon: -4.0625297, type: 'Station-service' },
  { id: 'petroci-3', name: 'Station Pétroci', brand: 'PETROCI', lat: 5.3340205, lon: -4.0909813, type: 'Station-service' },
  { id: 'total-premier-pont', name: 'TotalEnergies 1er Pont', brand: 'TotalEnergies', lat: 5.3571955, lon: -4.0663346, type: 'Station-service' },
  { id: 'oryx', name: 'Station Oryx', brand: 'Oryx Energies', lat: 5.3743993, lon: -4.077258, type: 'Station-service' },
  { id: 'total-palais-justice', name: 'Total Yop Palais de Justice', brand: 'TotalEnergies', lat: 5.3300834, lon: -4.0746788, type: 'Station-service' },
  { id: 'petro-ivoire-4', name: 'Pétro Ivoire', brand: 'Pétro Ivoire', lat: 5.3662129, lon: -4.0873878, type: 'Station-service' },
  { id: 'total-sideci', name: 'Total Yop Sideci', brand: 'TotalEnergies', lat: 5.3262375, lon: -4.0772932, type: 'Station-service' },
  { id: 'delta-oil', name: 'Delta-Oil', brand: 'Delta-Oil', lat: 5.3188827, lon: -4.0967548, type: 'Station-service' },
  { id: 'depot-gaz-1', name: 'Dépôt de gaz', brand: 'Indépendant', lat: 5.3408737, lon: -4.0688889, type: 'Dépôt de gaz' },
  { id: 'depot-gaz-2', name: 'Dépôt de gaz', brand: 'Indépendant', lat: 5.336311, lon: -4.069123, type: 'Dépôt de gaz' },
  { id: 'depot-gaz-3', name: 'Dépôt de gaz', brand: 'Indépendant', lat: 5.3531275, lon: -4.0958458, type: 'Dépôt de gaz' },
  { id: 'depot-gaz-4', name: 'Dépôt de gaz', brand: 'Indépendant', lat: 5.3505093, lon: -4.0990226, type: 'Dépôt de gaz' },
  { id: 'afriqoil', name: 'Afriqoil Yopougon', brand: 'Afriqoil', lat: 5.3288613, lon: -4.0608759, type: 'Station-service' },
  { id: 'ola-2', name: 'Ola Energy', brand: 'Ola Energy', lat: 5.3628728, lon: -4.0808265, type: 'Station-service' },
  { id: 'depot-gaz-5', name: 'Dépôt de gaz', brand: 'Indépendant', lat: 5.3301373, lon: -4.0737531, type: 'Dépôt de gaz' },
]
