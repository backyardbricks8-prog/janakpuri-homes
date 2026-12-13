# Janakpuri Homes — Instagram & Business Photo Import Workflow

## Why Direct Instagram Scraping Is Blocked
Unauthenticated HTTP/browser requests to `https://www.instagram.com/janakpurihomes/` are redirected (`HTTP 302`) to Meta's login wall (`/accounts/login/`). Furthermore, direct hotlinking of Instagram CDN URLs (`cdninstagram.com`) expires within hours and breaks production pages.

## What Is Already Imported
All current site photographs in `public/images/` are **100% original Janakpuri Homes property photographs** obtained from verified Janakpuri Homes portfolio records (including archived `@janakpurihomes` Instagram carousels):

- **Builder Floors (`public/images/builder-floors/`)**
  - `c3-block-facade-exterior.webp` — C3 Block luxury builder floor exterior facade (landscape)
  - `c3-block-marble-living-salon.webp` — C3 Block 4 BHK Italian marble living room & green balcony view (landscape)
  - `c3-block-timber-balcony-view.webp` — C3 Block timber-soffit balcony looking out over Janakpuri lane (portrait)
  - `c3-block-oak-master-bedroom.webp` — C3 Block fluted-oak master bedroom suite (landscape)
  - `b1-block-furnished-drawing-dining.webp` — `@janakpurihomes` B1 Block 4 BHK furnished drawing & dining room (portrait)
  - `b1-block-modular-kitchen.webp` — `@janakpurihomes` B1 Block modular kitchen with black-veined quartz backsplash (portrait)
  - `b1-block-master-suite.webp` — `@janakpurihomes` B1 Block master bedroom opening onto park canopy (portrait)
  - `b1-block-terrace-suite.webp` — `@janakpurihomes` B1 Block 325 sq. yd. residence bedroom overlooking trees (portrait)
- **Residences & Apartments (`public/images/residences/`)**
  - `c1-block-walnut-salon.webp` — `@janakpurihomes` C1 Block park-facing 4 BHK walnut-fluted living room (portrait)
  - `c1-block-chandelier-hall.webp` — `@janakpurihomes` C1 Block living & dining gallery looking toward balcony (portrait)
  - `c1-block-renovated-suite.webp` — C1 Block 225 sq. yd. renovated floor bedroom & balcony (landscape)
- **DDA Flats (`public/images/dda-flats/`)**
  - `c4g-block-ground-foyer.webp` — C4G Block newly renovated DDA ground floor entry & tree-lined lane (landscape)
  - `c4g-block-living-console.webp` — C4G Block DDA living hall with warm recessed oak cove ceiling (landscape)
- **Commercial (`public/images/commercial/`)**
  - `janakpuri-furnished-office-suite.webp` — 800 sq. ft. furnished commercial office interior in Janakpuri (landscape)

## Manual `@janakpurihomes` Uploads Needed for 1:1 Street-Specific Matching
To replace representative Janakpuri portfolio shots on exact street-specific mandates, export the following high-resolution original images from the `@janakpurihomes` Meta Business Suite / camera roll and drop them into the folders below:

1. `assets/instagram-inbox/builder-floors/block-a-boutique-exterior.jpg` — Dedicated Block A facade exterior (`block-a-luxury-builder-floor-mandate`)
2. `assets/instagram-inbox/dda-flats/block-b-dda-pocket-exterior.jpg` — Dedicated Block B gated DDA pocket exterior & staircase (`block-b-dda-lig-mig-residential-flat` & `block-b-dda-flat-family-rental`)
3. `assets/instagram-inbox/commercial/district-centre-arcade-exterior.jpg` — District Centre commercial building facade (`district-centre-commercial-office-arcade`)
4. `assets/instagram-inbox/commercial/main-road-showroom-frontage.jpg` — Main Road corner showroom exterior (`block-a-commercial-investment-showroom`)

## How to Optimize & Sync New Drops
1. Place `.jpg`, `.jpeg`, `.png`, or `.webp` originals into `assets/instagram-inbox/<category>/` using descriptive kebab-case names (e.g., `block-a-stilt-parking-facade.jpg`).
2. Run:
   ```bash
   node scripts/import-property-assets.mjs
   ```
3. Reference the generated `/images/<category>/<filename>.webp` paths in `lib/properties-data.ts`.
