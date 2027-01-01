# Bar grating panel

Welded or pressure-locked steel bar grating panel modelled bar by bar. Bearing bars run along X at the set pitch (30 × 3 mm at 30 mm by default), with cross bars at 100 mm and edge banding. Optional 100 mm kick plates sit on the long edges, with saddle clips at the corners. The bottom is on y = 0, the walking surface is at y = `depth`, and the panel is centred on the origin with the bearing bars spanning along X.

- **Standards:** EN ISO 14122-2, BS 4592-1, ANSI/NAAMM MBG 531
- **Model size:** 1.00 × 1.00 × 0.04 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/grating-panel

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "grating-panel",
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
| `length` | `number (m)` | `1` | 0.2 to 3 |
| `width` | `number (m)` | `1` | 0.1 to 1.5 |
| `depth` | `0.025 \| 0.03 \| 0.04 \| 0.05` | `0.03` |  |
| `pitch` | `0.02 \| 0.03 \| 0.034` | `0.03` |  |
| `kickPlates` | `boolean` | `false` |  |
| `clips` | `boolean` | `true` |  |
| `finish` | `"galvanised" \| "painted"` | `"galvanised"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: an area filled with close parallel lines (the bearing bar direction), sometimes a cross-hatch, with the panel outline; solid plate is drawn plain or with a checker-plate hatch.

Layout plan convention (structural / plot plan drawings) (floor plan hatch)

Only on structural and layout drawings. The hatch direction shows the span direction of the bearing bars.

Grating schedule (EN ISO 14122-2 / ANSI/NAAMM MBG 531) fields and the props they set:

| Field | Prop |
| --- | --- |
| Panel length | `length` |
| Panel width | `width` |
| Bearing bar depth | `depth` |
| Bearing bar pitch | `pitch` |
| Kick plates | `kickPlates` |
| Finish | `finish` |

## Typical suppliers

Lionweld Kennedy. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
