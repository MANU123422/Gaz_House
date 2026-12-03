import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight, ExternalLink, LocateFixed, MapPin, Search } from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { pointsOfSale, type PointOfSale } from './data/pointsOfSale'
import { ALL_COMMUNES, type AbidjanCommune } from './data/communes'

const allAbidjanCenter: AbidjanCommune = { name: ALL_COMMUNES, lat: 5.34, lon: -4.02 }

type Props = {
  commune: string
  communes: AbidjanCommune[]
  onCommuneChange: (commune: string) => void
}

function MapView({ commune, communes, onCommuneChange }: Props) {
  const mapElement = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const markerLayer = useRef<L.LayerGroup | null>(null)
  const [query, setQuery] = useState('')
  const [selectedPoint, setSelectedPoint] = useState<PointOfSale | null>(null)
  const communeCenter = commune === ALL_COMMUNES
    ? allAbidjanCenter
    : communes.find((item) => item.name === commune) ?? communes[0]
  const osmQuery = commune === ALL_COMMUNES ? 'gaz butane Abidjan Côte d’Ivoire' : `gaz butane ${commune}, Abidjan`
  const osmSearchUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(osmQuery)}`

  const filteredPoints = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr')
    const communePoints = commune === 'Yopougon' ? pointsOfSale : []
    return communePoints.filter((point) =>
      `${point.name} ${point.brand} ${point.type}`.toLocaleLowerCase('fr').includes(normalizedQuery),
    )
  }, [commune, query])

  const filteredCommunes = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr')
    return communes.filter((item) => item.name.toLocaleLowerCase('fr').includes(normalizedQuery))
  }, [communes, query])

  useEffect(() => {
    if (!mapElement.current || mapInstance.current) return

    const map = L.map(mapElement.current, { scrollWheelZoom: false }).setView([5.345, -4.025], 11)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map)
    L.control.scale({ metric: true, imperial: false }).addTo(map)
    const layer = L.layerGroup().addTo(map)
    mapInstance.current = map
    markerLayer.current = layer

    return () => {
      map.remove()
      mapInstance.current = null
      markerLayer.current = null
    }
  }, [])

  useEffect(() => {
    if (!mapInstance.current || !communeCenter) return
    setSelectedPoint(null)
    setQuery('')
    if (commune === ALL_COMMUNES) return
    mapInstance.current.setView([communeCenter.lat, communeCenter.lon], 13)
  }, [commune, communeCenter])

  useEffect(() => {
    if (!mapInstance.current || !markerLayer.current) return
    markerLayer.current.clearLayers()

    if (commune === ALL_COMMUNES) {
      const bounds = L.latLngBounds([])
      filteredCommunes.forEach((item) => {
        const marker = L.marker([item.lat, item.lon], {
          icon: L.divIcon({
            className: 'commune-marker-icon',
            html: '<span class="commune-marker"><i></i></span>',
            iconSize: [30, 30],
            iconAnchor: [15, 15],
          }),
        }).addTo(markerLayer.current!)
        marker.bindTooltip(item.name, { direction: 'top', offset: [0, -12] })
        marker.on('click', () => onCommuneChange(item.name))
        bounds.extend([item.lat, item.lon])
      })
      if (bounds.isValid()) {
        mapInstance.current.fitBounds(bounds, {
          padding: [28, 28],
          maxZoom: filteredCommunes.length === 1 ? 13 : 11,
        })
      }
      return
    }

    if (commune !== 'Yopougon' && communeCenter) {
      L.marker([communeCenter.lat, communeCenter.lon], {
        icon: L.divIcon({
          className: 'commune-center-icon',
          html: '<span class="commune-center-marker"></span>',
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        }),
      })
        .bindTooltip(`${commune} · repère indicatif`, { direction: 'top', offset: [0, -12] })
        .addTo(markerLayer.current)
      return
    }

    const bounds = L.latLngBounds([])
    filteredPoints.forEach((point) => {
      const marker = L.marker([point.lat, point.lon], {
        icon: L.divIcon({
          className: 'sale-marker-icon',
          html: `<span class="sale-marker ${point.type === 'Dépôt de gaz' ? 'depot' : ''}"></span>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        }),
      }).addTo(markerLayer.current!)
      marker.bindTooltip(point.name, { direction: 'top', offset: [0, -10] })
      marker.on('click', () => setSelectedPoint(point))
      bounds.extend([point.lat, point.lon])
    })
    if (bounds.isValid()) mapInstance.current.fitBounds(bounds, { padding: [28, 28], maxZoom: 14 })
  }, [commune, communeCenter, filteredCommunes, filteredPoints, onCommuneChange])

  const focusPoint = (point: PointOfSale) => {
    setSelectedPoint(point)
    mapInstance.current?.flyTo([point.lat, point.lon], 16, { duration: 0.6 })
  }

  const resetMapView = () => {
    const map = mapInstance.current
    if (!map || !communeCenter) return

    if (commune === ALL_COMMUNES && filteredCommunes.length) {
      map.fitBounds(
        L.latLngBounds(filteredCommunes.map((item) => [item.lat, item.lon])),
        { padding: [36, 36], maxZoom: filteredCommunes.length === 1 ? 13 : 11 },
      )
      return
    }

    if (commune === 'Yopougon' && filteredPoints.length) {
      map.fitBounds(
        L.latLngBounds(filteredPoints.map((point) => [point.lat, point.lon])),
        { padding: [36, 36], maxZoom: 14 },
      )
      return
    }

    map.flyTo([communeCenter.lat, communeCenter.lon], 13, { duration: 0.5 })
  }

  const openMapSearch = () => window.open(osmSearchUrl, '_blank', 'noopener,noreferrer')

  return (
    <section className="map-page">
      <div className="map-heading">
        <div>
          <p className="eyebrow">District autonome d’Abidjan</p>
          <h1>{commune === ALL_COMMUNES ? 'Abidjan, en un coup d’œil' : `Points de vente · ${commune}`}</h1>
          <p className="map-subtitle">
            {commune === ALL_COMMUNES ? 'Explorez les 13 communes du District autonome' : 'Stations-service et dépôts de gaz référencés'}
          </p>
        </div>
      </div>

      <div className="map-toolbar">
        <label className="map-search">
          <Search size={18} />
          <input
            aria-label={commune === ALL_COMMUNES ? 'Rechercher une commune' : 'Rechercher un point de vente'}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={commune === ALL_COMMUNES ? 'Rechercher une commune…' : 'Quartier, nom, marque…'}
          />
          <span>{commune === ALL_COMMUNES ? filteredCommunes.length : filteredPoints.length}</span>
        </label>

        <label className="map-commune-select">
          <MapPin size={18} />
          <span>Zone</span>
          <select value={commune} onChange={(event) => onCommuneChange(event.target.value)} aria-label="Choisir une commune">
            <option value={ALL_COMMUNES}>{ALL_COMMUNES}</option>
            {communes.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
          </select>
        </label>
      </div>

      <div className="map-layout">
        <div className="map-visual">
          <div ref={mapElement} className="abidjan-map" aria-label={`Carte interactive des points de vente à ${commune}`} />
          <button className="map-reset-control" type="button" onClick={resetMapView} aria-label="Recentrer la carte" title="Recentrer la carte">
            <LocateFixed size={19} />
          </button>
          <div className="map-legend">
            {commune === ALL_COMMUNES
              ? <span><i className="commune-legend" /> Centres indicatifs des communes</span>
              : <><span><i /> Stations-service</span><span><i className="depot" /> Dépôts de gaz</span></>}
          </div>

          <p className="map-disclaimer">
            {commune === ALL_COMMUNES
              ? <>La vue générale affiche un repère indicatif par commune, pas les limites administratives. Les points de vente détaillés intégrés sont renseignés pour Yopougon. <a href={osmSearchUrl} target="_blank" rel="noreferrer">Rechercher dans tout Abidjan sur OpenStreetMap</a>.</>
              : <>Les repères des communes sont indicatifs. Les points détaillés intégrés sont actuellement renseignés pour Yopougon. <a href={osmSearchUrl} target="_blank" rel="noreferrer">Rechercher dans {commune} sur OpenStreetMap</a>. Confirmez la vente et le stock auprès du commerçant.</>}
          </p>

          {commune !== 'Yopougon' && (
            <button className="commune-map-cta" type="button" onClick={openMapSearch}>
              <MapPin size={17} />
              <span><strong>{commune === ALL_COMMUNES ? 'Explorer tout Abidjan' : `Explorer ${commune}`}</strong><small>Ouvrir les résultats cartographiques OpenStreetMap</small></span>
              <ExternalLink size={16} />
            </button>
          )}

          {selectedPoint && (
            <div className="selected-place">
              <div className={`place-pin ${selectedPoint.type === 'Dépôt de gaz' ? 'depot' : ''}`}><MapPin size={18} /></div>
              <div className="place-copy"><strong>{selectedPoint.name}</strong><span>{selectedPoint.brand} · {selectedPoint.type}</span></div>
              <a
                href={`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${communeCenter.lat}%2C${communeCenter.lon}%3B${selectedPoint.lat}%2C${selectedPoint.lon}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Itinéraire vers ${selectedPoint.name}`}
              >
                <ExternalLink size={17} />
              </a>
            </div>
          )}
        </div>

        <div className="point-list">
          <div className="point-list-heading">
            <h2>{commune === ALL_COMMUNES ? 'Les communes' : commune === 'Yopougon' ? 'Stations et dépôts' : 'À proximité'}</h2>
            <span>{commune === ALL_COMMUNES ? filteredCommunes.length : filteredPoints.length} {commune === ALL_COMMUNES ? 'zones' : 'lieux'}</span>
          </div>
          {commune === ALL_COMMUNES && filteredCommunes.length ? filteredCommunes.map((item) => (
            <button className="point-row commune-row" type="button" key={item.name} onClick={() => onCommuneChange(item.name)}>
              <span className="point-icon commune-point-icon"><MapPin size={17} /></span>
              <span className="point-label"><strong>{item.name}</strong><small>Explorer la commune</small></span>
              <ChevronRight size={17} />
            </button>
          )) : commune !== ALL_COMMUNES && filteredPoints.length ? filteredPoints.map((point) => (
            <button className={`point-row ${selectedPoint?.id === point.id ? 'selected' : ''}`} type="button" key={point.id} onClick={() => focusPoint(point)}>
              <span className={`point-icon ${point.type === 'Dépôt de gaz' ? 'depot' : ''}`}><MapPin size={17} /></span>
              <span className="point-label"><strong>{point.name}</strong><small>{point.brand} · {point.type}</small></span>
              <ExternalLink size={16} />
            </button>
          )) : (
            <div className="no-points">
              <p>
                {commune === ALL_COMMUNES
                  ? 'Aucune commune ne correspond à cette recherche.'
                  : commune === 'Yopougon'
                    ? 'Aucun point ne correspond à cette recherche.'
                    : `Les points détaillés de ${commune} ne sont pas encore intégrés à l’application.`}
              </p>
              {commune !== 'Yopougon' && <button type="button" onClick={openMapSearch}>Voir la recherche sur OpenStreetMap <ExternalLink size={14} /></button>}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default MapView
