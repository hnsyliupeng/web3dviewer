# Industrial building (portal frame)

Steel portal-frame building shell on a floor slab, with IPE columns and haunched rafters on anchored base plates. It has purlins, a blockwork dado with profiled metal cladding above, and a profiled duo-pitch roof with rooflights, ridge cap, ridge ventilators, gutters and downpipes. Roller shutters have coil boxes, motors, striped jambs, bollards and ramps, and personnel doors have canopies, exit signs and lights. High-level louvres and lightning down-conductors with earth pits are included. `kind: workshop` adds an overhead crane, and `kind: control` swaps the shutters for a window strip and AC condensers. `doorOpen` opens the roller shutters to show the interior.

- **Standards:** EN 1993-1-1, EN 14509, EN 508-1, EN 13241, EN 62305-3
- **Model size:** 31.10 × 20.01 × 8.70 m (length × width × height) at the starting settings
- **P&ID tag:** B, BLDG
- **Page:** https://decktwin.com/components/industrial-building

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "industrial-building",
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
| `kind` | `"warehouse" \| "workshop" \| "control"` | `"workshop"` |  |
| `length` | `number (m)` | `30` | 6 to 90 |
| `width` | `number (m)` | `18` | 6 to 40 |
| `eaves` | `number (m)` | `7` | 3 to 15 |
| `pitch` | `number (°)` | `6` | 3 to 20 |
| `rollerDoors` | `number` | `2` | 0 to 6 |
| `personnelDoors` | `number` | `2` | 0 to 6 |
| `doorOpen` | `number` | `0.6` | 0 to 1 |
| `cladding` | `string` | `"#9fb0b6"` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Site or floor plan: a rectangle on the structural grid (dash-dot), with roller-shutter doors shown as dashed lines across openings and personnel doors as swing arcs; the building name and use are written inside.

tag B · tag BLDG · Layout plan convention (site plan / architectural plan)

Buildings are identified by label on plot plans; an E-house or analyser shelter is smaller and skid-based. Not on P&IDs.

Building specification (EN 1993-1-1 frame, EN 14509 cladding, EN 13241 doors) fields and the props they set:

| Field | Prop |
| --- | --- |
| Use | `kind` |
| Length | `length` |
| Width | `width` |
| Eaves height | `eaves` |
| Roof pitch | `pitch` |
| Roller doors | `rollerDoors` |
| Personnel doors | `personnelDoors` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
