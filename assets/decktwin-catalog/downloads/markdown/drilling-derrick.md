# Platform drilling derrick

Modular platform drilling rig on skid beams: braced substructure, drill floor with rotary table, mousehole, bell nipple and flowline, and a four-leg lattice derrick with K and X bracing, an inverted-V V-door, a racking board with fingers and racked stands, and a crown block with gin pole and aviation lights. It also carries the drawworks with its drill line, top-drive guide rails, a travelling block and top drive positioned by `topDrive`, a standpipe and rotary hose, the driller's cabin, and a V-door pipe ramp down to the catwalk.

- **Standards:** API 4F, API 8C, API 7K, ISO 18647, ISO 14122
- **Model size:** 36.22 × 13.00 × 56.17 m (length × width × height) at the starting settings
- **P&ID tag:** DR, RIG
- **Page:** https://decktwin.com/components/drilling-derrick

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "drilling-derrick",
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
| `height` | `number (m)` | `43` | 25 to 60 |
| `floorSize` | `number (m)` | `13` | 9 to 16 |
| `floorHeight` | `number (m)` | `8` | 4 to 12 |
| `topDrive` | `number (m)` | `15` | 3 to 50 |
| `stands` | `number` | `24` | 0 to 48 |
| `tag` | `string` | `"DR-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: a tall tapering lattice tower on a box substructure with the drill floor line between them and the crown block on top; in plan, the rig footprint rectangle with the well centre(s) marked as circles and slot numbers.

tag DR · tag RIG · Layout plan / elevation convention; API 4F

Never on process P&IDs except as a tie-in box (mud, cement, utilities). The BOP and wellhead below the floor are separate items.

Drilling structure datasheet (API 4F) fields and the props they set:

| Field | Prop |
| --- | --- |
| Derrick height | `height` |
| Drill floor size | `floorSize` |
| Drill floor height | `floorHeight` |
| Tag number | `tag` |

## Typical suppliers

MH Pyramid (NOV) · Loadmaster Universal Rigs · STI Group. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
