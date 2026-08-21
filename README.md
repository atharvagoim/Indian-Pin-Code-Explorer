# Bangalore Pincode Explorer

A clean, mobile-first React + Vite app for exploring Bangalore/Bengaluru PIN codes.

## Features
- Search any 6-digit PIN
- Shows matching postal office/area names
- District, division, region and delivery status
- Popular Bangalore PIN directory
- Quick lookup buttons
- Copy area name
- Responsive mobile/desktop UI
- Live data from the Postal PIN Code API

## Run
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Data source
The app uses:
`https://api.postalpincode.in/pincode/{PINCODE}`

The API documentation says it provides post-office details by PIN and that the data is collected from India Post. Always verify important postal addresses with India Post.
