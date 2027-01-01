# 24/7 operator chair

Intensive-use control-room chair on a five-star polished aluminium base (about 700 mm) with twin-wheel castors. It has a gas lift with shroud, a synchro mechanism, an upholstered seat with waterfall edge, a tall back with lumbar shaping, a headrest and height-adjustable arms. `swivel` turns the upper part on the gas lift, and `seatHeight` follows the gas-lift range.

- **Standards:** EN 1335, BS 5459-2 (24-hour use)
- **Model size:** 0.70 × 0.78 × 1.39 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/operator-chair

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "operator-chair",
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
| `seatHeight` | `number (m)` | `0.5` | 0.43 to 0.64 |
| `headrest` | `boolean` | `true` |  |
| `arms` | `boolean` | `true` |  |
| `color` | `string` | `"#2b2f35"` |  |
| `swivel` | `number (°)` | `0` | -180 to 180 |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a rounded seat square with a curved backrest and armrests, placed at a console or desk; often only a circle.

Layout plan convention (architectural / control room layout, ISO 11064) (furniture)

Furniture appears only on control room and office layouts.

Furniture schedule (EN 1335, BS 5459-2 24-hour use) fields and the props they set:

| Field | Prop |
| --- | --- |
| Seat height | `seatHeight` |
| Headrest | `headrest` |
| Armrests | `arms` |

## Typical suppliers

Neutral Posture. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
