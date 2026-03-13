import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { mockParcels } from '../data/mockData'

const PARCEL_STYLE = {
  color: '#c94430',
  weight: 1.5,
  opacity: 0.9,
  fillColor: '#f5543a',
  fillOpacity: 0.35,
}

const PARCEL_HOVER_STYLE = {
  color: '#c94430',
  weight: 2,
  opacity: 1,
  fillColor: '#f5543a',
  fillOpacity: 0.55,
}

const PARCEL_SELECTED_STYLE = {
  color: '#c94430',
  weight: 2.5,
  opacity: 1,
  fillColor: '#f5543a',
  fillOpacity: 0.75,
}

export default function MapView({ selectedParcelId, onParcelClick }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const layersRef = useRef({})
  const selectedParcelIdRef = useRef(selectedParcelId)

  // Keep ref in sync so event handlers always see current value
  useEffect(() => {
    selectedParcelIdRef.current = selectedParcelId
  }, [selectedParcelId])

  useEffect(() => {
    if (mapInstanceRef.current) return

    const map = L.map(mapRef.current, {
      center: [34.607, -98.397],
      zoom: 13,
      zoomControl: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      opacity: 0.7,
    }).addTo(map)

    // Add parcel GeoJSON layer
    L.geoJSON(mockParcels, {
      style: () => PARCEL_STYLE,
      onEachFeature: (feature, layer) => {
        const id = feature.id
        layersRef.current[id] = layer

        layer.on('mouseover', () => {
          if (id !== selectedParcelIdRef.current) {
            layer.setStyle(PARCEL_HOVER_STYLE)
          }
        })

        layer.on('mouseout', () => {
          if (id !== selectedParcelIdRef.current) {
            layer.setStyle(PARCEL_STYLE)
          }
        })

        layer.on('click', () => {
          onParcelClick(feature.properties, id)
        })
      },
    }).addTo(map)

    mapInstanceRef.current = map

    return () => {
      map.remove()
      mapInstanceRef.current = null
      layersRef.current = {}
    }
  }, [])

  // Update selected parcel style when selection changes
  useEffect(() => {
    if (!mapInstanceRef.current) return

    // Reset all layers
    Object.entries(layersRef.current).forEach(([, layer]) => {
      layer.setStyle(PARCEL_STYLE)
    })

    // Highlight selected
    if (selectedParcelId && layersRef.current[selectedParcelId]) {
      layersRef.current[selectedParcelId].setStyle(PARCEL_SELECTED_STYLE)
    }
  }, [selectedParcelId])

  return (
    <div
      ref={mapRef}
      className="w-full h-full"
      style={{ zIndex: 0 }}
    />
  )
}
