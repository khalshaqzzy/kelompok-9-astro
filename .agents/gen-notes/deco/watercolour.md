# Night watercolor decorations

The built-in ImageGen tool generated six independent watercolor paintings using the existing artwork in `public/images/art/` as style references. Each request specified native transparency and a source canvas larger than its destination. Source and final dimensions are recorded below.

## Alpha and export

ImageGen supplied RGBA for all six sources. The exports retain the generated alpha as the basis for the watercolor edges. The wash grades gently reduce opacity using multipliers of 0.66 for the band and 0.60 for the warm bloom. The radar wash uses a broad elliptical opacity adjustment ranging from 0.23 in the center to 0.66 near the edges. A slight teal tint deepens the band and a muted ochre tint warms the horizon wash.

A smooth falloff along the outer 2.5% of the source canvas fades any traces of pigment at its boundary. Alpha values below 2 were cleared after resampling. The flower source was larger than the requested full canvas and was reduced with Lanczos. The other full canvases use native source pixels with transparent padding. Half-size versions were reduced from the full canvases with Lanczos. The warm wash is anchored to the bottom and the ferns are anchored to their corresponding bottom corners.

The files use WebP quality 82 and alpha quality 100. Every decoded file was checked for exact dimensions, RGBA mode and a fully transparent perimeter. The full-size exports were inspected in unscaled detail crops and at 390 px wide on `#0a1a22` and `#e8ece3`. The screen blend was also inspected on `#0a1a22` at 390 px. The night contact sheet uses normal blending and is at `/tmp/deco-watercolour-contact.png`.

## ImageGen prompts

### `wash-night-band.webp`

Style references were `wash-teal.png`. The source was 2172 × 724 px and the full export is 2400 × 800 px.

```text
Create one isolated, hand-painted watercolor asset for an Indonesian astro-tourism exhibition website. The attached art is a style reference only: study the soft uneven edges, real pigment pooling, subtle backruns, granulation and paper tooth. Translate that treatment to midnight pigments on a #0a1a22 website. Output true transparent RGBA; the open canvas must be entirely transparent and pigment must fade into transparency, with no painted backing, rectangle, border, matte, halo, text, signature, or watermark. Keep any paper tooth within painted pigment. Use the highest resolution available and preserve the requested aspect ratio. Wide landscape 3:1, ideally 3600×1200. A single continuous, long, quiet, horizontal wet-in-wet watercolor band for a seam between two sections. Deep indigo #163240 and deep teal #164f6f are dominant, with infrequent diluted sky-blue #7cc3dd blooms and tiny pigment grains. Detail forms along the horizontal axis with an irregular, very soft wash boundary. Keep luminosity restrained, as if the paper was viewed at night. The top and bottom edges dissolve fully with generous transparent breathing room; taper to full transparency at left and right as well. One coherent band across most of the canvas, with soft organic pools, delicate branching tide marks, and quiet intervals. Avoid fog effects, neon, bright white, ink splatter, landscape elements, obvious gradients or hard contours.
```

### `wash-night-warm.webp`

Style references were `wash-teal.png`, `flower-ochre.png`. The source was 1681 × 936 px and the full export is 1800 × 1000 px.

```text
Create one isolated, hand-painted watercolor asset for an Indonesian astro-tourism exhibition website. The attached art is a style reference only: study the soft uneven edges, real pigment pooling, subtle backruns, granulation and paper tooth. Translate that treatment to midnight pigments on a #0a1a22 website. Output true transparent RGBA; the open canvas must be entirely transparent and pigment must fade into transparency, with no painted backing, rectangle, border, matte, halo, text, signature, or watermark. Keep any paper tooth within painted pigment. Use the highest resolution available and preserve the requested aspect ratio. Wide landscape 9:5, ideally 2880×1600. A single low, asymmetric horizon-like wet watercolor bloom to sit behind a light-pollution diagram. Pooled warmth just above the bottom center, a little stronger to the right, spreads shallowly in soft unequal lobes. Muted lamp orange #f0a456 at the strongest points washes into thin ochre and completely clear transparency. Keep the upper third clear and taper the bottom too. Real pigment settling into rough paper tooth, soft backruns and light mottling, with a few subtler overlapping washes for depth. An abstract mark only, with no horizon line, sunset, scenery, brush outline, smoke or digital glow.
```

### `fern-night-left.webp`

Style references were `fern-left.png`, `bouquet-wide.png`. The source was 1086 × 1448 px and the full export is 1200 × 1600 px.

```text
Create one isolated, hand-painted watercolor asset for an Indonesian astro-tourism exhibition website. The attached art is a style reference only: study the soft uneven edges, real pigment pooling, subtle backruns, granulation and paper tooth. Translate that treatment to midnight pigments on a #0a1a22 website. Output true transparent RGBA; the open canvas must be entirely transparent and pigment must fade into transparency, with no painted backing, rectangle, border, matte, halo, text, signature, or watermark. Keep any paper tooth within painted pigment. Use the highest resolution available and preserve the requested aspect ratio. Portrait 3:4, ideally 1536×2048. Independent, sparse corner botanical. Two elegant fern fronds plus two or three fine grass blades are rooted just inside the lower LEFT corner, leaning gently upward with one frond arcing right into the picture and the second shorter frond pointing up. Concentrate the fronds in the left two thirds and lower part of the canvas, leave the right mostly clear. Echo the reference's individually formed irregular leaflets, subtle veins, airy spaces, and painted shape. Color in deep teal #164f6f and desaturated moss #a9cc6c, with occasional restrained sky-blue #7cc3dd strokes catching one edge of selected leaflets in moonlight. Stems taper or fade to transparency before the edges. No outlines, ground patch, backdrop, or dense foliage.
```

### `fern-night-right.webp`

Style references were `fern-left.png`, `fern-right.png`, `bouquet-wide.png`. The source was 1086 × 1448 px and the full export is 1200 × 1600 px.

```text
Create one isolated, hand-painted watercolor asset for an Indonesian astro-tourism exhibition website. The attached art is a style reference only: study the soft uneven edges, real pigment pooling, subtle backruns, granulation and paper tooth. Translate that treatment to midnight pigments on a #0a1a22 website. Output true transparent RGBA; the open canvas must be entirely transparent and pigment must fade into transparency, with no painted backing, rectangle, border, matte, halo, text, signature, or watermark. Keep any paper tooth within painted pigment. Use the highest resolution available and preserve the requested aspect ratio. Portrait 3:4, ideally 1536×2048. Paint an independently composed counterpart to the left-corner fern. Set the root of two elegant, narrow fern fronds and two or three fine grass blades just inside the lower RIGHT corner. The tall frond sweeps up and left in a long gentle arc and its shorter companion curves almost upright. Concentrate stems and fronds in the right two thirds and lower part of the canvas, leave the left mostly clear. Echo the irregular individual leaflets, subtle veins, airy spaces, and painted shape of the references. Deep teal #164f6f and desaturated moss #a9cc6c with a few narrow sky-blue #7cc3dd watercolor highlights along selected leaflet edges. Stems taper or fade to transparency before canvas edges. No outlines, ground patch, backdrop, or dense foliage.
```

### `flower-night.webp`

Style references were `flower-coral.png`, `flower-ochre.png`, `bouquet-wide.png`. The source was 1254 × 1254 px and the full export is 1000 × 1000 px.

```text
Create one isolated, hand-painted watercolor asset for an Indonesian astro-tourism exhibition website. The attached art is a style reference only: study the soft uneven edges, real pigment pooling, subtle backruns, granulation and paper tooth. Translate that treatment to midnight pigments on a #0a1a22 website. Output true transparent RGBA; the open canvas must be entirely transparent and pigment must fade into transparency, with no painted backing, rectangle, border, matte, halo, text, signature, or watermark. Keep any paper tooth within painted pigment. Use the highest resolution available and preserve the requested aspect ratio. Square canvas, ideally 1536×1536 or larger. A small botanical vignette near a heading: two airy, broad-petaled field flowers in the reference style, one muted coral #e68c74 and one weathered ochre, plus one delicate deep-teal fern sprig. Arrange them loose and asymmetric on fine short stems, with generous transparent padding. Preserve the organic overlapping translucent watercolor petals, dark fine-drawn stamens, subtle pooling, and irregular edges of the reference. Cool slate-teal shadows and faint pearl #e7f0ec highlights on just a few ridges suggest moonlight. Keep both flowers muted and luminous where the paper would show through. No additional foliage, vase, stem bundle, painted backdrop or glow effect.
```

### `wash-night-blot.webp`

Style references were `wash-teal.png`. The source was 1254 × 1254 px and the full export is 1400 × 1400 px.

```text
Create one isolated, hand-painted watercolor asset for an Indonesian astro-tourism exhibition website. The attached art is a style reference only: study the soft uneven edges, real pigment pooling, subtle backruns, granulation and paper tooth. Translate that treatment to midnight pigments on a #0a1a22 website. Output true transparent RGBA; the open canvas must be entirely transparent and pigment must fade into transparency, with no painted backing, rectangle, border, matte, halo, text, signature, or watermark. Keep any paper tooth within painted pigment. Use the highest resolution available and preserve the requested aspect ratio. Square canvas, ideally 2048×2048. A roughly circular, organic wet-in-wet watercolor bloom behind a radar chart. Keep the central half very calm with a thin veil of diluted blue-teal or open transparency. Build layers of fine granulation, subtle backruns and thin pooling toward the perimeter. The painterly perimeter is broken and asymmetric, like a single spreading wash on rough paper, with only a few small irregular dry-brush sky-blue flecks near the outer edges. Deep teal #164f6f and gentle sky blue #7cc3dd, muted for a midnight ground. Fade fully to transparent before any canvas edge. No perfect ring, graphic symbols, space scene, faux glow, bright center, or digital gradient.
```
