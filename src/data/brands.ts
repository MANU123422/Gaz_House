export type GasBrand = {
  name: string
  color: string
  description: string
  formats: string
  website: string
}

export const gasBrands: GasBrand[] = [
  {
    name: 'PETROCI',
    color: '#155f45',
    description: 'Distributeur ivoirien de gaz butane',
    formats: '6 kg · 12,5 kg · 28 kg',
    website: 'https://www.petroci.ci/distribution-de-gaz/',
  },
  {
    name: 'Corlay',
    color: '#e33038',
    description: 'Gaz butane conditionné pour la maison',
    formats: '6 kg · 12 kg',
    website: 'https://www.corlay.ci/gaz/',
  },
  {
    name: 'Pétro Ivoire',
    color: '#ed8b26',
    description: 'Énergie et gaz en Côte d’Ivoire',
    formats: 'Formats à confirmer auprès du revendeur',
    website: 'https://www.petroivoire.com/gaz',
  },
  {
    name: 'Oryx Energies',
    color: '#dc2636',
    description: 'Carburants et GPL en Côte d’Ivoire',
    formats: 'Formats à confirmer auprès du revendeur',
    website: 'https://www.oryxenergies.com/ci/fr',
  },
]
