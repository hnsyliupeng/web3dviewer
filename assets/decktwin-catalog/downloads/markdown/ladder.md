# Caged ladder (ISO 14122-4)

Fixed steel ladder modelled after ISO 14122-4, with flat-bar stiles, rungs, a safety cage and stand-off brackets. The stiles are 65 × 12 flat bar at 450 mm and extend 1.1 m above the top landing, and the rungs are 30 × 25 flat-top bars at no more than 300 mm. The safety cage, drawn from 1.8 m of climb, has hoops from 2.3 m and six vertical bars. A single flight is used up to 10 m of climb. Above that, the climb is split into staggered flights of at most 6 m with bracketed rest platforms, where the two cages are joined for 2.2 m above the platform. An optional top landing on posts has handrails and a self-closing gate. The foot is at the origin on y = 0, with the rungs in the plane z = 0 and the climber and cage on +Z. The structure face and the landing are at z ≤ −0.2, and the landing walking surface is at y = `height`.

- **Standards:** ISO 14122-4, EN ISO 14122-1, NORSOK C-001, OSHA 1910.23
- **Model size:** 1.42 × 2.18 × 5.62 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/ladder

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "ladder",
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
| `height` | `number (m)` | `4.5` | 1 to 20 |
| `cage` | `boolean` | `true` |  |
| `landing` | `boolean` | `true` |  |
| `landingDepth` | `number (m)` | `1.2` | 0.8 to 2.5 |
| `finish` | `"galvanised" \| "painted"` | `"galvanised"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: two stiles with rungs and hoops of the safety cage; in plan, a short pair of lines with a semicircle (the cage) against the platform edge, labelled LADDER.

Layout plan convention (structural / plot plan drawings); ISO 14122-4

A stair has an inclined flight with an UP arrow; a ladder is vertical. Not on P&IDs.

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
