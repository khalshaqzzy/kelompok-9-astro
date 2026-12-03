# Gambar langit Bortle 1–9

Seri sintetis untuk panel pameran “Seberapa gelap yang disebut gelap?” dengan sudut pandang fisheye 180° dari arah zenit. Siluet terinspirasi oleh lanskap pegunungan Taman Nasional Bromo Tengger Semeru. Kelas 4 menggambarkan kondisi Ranu Kumbolo yang dipakai dalam narasi pameran. Gambar merupakan ilustrasi visual, tanpa kalibrasi fotometrik atau pencocokan dengan katalog bintang.

Acuan visual untuk gradasi kelas, keterlihatan Bima Sakti, dan cahaya di cakrawala. [John E. Bortle, “Introducing the Bortle Dark-Sky Scale,” Sky & Telescope, Februari 2001](https://www.skyandtelescope.org/wp-content/uploads/BortleDarkSkyScale.pdf)

## Metode

1. Buat gambar induk kelas 1 dengan ImageGen. Bidang pandang berbentuk lingkaran dengan utara di atas, timur di kiri, dan barat di kanan.
2. Gunakan gambar induk sebagai masukan untuk delapan edit ImageGen yang terpisah. Setiap edit mengubah kecerahan langit, cahaya di cakrawala, bintang yang terlihat, dan kontras Bima Sakti.
3. Dalam Python, gunakan perubahan warna dan cahaya dari setiap edit untuk membentuk latar langit. Kompositkan tepi pepohonan dengan masker bertransisi lembut. Ambil detail Bima Sakti dan bintang dari gambar induk di koordinat yang sama. Kurangi kontras detail dan saring bintang berdasarkan kecerahannya sesuai kelas.
4. Ekspor WebP berukuran 1400 × 1400 dan 900 × 900 piksel. Detail gambar melalui kompresi kualitas 82. Padatkan hasil dengan mode near-lossless, pulihkan warna persis `#0F242E` di luar lingkaran, lalu simpan piksel hasil secara lossless. Periksa hasil dengan lembar kontak dan GIF peralihan di folder sementara.
5. Seluruh gambar dihasilkan dengan ImageGen dan diproses dari gambar tersebut. Tidak ada foto pihak ketiga.

## Prompt gambar induk

```text
Use case: photorealistic-natural. Create the master photograph for a nine-frame Bortle scale comparison, class 1, from a grassy clearing high in Bromo Tengger Semeru National Park, East Java. A genuine-looking 180-degree circular all-sky fisheye astrophotograph aimed vertically upward, zenith dead center. The circle is precisely inscribed in a square edge to edge on all four sides, with flat solid #0F242E corners outside the circle. The only ground is a narrow, contiguous rim of nearly black montane trees and rolling ridgelines, silhouettes tracing the entire circumference with varied low profiles, pointing inward, mostly occupying the outermost 4 percent of the circle. No strip of ground or lake across the sky. Frame orientation is north at top, east at left, west at right. A rich, structured, naturally irregular Milky Way spans from upper left through near zenith to lower right, with the textured galactic core and intricate dark dust lanes in the lower-right quadrant, well inside the sky. Pinpoint stars in varied sizes and subtle natural colours, with many fine faint stars and only a few bright ones. Use deep teal-ink night (#0A1A22, #0F242E, #163240), faint natural green airglow near the horizon, muted slightly warm starlight around the core, and zero artificial glow. Calm, editorial astrophotography, realistic and detailed with restrained contrast and saturation. Single square photograph. No lettering, compass marks, outlines, people, logos or watermarks.
```

## Prompt dasar untuk delapan edit

```text
Use case: lighting-weather. Edit the supplied photograph for an all-sky Bortle scale comparison. Treat the input as a locked exposure: same exact circular fisheye projection, circle edge, thin treeline and ridgeline silhouette, celestial orientation, star positions, and Milky Way geometry. Only adjust sky brightness, light-pollution glow, visibility of existing stars, and contrast of the existing Milky Way. Keep warm light pollution muted amber (#F0A456 influence into muddy orange-grey) and use deep teal-ink (#0A1A22, #0F242E, #163240) wherever the dark sky is visible. Keep the exact black silhouette and solid #0F242E corners. Fixed square crop. Surviving stars must be the exact same stars in the exact same coordinates. No new objects, added stars, lettering, compass marks, graphic overlays, logos or watermarks.
```

Tambahkan instruksi kelas berikut ke prompt dasar sesuai gambar yang diedit.

### Kelas 2

```text
Class 2 natural dark sky. Slightly reduce the faintest stars, subtly soften the dust-lane contrast of the Milky Way while preserving its marbled structure and gently reduce the green airglow. The sky is deep teal and there is no visible artificial horizon glow.
```

### Kelas 3

```text
Class 3 rural sky. Slightly reduce the faintest stars. The Milky Way remains complex across the sky. Add very subtle low and broad warm amber domes from distant settlements near the right (west) and upper left (northeast) rim, centred at 3 o’clock and 10 o’clock, each rapidly fading into deep teal overhead. No continuous amber ring.
```

### Kelas 4

```text
Class 4 rural-to-suburban transition. The Milky Way remains clearly visible near the zenith, losing visibility toward the horizon, especially toward the right. Add modest overlapping broad amber light pollution domes just inside the rim centred at 3 o’clock, 10 o’clock and faintly 6:30. Leave much of the sky deep teal. There should be fewer faint stars than the input and little warmth overhead.
```

### Kelas 5

```text
Class 5 suburban sky. The Milky Way is weak and washed out, a low contrast trace near the centre, and the sky contains substantially fewer stars than the input. The horizon glow is clearly visible around much of the ring, with strongest soft amber domes at 3 o’clock, 10 o’clock and 6:30. Grade from a grey-teal zenith to diffuse muddy amber-grey close to the horizon, with mild natural variation.
```

### Kelas 6

```text
Class 6 bright suburban sky. Make the sky pale smoky grey-teal from the horizon to roughly 35 degrees altitude, with diffuse muted amber glow strongest at 3 o’clock, 10 o’clock and 6:30. Only a faint trace of the Milky Way may remain very near the zenith. Leave essentially a moderate scattering of the original medium-bright to bright pinpoint stars.
```

### Kelas 7

```text
Class 7 suburban-to-urban transition. The Milky Way is entirely obscured. The entire disk of sky is fairly light, muted grey-orange low down with smoky warm grey overhead. Leave only moderately bright and brighter original stars. Produce believable diffuse light pollution with weak broad variation, stronger near 3 o’clock, 10 o’clock and 6:30, and a quieter zenith. No change to the ground.
```

### Kelas 8

```text
Class 8 city sky. The entire sky is distinctly illuminated with orange-grey haze, smoothly brighter toward the horizon, with gentle extra glow at 3 o’clock, 10 o’clock and 6:30. The zenith is a muted warm grey. Only a few dozen of the brightest original stars and visible constellation outlines remain. No visible Milky Way.
```

### Kelas 9

```text
Class 9 inner-city sky. Render a bright, low saturation muddy orange sky across the entire circle with smooth natural variation, slightly brighter and warmer near the rim with broad dimly visible domes at 3 o’clock, 10 o’clock and 6:30. Only a tiny handful of the brightest original stars should remain, and the Milky Way is entirely invisible. It is a realistically light-polluted night, with no clouds, blue twilight or distinct light sources.
```

