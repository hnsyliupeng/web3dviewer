# Ocean

Animated open sea for offshore scenes, with six Gerstner swell components scaled by the significant wave height. Wind chop and whitecaps are carried in the per-pixel normals, and a physical water material (IOR 1.333) provides Fresnel, sun glints and environment reflections. Foam rings form around legs, risers and piles (`foam`: [x, z, radius]). The surface is slightly transparent looking down, so an underwater jacket remains visible. The origin is at mean sea level (y = 0), and the polar LOD grid follows the camera and respects scene fog.

- **Standards:** Gerstner (trochoidal) waves
- **Page:** https://decktwin.com/components/ocean

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "ocean",
  "position": [
    0,
    0,
    0
  ]
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `waveHeight` | `number (m)` | `1.5` | 0 to 6 |
| `wind` | `number (m/s)` | `7` | 0 to 30 |
| `opacity` | `number` | `0.8` | 0.4 to 1 |
| `speed` | `number` | `1` | 0 to 3 |
| `color` | `string` | `"#0c4a62"` |  |
| `night` | `boolean` | `false` |  |
| `radius` | `number (m)` | `4000` | 200 to 8000 |
| `follow` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: the mean sea level (MSL) or LAT line marked with an inverted triangle and its elevation (EL +0.000), with wave lines below it; jacket and riser drawings dimension the air gap and water depth from it.

Layout plan convention (structural elevations, plot plans); metocean design basis

Not on P&IDs. Metocean data (significant wave height, wind speed) comes from the project design basis.

Metocean design basis fields and the props they set:

| Field | Prop |
| --- | --- |
| Significant wave height (Hs) | `waveHeight` |
| Wind speed (10 m) | `wind` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
