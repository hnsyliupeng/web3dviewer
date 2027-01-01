# Cable tray run

Ladder-type cable tray run following IEC 61537, with 1 to 6 stacked trays on floor-standing 41 × 41 strut posts. The trays have C-section side rails, rungs at 300 mm, splice plates at 3 m, copper earth bonding jumpers and laid cables at a set fill. The posts have gusseted cantilever arms, base plates, anchors and floor braces, and a top cover is optional. The run lies along X centred on the origin, with posts on y = 0 on the −Z side, the lowest rungs at y = `elevation` and tiers every `tierSpacing`.

- **Standards:** IEC 61537, NEMA VE 1, NEMA VE 2
- **Model size:** 6.00 × 0.80 × 1.46 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/cable-tray

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "cable-tray",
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
| `length` | `number (m)` | `6` | 1 to 30 |
| `width` | `0.15 \| 0.3 \| 0.45 \| 0.6 \| 0.75 \| 0.9` | `0.6` |  |
| `tiers` | `number` | `3` | 1 to 6 |
| `tierSpacing` | `number (m)` | `0.3` | 0.2 to 0.6 |
| `elevation` | `number (m)` | `0.6` | 0.2 to 4 |
| `supportSpacing` | `number (m)` | `2` | 1 to 3 |
| `fill` | `number` | `0.6` | 0 to 1 |
| `cover` | `boolean` | `false` |  |
| `material` | `"galvanised" \| "stainless"` | `"galvanised"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Cross-section: stacked open trays (U-channels) on cantilever arms from a post; on cable routing plans two parallel lines with the tray width and level (e.g. 600 W, TOT EL +3.2) and short diagonals or rung marks.

Electrical layout convention; IEC 61537

Only on electrical and instrument layouts. Two parallel lines with rungs in plan can be confused with a ladder; trays run along routes and carry width notes.

Cable tray schedule (IEC 61537 / NEMA VE 1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Run length | `length` |
| Tray width | `width` |
| Number of tiers | `tiers` |
| Tier spacing | `tierSpacing` |
| Elevation | `elevation` |
| Support spacing | `supportSpacing` |
| Cover | `cover` |
| Material | `material` |

## Typical suppliers

Niedax. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
