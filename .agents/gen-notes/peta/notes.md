# Peta exhibition assets

## Overlay geometry

All coordinates below use the full uncropped source image. The site supplies labels, observation markers, and rings as overlays.

| Asset | Centre | Orientation and scale |
| --- | --- | --- |
| `allsky-rk.webp` | Ranu Kumbolo sky zenith, `(700, 700)` | Equidistant all-sky view. Horizon radius 700 px. North up, east left, west right. Hot lobes at 0°, 270°, and 135°. |
| `allsky-ruteng.webp` | TWA Ruteng sky zenith, `(700, 700)` | Same scale and orientation. Single hot lobe at 200°, just to the right of the bottom. |
| `radar-bromo.webp` | Mount Bromo, 7.942° S, 112.953° E, `(800, 800)` | North up, east right. 110 × 110 km, 68.75 m/px. The 25 and 50 km rings have radii of 363.64 px and 727.27 px, or 45.45% and 90.91% of the half-width. |
| `radar-ruteng.webp` | Ruteng, 8.610° S, 120.460° E, `(800, 800)` | North up, east right. 400 × 400 km, 250 m/px. The 150 and 173 km rings have radii of 600 px and 692 px, or 75% and 86.5% of the half-width. |

The half-size exports halve all the pixel coordinates and radii and retain the same geographic extent. For a bearing `b` clockwise from north, an all-sky overlay uses `x = cx - r × sin(b)` and `y = cy - r × cos(b)`. The radar plates use `x = cx + r × sin(b)` and `y = cy - r × cos(b)`. Their WGS84 azimuthal equidistant projections preserve distance and bearing from the map centre.

The shared all-sky colour ramp depicts relative sky brightness for the exhibition. Its gradients were composited over ImageGen-derived texture to place the lobes accurately. The radar plates combine reprojected public-domain elevation and bathymetry with ImageGen-derived texture, custom hillshading, and synthetic amber settlements. Light intensity is illustrative. Sources for the terrain are in [credits.json](credits.json).

The map keeps city lights on their corresponding settlements. This places Lumajang about 37 km from Bromo, and Labuan Bajo, Bajawa, Ende, Magepanda, and Maumere about 63, 60, 134, 174, and 193 km from the map centre in Ruteng. The Magepanda light is near the 173 km ring at about 87.5° clockwise from north. The 173 km ring represents the exhibition's observation distance. [BMKG Flores locality coordinates](https://gerhana.bmkg.go.id/storage/379/kjOJV4vg3DOJzg8wrZjHR34cv7QT52f2p2hpv8PZ.pdf#page=28) · [PUPR Magepanda locality coordinate](https://sda.pu.go.id/assets/uploads/files/2018_Pola%20PSDA%20WS%20Flores.pdf#page=96)

## Built-in ImageGen prompts

### allsky-rk

> Create a square raster asset for an Indonesian astrotourism exhibition, premium scientific-editorial modelled sky-brightness plate. Single perfectly circular equidistant all-sky disc inscribed in the square, N up, E left, W right, horizon at rim and zenith precisely centered. Corners solid dark teal #0F242E. Sophisticated soft glossy atmospheric depth, extremely fine restrained texture, smooth false-colour scalar field from midnight indigo blue through cyan, teal, green, yellow, orange and red. No stars or objects, no black outlines, rings, grids, text, legends, labels, marks, or watermark. Ranu Kumbolo configuration. Continuous yellow-orange glow just inside the whole perimeter with yellow-green between three distinctly brighter smooth orange-red lobes centered at twelve o'clock (north), three o'clock (west), and seven-thirty (southeast, bottom-left at bearing 135°). Center stays deep blue.

### allsky-ruteng

> Create a square raster asset for an Indonesian astrotourism exhibition, premium scientific-editorial modelled sky-brightness plate. Single perfectly circular equidistant all-sky disc inscribed in the square, N up, E left, W right, horizon at rim and zenith precisely centered. Corners solid dark teal #0F242E. Sophisticated soft glossy atmospheric depth, extremely fine restrained texture, smooth false-colour scalar field from midnight indigo blue through cyan, teal, green, yellow, orange and red. No stars or objects, no black outlines, rings, grids, text, legends, labels, marks, or watermark. TWA Ruteng configuration. Green-teal rim against a deep blue center; exactly one local orange-red dome on the bottom rim slightly to the right, at five-twenty on a clock (bearing 200° in a mirrored sky). All other directions remain subdued green/teal.

### radar-bromo

> Create a square top-down night-satellite illustration for an Indonesian astrotourism exhibition. Premium refined Black Marble-style map of the specified region, drawn in true vertical plan in a north-up orientation. Deep near-black sea with faint bathymetric texture, night ink #0A1A22 #0F242E #163240 with quiet cool teal land and finely embossed topographic relief. Elegant subtle vignette, very dark, nuanced photographic terrain and minimal noise. Render only the terrain and water base in strictly cool monochrome muted teal, no city lighting at all because synthetic amber lights will be composited and georeferenced afterward. No stars, clouds, text, borders, labels, logos, graphics, points, rings or watermark. East Java around Mount Bromo, scale 110 km across, centered directly on the broad circular Tengger volcanic caldera and sand sea (7.942°S, 112.953°E). Semeru rises 15 km south-southwest of center. North shoreline edges the upper quarter of the picture with a visible dark Madura Strait, volcanic land covering nearly everything below. Dark ridges and precise radial drainage. No city lights.

### radar-ruteng

> Create a square top-down night-satellite illustration for an Indonesian astrotourism exhibition. Premium refined Black Marble-style map of the specified region, drawn in true vertical plan in a north-up orientation. Deep near-black sea with faint bathymetric texture, night ink #0A1A22 #0F242E #163240 with quiet cool teal land and finely embossed topographic relief. Elegant subtle vignette, very dark, nuanced photographic terrain and minimal noise. Render only the terrain and water base in strictly cool monochrome muted teal, no city lighting at all because synthetic amber lights will be composited and georeferenced afterward. No stars, clouds, text, borders, labels, logos, graphics, points, rings or watermark. Western Flores under a north-up orthographic view, a broad 400 km square centered on the mountain town of Ruteng (8.61°S, 120.46°E). Long rugged west-east Flores island across the middle of the frame, accompanied by offshore islands of Komodo and the eastern tip of Sumbawa along the left, north-eastern Sumba at lower left, Flores Sea to the north and Savu Sea to the south. Keep the dimensional height relief as subtle as on a night image. No city lights.

