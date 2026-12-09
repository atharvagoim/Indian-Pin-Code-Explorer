import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, MapPin, ArrowRight, RotateCcw } from "lucide-react";
import { cities } from "./cities";
import CityIcon, { landmarks } from "./CityIcon";
import CityAreas from "./CityAreas";
import NearbyServices from "./NearbyServices";
import PostOffices from "./PostOffices";
import "./styles.css";

const API = "https://api.postalpincode.in/pincode";
const digits = (s) => s.replace(/\D/g, "").slice(0, 6);

function Results({ pin, offices }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.scrollIntoView();
  }, []);

  return (
    <section className="results-section" ref={ref}>
      <div className="section-head">
        <div>
          <div className="section-kicker">SEARCH RESULT</div>
          <h2>{pin}</h2>
        </div>
      </div>
      <NearbyServices pin={pin} office={offices[0]}>
        <PostOffices pin={pin} offices={offices} />
      </NearbyServices>
    </section>
  );
}

function App() {
  const [city, setCity] = useState(null);
  const [query, setQuery] = useState("");
  const [pin, setPin] = useState(""); // the PIN whose results are on screen
  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const latest = useRef(0); // lets a newer search or a reset cancel an older one

  function reset() {
    latest.current++;
    setQuery("");
    setPin("");
    setOffices([]);
    setError("");
    setLoading(false);
  }

  function selectCity(next) {
    setCity(next);
    reset();
  }

  async function search(input = query) {
    const value = digits(input);
    const id = ++latest.current;
    setQuery(value);
    setOffices([]);
    setPin("");
    setError("");
    if (value.length !== 6) return setError("Enter a valid 6-digit PIN code.");

    setLoading(true);
    try {
      const response = await fetch(`${API}/${value}`);
      if (!response.ok) throw new Error("Network error. Please try again.");
      const [data] = await response.json();
      if (data?.Status !== "Success" || !data.PostOffice?.length) throw new Error("No postal records found.");
      if (id !== latest.current) return;
      setOffices(data.PostOffice);
      setPin(value);
    } catch (e) {
      if (id === latest.current) setError(e.message || "Unable to fetch PIN details.");
    } finally {
      if (id === latest.current) setLoading(false);
    }
  }

  return (
    <main style={city ? { "--c": landmarks[city.name].color } : undefined}>
      <section className="hero">
        <h1>{city ? `Explore ${city.name}` : "Find the area behind a PIN"}</h1>
        <p className="subtitle">Hospitals, police, banks and more for any Indian PIN code.</p>

        <div className="search-wrap">
          <Search size={19} />
          <input
            inputMode="numeric"
            maxLength={6}
            value={query}
            onChange={(e) => setQuery(digits(e.target.value))}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder={`PIN code, e.g. ${(city || cities[0]).example}`}
            aria-label="PIN code"
          />
          {query && (
            <button className="clear" onClick={reset} aria-label="Clear">
              <RotateCcw size={16} />
            </button>
          )}
          <button className="search-btn" onClick={() => search()} disabled={loading}>
            {loading ? "Searching…" : "Search"} <ArrowRight size={16} />
          </button>
        </div>

        {error && (
          <div className="error" role="alert">
            <strong>Couldn’t find that PIN.</strong>
            <span>{error}</span>
          </div>
        )}

        <nav className="city-tabs" aria-label="Choose a city">
          {cities.map((c) => {
            const active = c.name === city?.name;
            return (
              <button
                key={c.name}
                style={{ "--c": landmarks[c.name].color }}
                aria-pressed={active}
                title={landmarks[c.name].name}
                onClick={() => selectCity(active ? null : c)}
              >
                <CityIcon city={c.name} size={34} />
                <span>{c.name}</span>
              </button>
            );
          })}
        </nav>
      </section>

      {(city || offices.length > 0) && (
        <div className="content">
          {city && <CityAreas key={city.name} city={city} selectedPin={pin} onPick={search} />}
          {offices.length > 0 && <Results key={pin} pin={pin} offices={offices} />}
        </div>
      )}

      <footer>
        <div><MapPin size={15} /> India Pincode Explorer</div>
        <p>Postal data is fetched from the Postal PIN Code API, which states that its data is collected from India Post. Verify important addresses with India Post before use.</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
