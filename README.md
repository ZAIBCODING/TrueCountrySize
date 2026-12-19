# True Country Size

True Country Size is an interactive geography website that allows users to compare the relative sizes of countries, regions, and historical empires by moving their geographical boundaries across an interactive world map.

**Live Website:** [truecountrysize.ca](https://www.truecountrysize.ca/)

## Preview

<!-- Insert website screenshot here -->

![True Country Size Homepage](screenshots/homepage.png)

## Demo Video

https://github.com/user-attachments/assets/2f15f0c5-2155-47e4-97c6-bc2cf37970c7

## Features

- Interactive world map with draggable country and region boundaries.
- Dynamic size adjustments based on geographical latitude.
- Simultaneous comparison of multiple countries and regions.
- Customizable boundary colours.
- Historical maps featuring past kingdoms, states, and empires.
- Search functionality with fuzzy matching.
- Country profiles and sortable geographical, economic, and demographic rankings.
- Multilingual support for English, French, and German.
- Responsive user interface.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Frontend | Next.js, React, JavaScript, Tailwind CSS |
| Interactive Mapping | MapLibre GL JS, OpenFreeMap |
| Geospatial Processing | Turf.js, GeoJSON |
| Search | Fuse.js |
| Internationalization | next-intl |

## Technical Implementation

- Latitude-based coordinate transformations to compensate for map projection distortion and approximate relative geographical sizes.
- GeoJSON processing for rendering and manipulating geographical boundaries.
- Dynamic loading of regional boundary files to reduce initial data transfer.
- Fuzzy search algorithms for identifying countries and regions.
- Dynamic routing for individual country information pages.
- Internationalized routing and localized website content.
- Dynamic metadata and sitemap generation for search engine optimization.

## Running Locally

### Prerequisites

- Node.js 20.9+
- npm

### Installation

From the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

### Geographic Data

The application requires geographical and statistical datasets
located in the following directory:

```text
frontend/public/data/
```

Ensure the required datasets are present before using the interactive maps and statistical features.
