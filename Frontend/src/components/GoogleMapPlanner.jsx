import { useMemo, useState } from "react";
import {
  GoogleMap,
  MarkerF,
  DirectionsRenderer,
  useJsApiLoader
} from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "480px"
};

const defaultCenter = {
  lat: 40.7128,
  lng: -74.006
};

const libraries = ["places"];

function GoogleMapPlanner() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries
  });

  const [mapRef, setMapRef] = useState(null);
  const [searchLocation, setSearchLocation] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [searchMarker, setSearchMarker] = useState(null);
  const [directions, setDirections] = useState(null);
  const [summary, setSummary] = useState({ distance: "--", duration: "--" });
  const [error, setError] = useState("");
  const [loadingRoute, setLoadingRoute] = useState(false);

  const center = useMemo(() => searchMarker || defaultCenter, [searchMarker]);

  async function handleSearchLocation() {
    if (!searchLocation.trim()) {
      setError("Enter a location to search.");
      return;
    }

    if (!window.google) {
      setError("Google Maps is not loaded yet.");
      return;
    }

    setError("");
    const geocoder = new window.google.maps.Geocoder();

    geocoder.geocode({ address: searchLocation }, (results, status) => {
      if (status !== "OK" || !results?.length) {
        setError("Location not found. Try a more specific query.");
        return;
      }

      const location = results[0].geometry.location;
      const position = { lat: location.lat(), lng: location.lng() };
      setSearchMarker(position);

      if (mapRef) {
        mapRef.panTo(position);
        mapRef.setZoom(13);
      }
    });
  }

  async function handleDrawRoute() {
    if (!origin.trim() || !destination.trim()) {
      setError("Enter both origin and destination.");
      return;
    }

    if (!window.google) {
      setError("Google Maps is not loaded yet.");
      return;
    }

    setLoadingRoute(true);
    setError("");

    try {
      const directionsService = new window.google.maps.DirectionsService();
      const result = await directionsService.route({
        origin,
        destination,
        travelMode: window.google.maps.TravelMode.DRIVING
      });

      const firstLeg = result.routes?.[0]?.legs?.[0];
      setDirections(result);
      setSummary({
        distance: firstLeg?.distance?.text || "--",
        duration: firstLeg?.duration?.text || "--"
      });

      if (mapRef && result.routes?.[0]?.bounds) {
        mapRef.fitBounds(result.routes[0].bounds);
      }
    } catch {
      setError("Unable to draw route for the provided places.");
      setDirections(null);
      setSummary({ distance: "--", duration: "--" });
    } finally {
      setLoadingRoute(false);
    }
  }

  function handleClearRoute() {
    setDirections(null);
    setSummary({ distance: "--", duration: "--" });
    setError("");
  }

  if (!apiKey) {
    return (
      <div className="card-surface p-5">
        <p className="text-sm text-red-700">
          Missing Google Maps API key. Add VITE_GOOGLE_MAPS_API_KEY to your frontend .env file.
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="card-surface p-5">
        <p className="text-sm text-red-700">Failed to load Google Maps script.</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="card-surface p-5">
        <p className="text-sm text-slate-600">Loading map...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="card-surface grid gap-3 p-5 md:grid-cols-3">
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Search location (e.g. Eiffel Tower)"
          value={searchLocation}
          onChange={(e) => setSearchLocation(e.target.value)}
        />
        <button
          type="button"
          onClick={handleSearchLocation}
          className="rounded-xl bg-brand-teal px-4 py-2 font-semibold text-white"
        >
          Search Location
        </button>
      </div>

      <div className="card-surface grid gap-3 p-5 md:grid-cols-4">
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Origin"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
        />
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
        <button
          type="button"
          onClick={handleDrawRoute}
          disabled={loadingRoute}
          className="rounded-xl bg-brand-ink px-4 py-2 font-semibold text-white disabled:opacity-60"
        >
          {loadingRoute ? "Drawing..." : "Draw Route"}
        </button>
        <button
          type="button"
          onClick={handleClearRoute}
          className="rounded-xl border border-slate-300 px-4 py-2 font-semibold text-slate-700"
        >
          Clear Route
        </button>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={10}
        onLoad={(map) => setMapRef(map)}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: true
        }}
      >
        {searchMarker && <MarkerF position={searchMarker} />}
        {directions && <DirectionsRenderer directions={directions} />}
      </GoogleMap>

      <div className="card-surface p-5">
        <h2 className="text-xl font-bold">Route Summary</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs uppercase text-slate-500">Distance</p>
            <p className="text-lg font-bold">{summary.distance}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs uppercase text-slate-500">Travel Time</p>
            <p className="text-lg font-bold">{summary.duration}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs uppercase text-slate-500">Mode</p>
            <p className="text-lg font-bold">Driving</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GoogleMapPlanner;
