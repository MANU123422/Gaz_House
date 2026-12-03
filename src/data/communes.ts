export type AbidjanCommune = {
  name: string
  lat: number
  lon: number
}

export const ALL_COMMUNES = 'Toutes les communes'

export const abidjanCommunes: AbidjanCommune[] = [
  { name: 'Abobo', lat: 5.416, lon: -4.015 },
  { name: 'Adjamé', lat: 5.350, lon: -4.024 },
  { name: 'Anyama', lat: 5.495, lon: -4.051 },
  { name: 'Attécoubé', lat: 5.345, lon: -4.045 },
  { name: 'Bingerville', lat: 5.356, lon: -3.886 },
  { name: 'Cocody', lat: 5.348, lon: -3.990 },
  { name: 'Koumassi', lat: 5.297, lon: -3.947 },
  { name: 'Marcory', lat: 5.304, lon: -3.983 },
  { name: 'Plateau', lat: 5.324, lon: -4.019 },
  { name: 'Port-Bouët', lat: 5.256, lon: -3.927 },
  { name: 'Songon', lat: 5.320, lon: -4.250 },
  { name: 'Treichville', lat: 5.295, lon: -4.007 },
  { name: 'Yopougon', lat: 5.345, lon: -4.080 },
]
