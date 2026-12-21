# Outbound — Interactive Space Exploration

Outbound is a responsive, immersive space-exploration website that combines scientific storytelling, interactive 3D graphics, real astronomical imagery, and educational mission experiences.

The project takes visitors from Earth through the International Space Station, the Moon, Mars, Jupiter, Voyager 1, and Proxima Centauri. It also presents spaceflight history, exploration targets, commercial and international programs, Hubble imagery, and cosmic-scale facts.

## Live features

### 360-degree Earth experience
- High-resolution enhanced Earth texture with improved contrast and sharpening
- 128 × 96 3D sphere detail
- Drag-to-rotate horizontal and vertical movement
- Automatic slow rotation
- Directional lighting and a subtle atmospheric glow
- Interactive hint and mission-status panel

### Interactive journey
- Scroll-driven mission presentation
- Distance and destination changes in the fixed status footer
- Background colors that transition for each section
- One-way light-time demonstrations
- Animated signal progress bars
- Speed-adjusted demonstrations for very short and very long journeys

### 3D solar system
- Three.js-rendered Sun, Moon, and eight planets
- Dynamic orbital paths and relative planet motion
- Enhanced Earth and Moon textures
- Saturn rings and a visible Earth-Moon relationship
- Camera adjustment for desktop and mobile layouts
- Drag controls for individual planet views

### Planet guide
- Selectable Mercury, Venus, Earth, Moon, Mars, Jupiter, Saturn, Uranus, and Neptune
- Diameter, day length, year length, and moon information
- Key landmark selection
- Landmark markers and latitude/longitude information
- Fully rotatable 3D planet model

### Educational content
- Timeline covering early telescopes through modern space stations
- History of Sputnik, Yuri Gagarin, lunar missions, Voyager, and the ISS
- Reasons humanity explores space
- Solar, planetary, asteroid, comet, and dwarf-planet mission targets
- Overview of rockets, satellites, probes, and space stations
- Artemis, lunar research station, reusable transport, and Voyager programs
- Astrobiology and observable-universe statistics

### Hubble image gallery
- Real Hubble images sourced from RocketSTEM's Hubble Top 100 archive
- Pillars of Creation
- Antennae Galaxies
- Hubble Ultra Deep Field
- NASA, ESA/Hubble, and Hubble Heritage Team credits
- Lazy-loaded images and hover effects

### Weight lab
- Enter a weight on Earth
- Calculate the equivalent weight on the Moon, Mars, Venus, Jupiter's cloud tops, or Pluto
- Instant calculations and large result display

### Visual and interaction design
- Dark cinematic space theme
- Animated starfield canvas
- Cursor-following ambient glow
- Fixed top navigation
- Scroll progress indicator
- Section reveal animations
- Hover effects and glass-style mission panels
- Sticky live location and distance footer
- Responsive layouts for desktop, tablet, and mobile
- Reduced-motion support
- Keyboard-visible focus states

## Technologies

- PHP 8 for page structure and server-side destination data
- HTML5
- CSS3
- Vanilla JavaScript
- Three.js r128
- Canvas starfield and planetary graphics
- Pillow-enhanced local JPG textures
- Google Fonts

## Project structure

```text
outbound-php/
├── index.php          # Main page structure and content sections
├── destinations.php   # Journey destination data
├── style.css          # Responsive layout, themes, and animations
├── script.js          # Scrolling, starfield, progress, and weight logic
├── planets.js         # 3D hero Earth and destination planets
├── solar.js           # Animated 3D solar system
├── guide.js           # Interactive planet facts and landmark guide
├── README.md          # Project documentation
└── images/
    ├── earth.jpg
    ├── earth-enhanced.jpg
    ├── moon.jpg
    ├── moon-enhanced.jpg
    ├── hubble-pillars.jpg
    ├── hubble-antennae.jpg
    └── hubble-deep-field.jpg
```

## Requirements

- PHP 8 or newer
- A modern browser with WebGL enabled
- An internet connection for the Google font and Three.js CDN

## Run locally

1. Open PowerShell.
2. Navigate to the project:

```powershell
cd "C:\Users\croma\OneDrive\Desktop\Space\outbound-php"
```

3. Start the PHP server:

```powershell
php -S localhost:8080
```

4. Open:

```text
http://localhost:8080
```

5. Stop the server with `Ctrl+C`.

## Navigation

- **Journey** — travel section and destination signal demonstrations
- **Archive** — major milestones in spaceflight history
- **Targets** — current and past Solar System targets
- **Future** — Artemis, lunar bases, reusable transport, and interstellar travel
- **Hubble** — real Hubble Space Telescope photographs
- **Weight lab** — interactive weight comparison calculator

## Controls

- Scroll to move through the mission.
- Drag a 3D planet to rotate it.
- Select a planet in the Planet Guide.
- Select a landmark to place its marker.
- Enter a weight and choose a destination in the Weight Lab.
- Press `Ctrl+C` to stop the local server.

## Accessibility and performance

- Semantic HTML structure
- Keyboard-visible focus styling
- Reduced-motion behavior through `prefers-reduced-motion`
- Responsive full-page layouts
- Lazy-loaded Hubble gallery images
- Pixel-ratio limits and asynchronous animation rendering
- Texture anisotropy where supported
- Lazy-loaded Hubble gallery images
- WebP image formats for faster downloads
- Off-screen 3D scenes pause rendering

## Credits

- Earth and Moon texture assets are used as local enhanced textures.
- Hubble images are presented with their original NASA/ESA/Hubble and Hubble Heritage Team credits.
- Hubble gallery source: [RocketSTEM — Hubble's Top 100 images](https://www.rocketstem.org/2015/04/23/the-top-100-images-of-the-universe-captured-by-the-hubble-space-telescope/)
- Planet and space exploration facts are presented for educational purposes.

## Cloudflare Pages deployment

The repository includes a pre-rendered static build in `dist/` for Cloudflare Pages. The PHP page is rendered to `index.html`, while the CSS, JavaScript, and image assets are copied unchanged.

Production URL:

```text
https://outbound-space-exploration.pages.dev/
```

Redeploy after changes:

```powershell
curl.exe -s http://localhost:8080/index.php -o index.html
npx wrangler pages deploy dist --project-name=outbound-space-exploration --branch=main
```
