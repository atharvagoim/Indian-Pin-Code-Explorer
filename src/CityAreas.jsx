import React, { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

// One small file per city, fetched only when that city is opened
const loaders = import.meta.glob("./pins/*.json", { import: "default" });

// Areas and PIN codes of one city. Give it key={city.name} so it starts fresh for each city.
export default function CityAreas({ city, selectedPin, onPick }) {
  const [pins, setPins] = useState(null);
  const [filter, setFilter] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.scrollIntoView();
    loaders[`./pins/${city.name}.json`]().then(setPins);
  }, [city.name]);

  const q = filter.trim().toLowerCase();
  const shown = (pins || []).filter((row) => row.join(" ").toLowerCase().includes(q));

  return (
    <section className="areas" ref={ref}>
      <div className="section-head">
        <div>
          <h2>{city.name} areas and PIN codes</h2>
          <span className="count">{pins ? `${shown.length} PIN ${shown.length === 1 ? "code" : "codes"}` : "Loading…"}</span>
        </div>
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Find an area or PIN"
          aria-label={`Find an area or PIN in ${city.name}`}
        />
      </div>

      <div className="area-grid">
        {shown.map(([pin, area, offices]) => (
          <button key={pin} aria-pressed={pin === selectedPin} onClick={() => onPick(pin)}>
            <MapPin size={16} />
            <span>
              {area}
              {offices && offices !== area && <small>{offices}</small>}
            </span>
            <strong>{pin}</strong>
          </button>
        ))}
      </div>

      {pins && !shown.length && <p className="note">No match in this list. Type the 6-digit PIN in the search box above.</p>}
    </section>
  );
}
