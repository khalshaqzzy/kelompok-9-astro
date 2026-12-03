# Ranu Kumbolo projection keyframes

The “Satu dekade lagi” slider uses one fully generated night landscape. The 2012 master defines its framing, land and water geometry, and star positions. The later years use atmospheric color and reflection from three built-in ImageGen edits of that same master. The supplied SQM, R, and glow values guided the depicted progression.

| Year | SQM | R | Glow | Visual target |
| --- | ---: | ---: | ---: | --- |
| 2012 | 21.67 | 0.36 | 0 | Bortle 4, detailed Milky Way, trace of warmth at the saddle, faint cool reflection |
| 2023 | 21.48 | 0.62 | 21 | Narrow amber band, slight loss of detail at the bottom of the Milky Way, mostly cool water |
| 2034 | 21.26 | 0.97 | 48 | Amber dome extending about 15–20% of the open sky height, fewer low stars, a warm lake reflection |
| 2045 | 20.94 | 1.65 | 100 | Broad amber-grey dome extending about 35–40% of the open sky height, lifted teal-grey sky, faint upper Milky Way, orange water reflection |

## Registration and compositing

- The approved PNG is the 2012 refinement at 1585 × 992. All three future edits received that PNG as their edit input. Four high-frequency land patches were used for integer registration checks. The median offset rounded to zero for all three edits. Individual patches differed by up to one source pixel.
- A rough trace of the bare ridge limited the search area. Local blue-channel separation and connected dark pixels recovered the hillside and tree silhouettes. The saddle used its own threshold to avoid masking warm sky as land. The skyline transition was feathered by less than a source pixel. A second, much softer envelope confines changes to the central water, tapering toward both shores and the grasses.
- `_mask.png` is a 2400 × 1500 single-channel foreground holdout. White (255) identifies pixels locked to the master, black (0) identifies the fully editable interior, and grey values mark feathering. The editable weight is `1 - mask/255`. Resize the mask with the same crop and geometry if compositing at another resolution.
- The composite sampled a blurred color adjustment from each generated sky. A low-frequency atmosphere and Milky Way layer and a high-frequency stellar layer were both built from the 2012 master. Their contrast fades toward the horizon with increasing glow. In 2045, the luminance peaks of the brightest master stars retain a little more contrast. The per-year sky-grade blur radii were 22, 31, and 38 source pixels. This keeps all stellar features registered while the color and brightness follow the corresponding edits.
- The reflection uses the broad color difference from the edited water, blurred primarily across the lake. The original reflections and ripples supply its fine texture. The hills, shore, tents, and grass are copied from the master before encoding.
- The final RGB frames were resized with Lanczos to 2400 × 1500 and 1200 × 750 and then saved as WebP at quality 82. Independent lossy encodes can give neighboring pixels slightly different RGB values. The locked areas were identical in the source composites.

## Creating the in-between years

1. Use the adjacent years as visual endpoints for 2013–2022, 2024–2033, and 2035–2044. Compute the interpolation weight from the slider’s glow value within each pair, `t = (glow - lower_glow) / (upper_glow - lower_glow)`. Use the existing projection data for each year.
2. For smooth intermediate output, decode both adjacent frames to linear RGB, blend `lower * (1 - t) + upper * t`, then convert to sRGB. This keeps the fixed stars, saddle, and water texture aligned. Use the least-compressed endpoints available and encode each intermediate only once. With the delivered WebPs as sources, copy the 2012 pixels where the mask is fully white to avoid adding encoding variation to the locked foreground.
3. If using ImageGen for the intermediate light profiles, use the approved 2012 master as the edit target each time. Give the exact per-year SQM, R, and glow, and use the two adjacent years to judge the color and dome height. Transfer the smooth sky and water grade back onto the master, with the point-star contrast anchored to the master.
4. Keep one camera, one resize geometry, and center-cropped `object-fit: cover` for comparison. Use an alternating GIF at both endpoint pairs and spot-check a centered 9:16 crop. The saddle sits around x = 0.53, and the central reflection is directly below it.

## Exact ImageGen prompts

### 2012 initial generation

```text
Use case: photorealistic-natural.
Create a single exceptionally polished cinematic astrophotographic landscape for a full-screen Indonesian science exhibition. 16:10 horizontal wide frame. A plausible, fully generated view of Ranu Kumbolo, the still high-elevation crater lake at 2,461 m in Bromo Tengger Semeru National Park, East Java. Fixed 24 mm camera a little above the grassy shore, looking across the lake. Two low, asymmetrical rolling ridges of Indonesian montane savanna with sparse dark tree stands frame a clearly readable V-shaped dip at about 54% of the image width. Far shoreline around 70% down the frame, enough open, glassy water at the lower center to read a faint celestial reflection. A few tiny unlit low dome tents on a modest near-shore grassy shelf, peripheral and subdued. Geographically plausible slopes and vegetation, delicate land texture in shadow, no towering mountains, no dramatic rock formations. No people.
This is the 2012 exposure, SQM 21.67, Bortle 4. Truly nocturnal deep teal ink (#0A1A22 to #163240) with gently cool-white realistic stars and a rich, finely resolved Milky Way core over the gap, slightly right of center, rising diagonally toward the upper right. Subtle natural colour in the galactic dust lanes, no magenta saturation. Barely perceptible warm sodium-amber tint hugging the horizon behind the gap, distant unseen towns. Calm clean left upper third for a website headline, dark and with much quieter star texture. The bright galactic structure, V-shaped gap and primary reflection all sit within the central 45% of the image so a central phone crop keeps the story. Restrained premium editorial color grade, local photographic detail, no moon, clouds, fog, lens flare, visible towns, fires, electric lights, roads, text, logos, watermarks, borders, people or faces. Keep the image comfortably dark but with legible ridge and water forms. Realistic night exposure, no stylization or illustration.
```

### 2012 master refinement

```text
Use case: lighting-weather. Input 1 is the frame to edit. Refine this existing wide photograph into the 2012 baseline (SQM 21.67, Bortle 4). Same camera and proportions, ridge gap, tree silhouettes, shore, foreground grass, tents and position of every star. Keep the exceptionally detailed Milky Way on the same trajectory with natural cool star whites, but make the tiny horizon glow behind the ridge gap about 75% fainter and less orange, only a very faint and narrow warm tint just above the lowest saddle. Reduce the intensity of the Milky Way and glow reflection in the water by about 65%, leaving a faint cool silvery trace broken by the existing fine ripples. Keep the sky deep teal ink and the upper-left naturally quiet. Preserve a dark, still lake and slightly subdued tents, with photographic texture in the hills and no other changes. No text or added objects.
```

### 2023 edit

```text
Use case: lighting-weather. Input 1 is the single approved 2012 master to edit. This frame for the same camera and exact same exposure framing is a future light-pollution visualization. Edit only the atmospheric brightness, sodium-amber skyglow, star visibility, Milky Way contrast, and warm light reflected in the existing water. Preserve the exact 16:10 crop, saddle at 54% of the image width, tree silhouettes, savanna texture, shoreline, water ripples, tents and grass. Keep every visible star and the exact Milky Way dust band at its original coordinates. Only fade existing stars, never add or move stars. All light blooms from beyond the ridge at its lowest gap. No lights, structures or cities are visible. Keep the upper-left quiet for copy, keep the upper sky cooler than the horizon, no clouds, no mist banks, no sun, no fantasy, no text.
2023, SQM 21.48, artificial-to-natural ratio R 0.62, normalized glow 21. A slim and softly diffused warm sodium-amber band at the lowest saddle, a touch stronger than the master, hugging the horizon. The same Milky Way remains finely detailed and clearly visible, with its lowest part just a little washed. Very slight night sky lift. Almost imperceptible amber in the central lake reflections, keeping the water mostly cool and dark. This is a small early step from the reference.
```

### 2034 edit

```text
Use case: lighting-weather. Input 1 is the single approved 2012 master to edit. This frame for the same camera and exact same exposure framing is a future light-pollution visualization. Edit only the atmospheric brightness, sodium-amber skyglow, star visibility, Milky Way contrast, and warm light reflected in the existing water. Preserve the exact 16:10 crop, saddle at 54% of the image width, tree silhouettes, savanna texture, shoreline, water ripples, tents and grass. Keep every visible star and the exact Milky Way dust band at its original coordinates. Only fade existing stars, never add or move stars. All light blooms from beyond the ridge at its lowest gap. No lights, structures or cities are visible. Keep the upper-left quiet for copy, keep the upper sky cooler than the horizon, no clouds, no mist banks, no sun, no fantasy, no text.
2034, SQM 21.26, artificial-to-natural ratio R 0.97, normalized glow 48. A distinct soft amber dome behind the saddle, rising about 15 to 20 percent of the open sky height. Faint stars nearest the horizon disappear into the glow. The original Milky Way is still visibly present but softer and lower in contrast, particularly through its lower half. A restrained, visibly warm reflection in the central lake, leaving the shoreline and ripples in place. Photoreal and calm.
```

### 2045 edit

```text
Use case: lighting-weather. Input 1 is the single approved 2012 master to edit. This frame for the same camera and exact same exposure framing is a future light-pollution visualization. Edit only the atmospheric brightness, sodium-amber skyglow, star visibility, Milky Way contrast, and warm light reflected in the existing water. Preserve the exact 16:10 crop, saddle at 54% of the image width, tree silhouettes, savanna texture, shoreline, water ripples, tents and grass. Keep every visible star and the exact Milky Way dust band at its original coordinates. Only fade existing stars, never add or move stars. All light blooms from beyond the ridge at its lowest gap. No lights, structures or cities are visible. Keep the upper-left quiet for copy, keep the upper sky cooler than the horizon, no clouds, no mist banks, no sun, no fantasy, no text.
2045, SQM 20.94, artificial-to-natural ratio R 1.65, normalized glow 100. A broad, diffused sodium amber-grey glow beyond the saddle expands horizontally behind both ridges and vertically to about 35 to 40 percent of the open sky above the saddle. Amber near the bottom, a softly graduated desaturated grey-teal higher up, no saturated orange bands, no artificial hard edge. A gentle grey-teal lift affects the entire sky. Keep only the brightest stars clearly visible, with far fewer faint ones. The same Milky Way is only faintly visible near the top and dissipates into the glow below. The ridges read as silhouettes, and the central water has a distinctly warm amber-orange reflection. The scene remains firmly nocturnal.
```
