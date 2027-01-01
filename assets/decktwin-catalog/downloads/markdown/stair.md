# Stair (ISO 14122-3)

Straight steel stair following ISO 14122-3, with UPN channel stringers, bar-grating treads and handrails. The stringers have level-cut feet on anchored cleats, and the treads have yellow chequer nosings and bolted end plates. Risers are even, and the riser and going keep g + 2h between 600 and 660 mm, so the real pitch can differ by a few degrees from the one asked for. An intermediate landing on posts is added for every 3 m of rise, and handrails with knee rails run along both sides. The foot (first riser) is at the origin on y = 0 and the stair climbs along +X. The upper floor edge is at x = run = (steps − 1) × going per flight, as given by `stairFlight`, plus `landingLength` per intermediate landing. A free-standing top landing is optional.

- **Standards:** ISO 14122-3, EN ISO 14122-1, NORSOK C-001, OSHA 1910.25
- **Model size:** 8.30 × 1.27 × 5.64 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/stair

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "stair",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "rise": 4.5,
    "topLanding": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `rise` | `number (m)` | `3` | 0.6 to 12 |
| `width` | `number (m)` | `1` | 0.6 to 1.6 |
| `angle` | `number (°)` | `35` | 30 to 45 |
| `stringer` | `"UPN 160" \| "UPN 180" \| "UPN 200" \| "UPN 240"` | `"UPN 200"` |  |
| `landingLength` | `number (m)` | `1` | 0.8 to 2 |
| `topLanding` | `boolean` | `false` |  |
| `finish` | `"galvanised" \| "painted"` | `"galvanised"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a rectangle filled with parallel tread lines and an arrow along it labelled UP (or DN), often with a break line halfway.

Layout plan convention (structural / plot plan drawings); ISO 14122-3

Rungs at close spacing with a circle around them is a caged ladder seen in plan. Not on P&IDs.

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
