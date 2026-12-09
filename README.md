# India Pincode Explorer

![App preview](preview.png)

A small, mobile-first React + Vite app for exploring PIN codes in major Indian cities.

## Features
- Search any 6-digit Indian PIN
- Pick a city (Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, Kolkata, Pune, Ahmedabad, Jaipur, Lucknow, Kochi, Chandigarh) to browse its areas and PIN codes, with a filter box
- After a search, choose a service: post offices (with district, division, region and delivery status), hospitals, clinics, pharmacies, police, fire stations, banks, ATMs, schools, fuel pumps, metro/rail and bus stations
- Emergency numbers
- Works from 320 px phones to wide desktops

## Run
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Project layout
| Path | What it does |
|---|---|
| `src/main.jsx` | The page: banner, search, city buttons, results |
| `src/cities.js` | The list of cities |
| `src/pins/<City>.json` | Each city's PIN codes, loaded only when that city is opened |
| `src/CityAreas.jsx` | Area list and filter for the chosen city |
| `src/NearbyServices.jsx` | Service buttons and nearby places |
| `src/PostOffices.jsx` | Post office cards |
| `src/CityIcon.jsx` | The landmark icons |
| `src/assets/banner.svg` | The banner art |

To add a city, add it to `src/cities.js` and `src/CityIcon.jsx`, and create its `src/pins/<City>.json`.

## Data sources
- **PIN lookups:** `https://api.postalpincode.in/pincode/{PINCODE}`. Its documentation says the data is collected from India Post. Always verify important postal addresses with India Post.
- **City PIN lists:** built by checking codes 001-199 of each city's PIN series against that API. They are a snapshot, so new PIN codes won't appear automatically.
- **Nearby services:** OpenStreetMap, through its public Nominatim search, which is meant for light use (see its usage policy). Use a paid or self-hosted map service if the app gets real traffic.
