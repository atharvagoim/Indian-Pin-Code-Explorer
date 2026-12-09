import React from "react";

// One landmark per city, drawn as line art on a 48 x 48 grid
export const landmarks = {
  Mumbai: {
    name: "Gateway of India",
    color: "#1f7ae0",
    art: (
      <>
        <path d="M4 42h40M8 42V16h32v26M6 16h36" />
        <path d="M19 42V29c0-4 2.500-6 5-8 2.500 2 5 4 5 8v13" />
        <path d="M11 42V32a2.500 2.500 0 0 1 5 0v10M32 42V32a2.500 2.500 0 0 1 5 0v10" />
        <path d="M8 16v-5l2-3 2 3v5M36 16v-5l2-3 2 3v5M19 16a5 5 0 0 1 10 0" />
      </>
    )
  },
  Delhi: {
    name: "India Gate",
    color: "#d9622b",
    art: (
      <>
        <path d="M6 43h36M11 43V17h26v26" />
        <path d="M18 43V29a6 6 0 0 1 12 0v14" />
        <path d="M9 17h30M13 17v-5h22v5M17 12V8h14v4M21 8a3 3 0 0 1 6 0" />
        <path d="M11 22h26" />
      </>
    )
  },
  Bengaluru: {
    name: "Vidhana Soudha",
    color: "#2e9e5b",
    art: (
      <>
        <path d="M3 42h42M5 42V27h38v15M5 31h38" />
        <path d="M16 27v-5h16v5M18 22a6 7 0 0 1 12 0M24 15V8M24 8h4" />
        <path d="M7 27a3 3 0 0 1 6 0M35 27a3 3 0 0 1 6 0" />
        <path d="M11 42v-8M17 42v-8M24 42v-8M31 42v-8M37 42v-8" />
      </>
    )
  },
  Chennai: {
    name: "Temple gopuram",
    color: "#c0392b",
    art: (
      <>
        <path d="M6 43h36M10 43v-9h28v9M13 34l2-8h18l2 8M16 26l2-7h12l2 7M19 19l1.500-6h7l1.500 6" />
        <path d="M20.500 13c0-4 7-4 7 0M22 9V6M26 9V6M24 10V5" />
        <path d="M21 43v-5a3 3 0 0 1 6 0v5" />
      </>
    )
  },
  Hyderabad: {
    name: "Charminar",
    color: "#a0662b",
    art: (
      <>
        <path d="M4 43h40M12 43V20h24v23" />
        <path d="M7 43V12h5v8M36 20v-8h5v31" />
        <path d="M7 12a2.500 4 0 0 1 5 0M36 12a2.500 4 0 0 1 5 0M9.500 8V5M38.500 8V5" />
        <path d="M18 43V32c0-3 2.500-5 6-7 3.500 2 6 4 6 7v11M12 20h24M16 20v-4h16v4" />
        <path d="M7 24h5M36 24h5" />
      </>
    )
  },
  Kolkata: {
    name: "Howrah Bridge",
    color: "#5b6abf",
    art: (
      <>
        <path d="M3 32h42M11 38V10M37 38V10" />
        <path d="M3 25L11 10l9 14h8l9-14 8 15M11 10l-4 22M11 18l9 14V24l8 8v-8l9-6v-8M37 18l4 14" />
        <path d="M4 41c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0 5-2 8 0" />
      </>
    )
  },
  Pune: {
    name: "Shaniwar Wada",
    color: "#8e5a9e",
    art: (
      <>
        <path d="M3 43h42M6 43V20a6 4 0 0 1 12 0v23M30 43V20a6 4 0 0 1 12 0v23" />
        <path d="M18 24h12M18 24v-5h3v3h3v-3h3v3h3v-3" />
        <path d="M19 43V32a5 5 0 0 1 10 0v11M24 27v16M6 25h12M30 25h12" />
      </>
    )
  },
  Ahmedabad: {
    name: "Uttarayan kite",
    color: "#d63f7a",
    art: (
      <>
        <path d="M24 4L40 20 24 36 8 20Z" />
        <path d="M24 4v32M8 20c8-6 24-6 32 0" />
        <path d="M24 36l-4 7h8ZM24 43c0 2 4 1 6 2" />
      </>
    )
  },
  Jaipur: {
    name: "Hawa Mahal",
    color: "#d9506a",
    art: (
      <>
        <path d="M4 43h40M6 43V30h36v13M10 30V21h28v9M16 21v-8h16v8" />
        <path d="M20 13a4 5 0 0 1 8 0M24 8V4M10 21a3 3 0 0 1 6 0M32 21a3 3 0 0 1 6 0" />
        <path d="M11 38v-3a2 2 0 0 1 4 0v3M22 38v-3a2 2 0 0 1 4 0v3M33 38v-3a2 2 0 0 1 4 0v3M17 27v-1a2 2 0 0 1 4 0v1M27 27v-1a2 2 0 0 1 4 0v1" />
      </>
    )
  },
  Lucknow: {
    name: "Rumi Darwaza",
    color: "#b8860b",
    art: (
      <>
        <path d="M4 43h40M8 43V22C10 12 18 9 24 8c6 1 14 4 16 14v21" />
        <path d="M15 43V28c0-7 5-9 9-12 4 3 9 5 9 12v15" />
        <path d="M24 8V3M16 11l-2-4M32 11l2-4M10 17l-4-2M38 17l4-2" />
      </>
    )
  },
  Kochi: {
    name: "Chinese fishing nets",
    color: "#0f8f8f",
    art: (
      <>
        <path d="M12 38L30 8M30 8L16 24M30 8l12 16M30 8v16" />
        <path d="M16 24h26M16 24c3 14 23 14 26 0M22 25v7M30 24v10M37 25v6" />
        <path d="M6 38h12M4 43c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0 5-2 8 0" />
      </>
    )
  },
  Chandigarh: {
    name: "Open Hand",
    color: "#4a7c8c",
    art: (
      <>
        <path d="M24 44V32M16 44h16" />
        <path d="M14 22v-9a2.500 2.500 0 0 1 5 0v8-13a2.500 2.500 0 0 1 5 0v13-15a2.500 2.500 0 0 1 5 0v15-11a2.500 2.500 0 0 1 5 0v17c4-5 6-8 8-7s0 5-3 10-7 8-13 8c-7 0-12-5-12-16Z" />
      </>
    )
  }
};

export default function CityIcon({ city, size = 40, strokeWidth = 2 }) {
  const { art } = landmarks[city];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {art}
    </svg>
  );
}
