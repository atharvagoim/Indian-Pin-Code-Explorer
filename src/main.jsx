import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, MapPin, Building2, Copy, Check, ArrowRight, RotateCcw, Navigation } from "lucide-react";
import "./styles.css";

const API = "https://api.postalpincode.in";

function mapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

const popular = [
  ["560001", "Bengaluru GPO / Central Bengaluru"],
  ["560003", "Malleswaram / Palace Guttahalli"],
  ["560008", "HAL II Stage"],
  ["560010", "Rajajinagar"],
  ["560011", "Madhavan Park"],
  ["560016", "Ramamurthy Nagar"],
  ["560017", "Domlur / NAL"],
  ["560019", "Gaviopuram Extension"],
  ["560030", "Adugodi"],
  ["560034", "Koramangala"],
  ["560037", "Marathahalli"],
  ["560038", "Indiranagar"],
  ["560043", "Banaswadi"],
  ["560045", "Arabic College"],
  ["560048", "Mahadevapura"],
  ["560050", "Banashankari I Stage"],
  ["560054", "Mathikere"],
  ["560056", "Bangalore University"],
  ["560064", "Yelahanka"],
  ["560066", "Whitefield"],
  ["560068", "Bommanahalli"],
  ["560070", "Banashankari II Stage"],
  ["560072", "Nagarbhavi"],
  ["560076", "BTM Layout"],
  ["560078", "JP Nagar"],
  ["560083", "Bannerghatta"],
  ["560085", "Banashankari III Stage / Kathriguppe"],
  ["560091", "Viswaneedam"],
  ["560095", "Koramangala VI Block"],
  ["560098", "Rajarajeshwarinagar"],
  ["560100", "Electronic City"],
  ["560102", "HSR Layout"],
  ["560103", "Bellandur / ORR"],
  ["560108", "Anjanapura"],
  ["560109", "Thalaghattapura"],
  ["560110", "Ullalu Upanagar"],
  ["560111", "Kumaraswamy Layout"],
  ["560114", "Begur"]
];

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchedPin, setSearchedPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const filteredPopular = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return popular;
    return popular.filter(([pin, area]) => pin.includes(q) || area.toLowerCase().includes(q));
  }, [query]);

  async function searchPin(pin = query) {
    const value = String(pin).replace(/\D/g, "").slice(0, 6);
    setQuery(value);
    setError("");
    setResults([]);
    if (value.length !== 6) {
      setError("Enter a valid 6-digit Bangalore PIN code.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API}/pincode/${value}`);
      if (!response.ok) throw new Error("Network error");
      const data = await response.json();

      if (!data?.[0] || data[0].Status !== "Success" || !data[0].PostOffice?.length) {
        throw new Error("No postal records found.");
      }

      const offices = data[0].PostOffice.filter(
        (x) => String(x.State || "").toLowerCase() === "karnataka"
      );

      if (!offices.length) {
        throw new Error("This PIN was found, but it is not in Karnataka.");
      }

      const bangalore = offices.filter((x) =>
        /bangalore|bengaluru/i.test(`${x.District} ${x.Division} ${x.Region} ${x.Name}`)
      );

      setResults(bangalore.length ? bangalore : offices);
      setSearchedPin(value);
    } catch (e) {
      setError(e.message || "Unable to fetch PIN details.");
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text) {
    await navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(""), 1200);
  }

  function reset() {
    setQuery("");
    setResults([]);
    setSearchedPin("");
    setError("");
  }

  return (
    <main>
      <section className="hero">
        <div className="topbar">
          <div className="brand">
            <div className="brand-mark"><MapPin size={19} /></div>
            <span>PIN Explorer</span>
          </div>
          <span className="city-pill">Bengaluru · Karnataka</span>
        </div>

        <div className="hero-inner">
          <div className="eyebrow">BANGALORE PINCODE DIRECTORY</div>
          <h1>Find the area<br /><span>behind a PIN.</span></h1>
          <p className="subtitle">
            Search a 6-digit PIN code and instantly see its postal areas,
            post offices, district and delivery details.
          </p>

          <div className="search-wrap">
            <Search size={21} />
            <input
              inputMode="numeric"
              maxLength="6"
              value={query}
              onChange={(e) => setQuery(e.target.value.replace(/\D/g, "").slice(0, 6))}
              onKeyDown={(e) => e.key === "Enter" && searchPin()}
              placeholder="Enter Bangalore PIN code · e.g. 560038"
              aria-label="Bangalore PIN code"
            />
            {query && <button className="clear" onClick={reset} aria-label="Clear"><RotateCcw size={16} /></button>}
            <button className="search-btn" onClick={() => searchPin()} disabled={loading}>
              {loading ? "Searching…" : "Explore"} <ArrowRight size={17} />
            </button>
          </div>

          <div className="quick-row">
            <span>Try:</span>
            {["560038", "560066", "560034", "560100"].map((pin) => (
              <button key={pin} onClick={() => searchPin(pin)}>{pin}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="content">
        {error && (
          <div className="error">
            <strong>Couldn’t find that PIN.</strong>
            <span>{error}</span>
          </div>
        )}

        {results.length > 0 && (
          <div className="results-section">
            <div className="section-head">
              <div>
                <div className="section-kicker">SEARCH RESULT</div>
                <h2>{searchedPin}</h2>
              </div>
              <span className="count">{results.length} postal {results.length === 1 ? "office" : "offices"}</span>
            </div>

            <div className="result-grid">
              {results.map((office, i) => (
                <article className="result-card" key={`${office.Name}-${i}`}>
                  <div className="card-top">
                    <div className="office-icon"><Building2 size={19} /></div>
                    <button className="copy" onClick={() => copyText(office.Name)} title="Copy area name">
                      {copied === office.Name ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                  <h3>{office.Name}</h3>
                  <div className="meta">
                    <span>{office.DeliveryStatus || "Postal Office"}</span>
                    <span>{office.BranchType || "Post Office"}</span>
                  </div>
                  <div className="details">
                    <div><label>District</label><strong>{office.District || "—"}</strong></div>
                    <div><label>Division</label><strong>{office.Division || "—"}</strong></div>
                    <div><label>Region</label><strong>{office.Region || "—"}</strong></div>
                    <div><label>State</label><strong>{office.State || "—"}</strong></div>
                  </div>
                  <a
                    className="maps-link"
                    href={mapsUrl(`${office.Name}, ${office.District}, ${office.State} ${searchedPin}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation size={14} /> View on Google Maps
                  </a>
                </article>
              ))}
            </div>
          </div>
        )}

        {!results.length && (
          <section className="directory">
            <div className="section-head">
              <div>
                <div className="section-kicker">POPULAR LOOKUPS</div>
                <h2>Bangalore PIN codes</h2>
              </div>
              <span className="count">{filteredPopular.length} entries</span>
            </div>

            <div className="pin-grid">
              {filteredPopular.map(([pin, area]) => (
                <div className="pin-card" key={pin}>
                  <button className="pin-card-main" onClick={() => searchPin(pin)}>
                    <div>
                      <strong>{pin}</strong>
                      <span>{area}</span>
                    </div>
                    <ArrowRight size={17} />
                  </button>
                  <a
                    className="pin-card-maps"
                    href={mapsUrl(`${area}, Bengaluru, Karnataka ${pin}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View on Google Maps"
                    aria-label={`View ${area} on Google Maps`}
                  >
                    <Navigation size={15} />
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer>
          <div><MapPin size={15} /> Bangalore Pincode Explorer</div>
          <p>Postal data is fetched from the Postal PIN Code API, which states that its data is collected from India Post. Verify important addresses with India Post before use.</p>
        </footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
