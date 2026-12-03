const mapContainer = document.getElementById("map");

if (mapContainer) {
  const mapToken = mapContainer.dataset.mapToken;
  const coordinates = mapContainer.dataset.coordinates
    .split(",")
    .map((coordinate) => Number(coordinate.trim()));

  if (!mapToken) {
    mapContainer.textContent = "Map unavailable: map token is not configured.";
    console.error("Mapbox token is missing.");
  } else if (!window.mapboxgl) {
    mapContainer.textContent = "Map unavailable: the map library could not be loaded.";
    console.error("Mapbox GL JS is not loaded.");
  } else if (
    coordinates.length !== 2 ||
    coordinates.some((coordinate) => !Number.isFinite(coordinate))
  ) {
    mapContainer.textContent = "Map unavailable: listing coordinates are missing.";
    console.error("Listing coordinates are missing or invalid.");
  } else {
    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
      container: mapContainer,
      style: "mapbox://styles/mapbox/streets-v12",
      center: coordinates,
      zoom: 9,
    });

    const popup = new mapboxgl.Popup({offset: 25})
      .setHTML("<p>Exact location will be provided after booking</p>");

    new mapboxgl.Marker({color: "red"})
      .setLngLat(coordinates)
      .setPopup(popup)
      .addTo(map);
  }
}
