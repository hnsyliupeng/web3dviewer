# Pipe-handling catwalk & V-door ramp

Pipe-handling catwalk machine with a fabricated body on base runners, a checker-plate deck and a lined V-trough with a chain-driven skate. Three pipe-rack bays each side have stands, end stops and indexer fingers, with hydraulic kicker arms that lift with `kick`. Range-2 drill-pipe joints with tool-joint upsets, hardbanding and thread protectors lie on the racks (`joints` per side), and one lies in the trough. A 36° V-door ramp (slide) with wear plate and side guides climbs to a drill-floor landing at `floorHeight`, and a control console with hydraulic hoses stands at the far end. It has no process ports.

- **Standards:** API 7K, API 5DP, ISO 14122
- **Model size:** 22.74 × 6.73 × 8.20 m (length × width × height) at the starting settings
- **P&ID tag:** CW
- **Page:** https://decktwin.com/components/pipe-handling-catwalk

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pipe-handling-catwalk",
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
| `length` | `number (m)` | `13.5` | 10 to 18 |
| `floorHeight` | `number (m)` | `6` | 2.5 to 10 |
| `joints` | `number` | `4` | 0 to 8 |
| `pipeOd` | `number (in)` | `5` | 2.375 to 6.625 |
| `kick` | `number` | `0.35` | 0 to 1 |
| `color` | `string` | `"#d9a21b"` |  |
| `tag` | `string` | `"CW-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Drill-floor and pipe-deck layouts: a long rectangle with the trough centreline aimed at the V-door, pipe racks drawn as parallel lines along both sides, and an arrow towards the drill floor.

tag CW · Layout plan convention (drill floor / pipe deck layout)

Only on drilling layouts, never on P&IDs.

Pipe-handling equipment datasheet (API 7K) fields and the props they set:

| Field | Prop |
| --- | --- |
| Catwalk length | `length` |
| Drill floor height | `floorHeight` |
| Maximum pipe OD | `pipeOd` |
| Tag number | `tag` |

## Typical suppliers

NOV · Forum Energy Technologies · HMH. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
