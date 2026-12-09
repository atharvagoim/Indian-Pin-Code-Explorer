import React, { useRef, useState } from "react";
import {
  Navigation, Phone, Mail, Hospital, Stethoscope, Pill, Shield, FireExtinguisher,
  Landmark, CreditCard, School, Fuel, TrainFront, Bus
} from "lucide-react";
import { mapsDirections, mapsSearch } from "./maps";

const OSM = "https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&addressdetails=1";

// id is the OpenStreetMap category. km is how far to search (default 3).
const services = [
  { id: "post_office", label: "Post offices", icon: Mail, color: "#d9622b" },
  { id: "hospital", label: "Hospitals", icon: Hospital, color: "#d63a3a" },
  { id: "clinic", label: "Clinics", icon: Stethoscope, color: "#0f8f8f" },
  { id: "pharmacy", label: "Pharmacies", icon: Pill, color: "#2e9e5b" },
  { id: "police", label: "Police", icon: Shield, color: "#2f5fc4" },
  { id: "fire_station", label: "Fire stations", icon: FireExtinguisher, color: "#e0521f", km: 10 },
  { id: "bank", label: "Banks", icon: Landmark, color: "#7a5ab5" },
  { id: "atm", label: "ATMs", icon: CreditCard, color: "#b8860b" },
  { id: "school", label: "Schools", icon: School, color: "#c2477a" },
  { id: "fuel", label: "Fuel pumps", icon: Fuel, color: "#5f6b73" },
  { id: "station", label: "Metro / Rail", icon: TrainFront, color: "#5b6abf" },
  { id: "bus_station", label: "Bus stations", icon: Bus, color: "#8a6d3b" }
];

const emergency = [
  ["112", "All emergencies"],
  ["100", "Police"],
  ["101", "Fire"],
  ["108", "Ambulance"]
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const plain = (s) => String(s || "").toLowerCase().replace(/&|\band\b|[^a-z]/g, "");

async function osm(params) {
  const response = await fetch(`${OSM}&${new URLSearchParams(params)}`);
  if (!response.ok) throw new Error("The map service is busy. Wait a few seconds and try again.");
  return response.json();
}

// Find the centre of the PIN. A match in the wrong state is rejected.
async function locate(pin, office) {
  const area = office.Name.replace(/\(.*?\)/g, "").trim();
  const attempts = [
    { postalcode: pin },
    { q: `${area}, ${office.District}, ${office.State}` },
    { q: `${office.District}, ${office.State}` }
  ];
  for (const [i, attempt] of attempts.entries()) {
    const [hit] = await osm({ ...attempt, limit: 1 });
    const state = hit?.address?.state;
    if (hit && (!state || plain(state) === plain(office.State))) {
      return { lat: Number(hit.lat), lon: Number(hit.lon), name: hit.display_name.split(", ").slice(0, 3).join(", ") };
    }
    if (i < attempts.length - 1) await sleep(1100); // the map service allows about one request a second
  }
  throw new Error("Couldn’t place this PIN on the map. Use the Google Maps link below.");
}

function distanceKm(a, b) {
  const rad = (d) => (d * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

async function findNearby(centre, type, km) {
  const dLat = km / 111; // one degree of latitude is about 111 km
  const dLon = dLat / Math.cos((centre.lat * Math.PI) / 180);
  const places = await osm({
    q: `[${type}]`,
    viewbox: [centre.lon - dLon, centre.lat + dLat, centre.lon + dLon, centre.lat - dLat].join(","),
    bounded: 1,
    limit: 40,
    extratags: 1
  });

  return places
    .filter((p) => p.name)
    .map((p) => {
      const a = p.address || {};
      const point = { lat: Number(p.lat), lon: Number(p.lon) };
      return {
        id: p.place_id,
        name: p.name,
        address: [a.road, a.neighbourhood || a.suburb, a.postcode].filter(Boolean).join(", "),
        phone: p.extratags?.phone || p.extratags?.["contact:phone"],
        km: distanceKm(centre, point),
        ...point
      };
    })
    .sort((x, y) => x.km - y.km);
}

// Pick a service to see it. children is the post office list, which comes with the PIN.
export default function NearbyServices({ pin, office, children }) {
  const [selected, setSelected] = useState(null);
  const [places, setPlaces] = useState([]);
  const [centre, setCentre] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const cache = useRef({});

  const isPlaces = selected && selected.id !== "post_office";
  const km = selected?.km || 3;

  async function show(service) {
    setSelected(service);
    setError("");
    setPlaces([]);
    if (service.id === "post_office") return;
    setLoading(true);
    try {
      const point = centre || (await locate(pin, office));
      setCentre(point);
      cache.current[service.id] ||= await findNearby(point, service.id, service.km || 3);
      setPlaces(cache.current[service.id]);
    } catch (e) {
      setError(e.message || "Unable to load nearby services.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="services">
      <h2>Choose a service</h2>

      <div className="emergency">
        {emergency.map(([number, label]) => (
          <a key={number} href={`tel:${number}`}>
            <Phone size={13} /> <strong>{number}</strong> {label}
          </a>
        ))}
      </div>

      <div className="chips">
        {services.map(({ icon: Icon, ...s }) => (
          <button
            key={s.id}
            style={{ "--c": s.color }}
            aria-pressed={selected?.id === s.id}
            disabled={loading}
            onClick={() => show(s)}
          >
            <Icon size={24} />
            <span>{s.label}</span>
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {selected?.id === "post_office" && <div className="picked">{children}</div>}
        {loading && <p className="note">Searching for {selected.label.toLowerCase()}…</p>}
        {error && <p className="note">{error}</p>}

        {isPlaces && !loading && !error && (
          <>
            <p className="note">
              {places.length ? `Showing ${places.length}` : "None listed"} within about {km} km of {centre.name}.
            </p>
            <div className="result-grid">
              {places.map((p) => (
                <article className="place-card" key={p.id}>
                  <h3>{p.name}</h3>
                  <p>{p.address || "Address not listed"}</p>
                  <div className="place-actions">
                    <span>{p.km.toFixed(1)} km</span>
                    {p.phone && <a href={`tel:${p.phone.split(";")[0]}`}><Phone size={13} /> Call</a>}
                    <a href={mapsDirections(p.lat, p.lon)} target="_blank" rel="noopener noreferrer">
                      <Navigation size={13} /> Directions
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {isPlaces && !loading && (
          <p className="note">
            The list may be incomplete.{" "}
            <a
              href={mapsSearch(`${selected.label} near ${office.Name}, ${office.District} ${pin}`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Search {selected.label.toLowerCase()} on Google Maps
            </a>{" "}
            · Place data © OpenStreetMap contributors
          </p>
        )}
      </div>
    </div>
  );
}
