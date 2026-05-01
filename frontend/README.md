# Frontend Application

Smart Mining Sustainability Platform - React Frontend

## Overview

This is the frontend dashboard for the Smart Mining Platform, built with React, Tailwind CSS, and modern visualization libraries.

## Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Sensor data refreshes every 5 seconds
- **Interactive Charts**: Recharts for data visualization
- **Interactive Maps**: Leaflet.js for environmental mapping
- **Modern UI**: Tailwind CSS dark theme

## Tech Stack

- React 18.2
- React Router DOM 6.11
- Tailwind CSS 3.3
- Recharts 2.6
- Leaflet.js 1.9
- Axios for API calls
- Vite for build tooling

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Runs on `http://localhost:3000`

## Build

```bash
npm run build
```

Builds optimized production bundle to `dist/`

## Preview Production Build

```bash
npm run preview
```

## Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

## Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

## Component Structure

```
src/
├── components/
│   └── layout/
│       └── Layout.jsx       # Navigation & layout
├── pages/
│   ├── Home.jsx             # Landing page
│   ├── Safety.jsx           # Safety dashboard
│   ├── Environment.jsx      # Environmental monitoring
│   └── Energy.jsx           # Energy analytics
├── services/
│   └── api.js               # API client
└── App.jsx                  # Main app
```

## Styling

The app uses Tailwind CSS with a custom dark theme:

- Primary: Blue shades
- Background: Dark slate colors
- Status colors: Green (safe), Yellow (warning), Red (danger)

## API Integration

All API calls are made through `src/services/api.js`:

```javascript
import { getSensors, predictSafety } from "./services/api";

const data = await getSensors();
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
