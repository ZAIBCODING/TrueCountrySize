# True Country Size

True Country Size is an interactive geography website that allows users to explore and compare the relative sizes of countries, regions, and historical empires by moving their geographical boundaries across an interactive world map.

The platform also features geographical rankings, historical empire comparisons, and interactive geography quiz games designed to make learning about the world engaging and educational.

**Live Website:** [truecountrysize.ca](https://www.truecountrysize.ca/)

## Preview

<!-- Insert website screenshot here -->

![True Country Size Homepage](screenshots/homepage.png)

## Demo Video

https://github.com/user-attachments/assets/2f15f0c5-2155-47e4-97c6-bc2cf37970c7

## Features

### Interactive World Map

- Interactive world map with draggable country and region boundaries.
- Dynamic size adjustments based on geographical latitude to compensate for map projection distortion.
- Simultaneous comparison of multiple countries and regions.
- Customizable boundary colours.
- Country and region search with fuzzy matching.
- Dynamic loading of geographical boundary data.

### Historical Maps

- Interactive historical maps featuring past kingdoms, states, and empires.
- Geographical comparisons between historical and modern territories.
- Sortable rankings of the largest empires in history.

### Geographical Rankings

- Country rankings by total geographical area.
- Country rankings by coastline length.
- Country rankings by land borders.
- Sortable geographical datasets.

### Geography Games

Two interactive quiz games designed to test and improve geographical knowledge.

#### Which Country Is Bigger?

- Compare two randomly selected countries and identify which has the larger total area.
- Three difficulty levels based on relative differences in country size.
- Real country flag graphics.
- Actual geographical areas and size ratios revealed after each answer.
- Over 18,000 possible country comparisons.

#### Guess the Country

- Identify countries using their geographical silhouettes.
- 164 country silhouettes generated from geographical boundary data.
- Four randomized multiple-choice answers per question.
- Three difficulty levels based on country familiarity and geographical similarity between answer choices.

#### Shared Gameplay Features

- Easy, Medium, and Hard difficulty levels.
- Three-life gameplay system.
- Score, streak, and accuracy tracking.
- Persistent local high scores for each difficulty.
- Game-over screens with performance summaries.
- Randomized questions for replayability.
- Immersive, viewport-based gameplay interfaces.
- Responsive desktop and mobile layouts.
- Full English, French, and German language support.

### General Features

- Multilingual support for English, French, and German.
- Responsive user interface across desktop and mobile devices.
- Localized navigation and page metadata.
- Search engine optimization with multilingual sitemaps, canonical URLs, and hreflang annotations.

## Tech Stack

| Category               | Technologies                             |
| ---------------------- | ---------------------------------------- |
| Frontend               | Next.js, React, JavaScript, Tailwind CSS |
| Interactive Mapping    | MapLibre GL JS, OpenFreeMap              |
| Geospatial Processing  | Turf.js, GeoJSON                         |
| Search                 | Fuse.js                                  |
| Internationalization   | next-intl                                |
| Game Graphics          | SVG, FlagCDN                             |
| Client-Side Storage    | Web Storage API (localStorage)           |
| Analytics              | Google Analytics                         |
| Hosting and Deployment | Vercel                                   |
| Version Control        | Git, GitHub                              |

## Technical Implementation

### Geospatial Processing

- Latitude-based coordinate transformations to compensate for map projection distortion and approximate relative geographical sizes.
- GeoJSON processing for rendering, transforming, and manipulating geographical boundaries.
- Dynamic loading of regional boundary files to reduce initial data transfer.
- Fuzzy search algorithms for identifying countries and regions.
- Conversion of geographical boundary data into scalable SVG country silhouettes while preserving projected proportions.

### Game Development

- Client-side game engines implemented using JavaScript and React.
- Difficulty-based country selection algorithms using geographical area ratios and country familiarity.
- Randomized question generation with duplicate prevention.
- Game state management for scoring, lives, streaks, accuracy, and game-over conditions.
- Persistent high scores using browser localStorage.
- Responsive, viewport-aware gameplay layouts.
- Client-side gameplay without requiring a dedicated backend or database.

### Internationalization and SEO

- Internationalized routing and localized website content using next-intl.
- English, French, and German language support across informational pages and games.
- Dynamic metadata generation for localized pages.
- Canonical URLs and hreflang annotations for multilingual search engine indexing.
- Automated XML sitemap generation covering all supported languages.
- Static page generation and server-side rendering through the Next.js App Router.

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

### Production Build

To generate and run an optimized production build:

```bash
npm run build
npm run start
```

### Code Quality

Run ESLint to check the source code:

```bash
npm run lint
```

### Geographic Data

The application requires geographical and statistical datasets located in the following directory:

```text
frontend/public/data/
```

Ensure the required datasets are present before using the interactive maps and statistical features.

The geography games also include locally stored country area and silhouette datasets for client-side question generation.

## Website Pages

| Page                     | Route                         |
| ------------------------ | ----------------------------- |
| Interactive World Map    | `/`                           |
| Historical Maps          | `/historical`                 |
| Largest Empires          | `/historical/largest-empires` |
| Geography                | `/geography`                  |
| Country Area Rankings    | `/geography/area`             |
| Coastline Rankings       | `/geography/coastline`        |
| Land Border Rankings     | `/geography/borders`          |
| Geography Games          | `/games`                      |
| Which Country Is Bigger? | `/games/country-size`         |
| Guess the Country        | `/games/country-shape`        |
| About                    | `/about`                      |

All pages are available in English, French, and German. French and German pages use the `/fr` and `/de` URL prefixes respectively.

## Deployment

The application is deployed on Vercel using its Next.js hosting infrastructure.

**Production Website:** https://www.truecountrysize.ca/

**XML Sitemap:** https://www.truecountrysize.ca/sitemap.xml
