# Handrail run (ISO 14122-3)

Straight guard-rail run following ISO 14122-3, with posts, a top rail, a knee rail and a toe plate. The Ø48.3 mm posts stand at ≤ 1.5 m on base plates with four anchors, the Ø42.4 top rail is at 1.1 m, and the toe plate is 100 mm. End returns towards −Z and a self-closing spring-hinged gate at the +X end are optional. The origin is at the centre of the run on the walking surface (y = 0), and the run lies along X at z = 0 with the walkway on the −Z side.

- **Standards:** ISO 14122-3, EN ISO 14122-1, NORSOK C-001, OSHA 1910.29
- **Model size:** 6.12 × 0.42 × 1.12 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/handrail

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "handrail",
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
| `length` | `number (m)` | `6` | 0.5 to 30 |
| `height` | `number (m)` | `1.1` | 0.9 to 1.2 |
| `gate` | `boolean` | `true` |  |
| `gateWidth` | `number (m)` | `0.7` | 0.5 to 1.2 |
| `returns` | `number (m)` | `0.3` | 0 to 1.5 |
| `toePlate` | `boolean` | `true` |  |
| `finish` | `"painted" \| "galvanised"` | `"painted"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: top rail and knee rail on posts with a toe plate at the bottom; on plans a line just inside the deck or platform edge with small post marks (or crosses), and a gate drawn as a short swing arc.

Layout plan convention (structural / plot plan drawings) (elevation); ISO 14122-3

On plans it looks like a wall line; the post marks and the location at the edge identify it. Not on P&IDs.

Guard-rail detail (ISO 14122-3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Rail height | `height` |
| Self-closing gate | `gate` |
| Gate width | `gateWidth` |
| End returns | `returns` |
| Toe plate | `toePlate` |
| Finish | `finish` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
