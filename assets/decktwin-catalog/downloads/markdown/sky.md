# Sky and lights

Drop-in sky and lighting rig with day and night modes. Day mode has a physical (Preetham) sky, a warm sun with soft shadows, a hemisphere fill, an offline environment map baked from the sky and Lightformers (no network), exponential haze and a horizon band that hides the sea and sky seam. Night mode has a star dome with a moon in the sun direction, cool moonlight, a warm fill standing in for deck floodlights (`deckLights`) and a dark environment map. Set `lights: false` to keep your own lights; `preview` adds a reference pile with chrome and matte spheres standing in the sea.

- **Standards:** Preetham sky model (three.js Sky)
- **Page:** https://decktwin.com/components/sky

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "sky",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "preview": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `mode` | `"day" \| "night"` | `"day"` |  |
| `elevation` | `number (°)` | `33` | 2 to 85 |
| `azimuth` | `number (°)` | `112` | 0 to 360 |
| `haze` | `number` | `1` | 0 to 4 |
| `deckLights` | `number` | `1` | 0 to 2 |
| `stars` | `boolean` | `true` |  |
| `lights` | `boolean` | `true` |  |
| `preview` | `boolean` | `false` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Not drawn on P&IDs or layouts. Plot plans only carry a north arrow; sun path or lighting studies are separate reports.

Not drawn

Scene lighting for the 3D model, not plant equipment.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
