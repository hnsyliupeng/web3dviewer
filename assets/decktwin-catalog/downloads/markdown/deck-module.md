# Offshore deck module

Offshore topsides deck section with primary girders, secondary beams, a plate or grating floor, guard rails and braced legs. Primary girders (HEB or welded plate girders) sit on the leg lines with fin-plate connections and web stiffeners, and IPE secondaries span between them. The floor is 12 mm deck plate with grated drain gutters and 3" drain outlets through liquid-seal pots (ports drain-1…n, flange faces pointing down), or bar grating. It has a coaming, an ISO 14122 guard rail with self-closing gated openings and escape-route markings. CHS legs with node cans and chevron bracing run below, and stub columns rise to a stacked module. The walking surface is the top of the floor at y = 0, so equipment placed at y = 0 sits on it. Girders and legs go below the floor, with the leg foot at y = -`legHeight` to sit on a jacket at y = 0. To stack another module, place it at y = `upperDeckAt` with `legHeight: 0`, as otherwise its legs run down through this floor.

- **Standards:** ISO 19902, ISO 14122-3, EN 10365, NORSOK N-004, NORSOK C-001
- **Model size:** 24.00 × 16.00 × 7.12 m (length × width × height) at the starting settings
- **Connections:** 8 ports, NPS 3, Class 150
- **Page:** https://decktwin.com/components/deck-module

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "deck-module",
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
| `length` | `number (m)` | `24` | 6 to 80 |
| `width` | `number (m)` | `16` | 4 to 60 |
| `floor` | `"plate" \| "grating"` | `"plate"` |  |
| `primary` | `"HEB 500" \| "HEB 600" \| "HEB 800" \| "HEB 1000" \| "W36x300" \| "PG 1200" \| "PG 1600" \| "PG 2000"` | `"HEB 600"` |  |
| `secondary` | `"IPE 200" \| "IPE 240" \| "IPE 300" \| "IPE 360" \| "IPE 400" \| "HEA 300"` | `"IPE 300"` |  |
| `secondarySpacing` | `number (m)` | `1.5` | 0.6 to 3 |
| `legs` | `4 \| 6 \| 8` | `4` |  |
| `legSpanX` | `number (m)` | `16` | 4 to 70 |
| `legSpanZ` | `number (m)` | `12` | 3 to 50 |
| `legHeight` | `number (m)` | `6` | 0 to 20 |
| `legDiameter` | `number (m)` | `1.5` | 0.6 to 2.5 |
| `upperDeckAt` | `number (m)` | `0` | 0 to 15 |
| `column` | `"HEB 300" \| "HEB 400" \| "HEB 500" \| "HEB 600"` | `"HEB 400"` |  |
| `handrails` | `boolean` | `true` |  |
| `railMinX` | `boolean` | `true` |  |
| `railMaxX` | `boolean` | `true` |  |
| `railMinZ` | `boolean` | `true` |  |
| `railMaxZ` | `boolean` | `true` |  |
| `drains` | `boolean` | `true` |  |
| `markings` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `drain-1` | Deck drain 1 | -9.925, -0.912, -7.540 | 0, -1, 0 | 3" | 150 |
| `drain-2` | Deck drain 2 | -9.925, -0.912, 7.540 | 0, -1, 0 | 3" | 150 |
| `drain-3` | Deck drain 3 | -4.000, -0.912, -7.540 | 0, -1, 0 | 3" | 150 |
| `drain-4` | Deck drain 4 | -4.000, -0.912, 7.540 | 0, -1, 0 | 3" | 150 |
| `drain-5` | Deck drain 5 | 4.000, -0.912, -7.540 | 0, -1, 0 | 3" | 150 |
| `drain-6` | Deck drain 6 | 4.000, -0.912, 7.540 | 0, -1, 0 | 3" | 150 |
| `drain-7` | Deck drain 7 | 9.925, -0.912, -7.540 | 0, -1, 0 | 3" | 150 |
| `drain-8` | Deck drain 8 | 9.925, -0.912, 7.540 | 0, -1, 0 | 3" | 150 |

## P&ID

Plan view: the deck outline with dash-dot structural grid lines (rows and columns, e.g. A–D and 1–6) and circles at the jacket leg positions; deck elevations (EL +28.000 TOS) written in the corners.

Layout plan convention (structural / plot plan drawings); ISO 19902

Not on P&IDs. Equipment layouts use this outline as the background; the grid labels locate equipment. A smaller framed rectangle with bracing is a module-frame.

Structural design basis / deck framing drawing (ISO 19902, NORSOK N-004) fields and the props they set:

| Field | Prop |
| --- | --- |
| Deck length | `length` |
| Deck width | `width` |
| Floor type | `floor` |
| Primary girder | `primary` |
| Secondary beam | `secondary` |
| Secondary spacing | `secondarySpacing` |
| Number of legs | `legs` |
| Leg spacing X | `legSpanX` |
| Leg spacing Z | `legSpanZ` |
| Leg diameter | `legDiameter` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
