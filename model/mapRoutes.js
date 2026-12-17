export async function fetchBestRoutes({ apiKey, origin, destination }) {
  const res = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
    method: "POST",
    body: JSON.stringify({
      "origin": {
        "location": {
          "latLng": {
            "latitude": origin.latitude,
            "longitude": origin.longitude
          }
        }
      },
      "destination": {
        "location": {
          "latLng": {
            "latitude": destination.latitude,
            "longitude": destination.longitude
          }
        }
      },
      "travelMode": "DRIVE",
      "routingPreference": "TRAFFIC_AWARE",
      "computeAlternativeRoutes": true
    }),
    headers: {
      "Content-type": "application/json",
      "X-Goog-FieldMask": "routes.duration,routes.distanceMeters,routes.description",
      "X-Goog-Api-Key": apiKey
    }
  })

  if (!res.ok) {
    throw new Error(`Routes API error ${res.status}: ${await res.text()}`)
  }

  return res.json()
}
