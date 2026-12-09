import React, { useState } from "react";
import { Copy, Check, Navigation } from "lucide-react";
import { mapsSearch } from "./maps";

const fields = ["District", "Division", "Region", "State"];

export default function PostOffices({ pin, offices }) {
  const [copied, setCopied] = useState("");

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // clipboard needs https and a user gesture
    }
    setCopied(text);
    setTimeout(() => setCopied(""), 1200);
  }

  return (
    <div className="result-grid">
      {offices.map((o, i) => (
        <article className="result-card" key={`${o.Name}-${i}`}>
          <div className="card-top">
            <h3>{o.Name}</h3>
            <button className="copy" onClick={() => copy(o.Name)} title="Copy area name" aria-label={`Copy ${o.Name}`}>
              {copied === o.Name ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
          <div className="meta">
            <span>{o.DeliveryStatus || "Postal Office"}</span>
            <span>{o.BranchType || "Post Office"}</span>
          </div>
          <div className="details">
            {fields.map((f) => (
              <div key={f}><label>{f}</label><strong>{o[f] || "—"}</strong></div>
            ))}
          </div>
          <a className="maps-link" href={mapsSearch(`${o.Name}, ${o.District}, ${o.State} ${pin}`)} target="_blank" rel="noopener noreferrer">
            <Navigation size={14} /> View on Google Maps
          </a>
        </article>
      ))}
    </div>
  );
}
