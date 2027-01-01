# Atmospheric storage tank (API 650)

API 650 vertical cylindrical tank on a concrete ringwall. Shell courses are sized by the one-foot method, with stepped thicknesses and horizontal and staggered vertical seams. The roof is a self-supporting cone (1:6) or dome with lap seams, with a top curb angle and an intermediate wind girder where the shell exceeds the stable height. Access is by a spiral stairway, roof landing and perimeter handrail, with a walkway to the gauge hatch. Fittings include a radar gauge, PV breather and emergency vents, shell and roof manways, a product band and a tag stencil. Optional fire protection adds foam chambers with foam makers and risers, and a shell cooling spray ring.

- **Standards:** API 650, API 2000, NFPA 11, NFPA 15, ISO 14122, ISO 14726
- **Model size:** 13.91 × 13.39 × 11.66 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 3 to 8, Class 150
- **P&ID tag:** T, TK
- **Page:** https://decktwin.com/components/storage-tank

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "storage-tank",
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
| `roof` | `"cone" \| "dome"` | `"cone"` |  |
| `diameter` | `number (m)` | `12` | 3 to 60 |
| `height` | `number (m)` | `10` | 2.4 to 24 |
| `gravity` | `number` | `0.9` | 0.6 to 1.3 |
| `productColor` | `string` | `"#7A4A24"` |  |
| `inletNps` | `number (NPS, in)` | `8` |  |
| `outletNps` | `number (NPS, in)` | `8` |  |
| `drainNps` | `number (NPS, in)` | `3` |  |
| `fireProtection` | `boolean` | `true` |  |
| `tag` | `string` | `"TK-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -5.084, 0.900, 3.560 | -0.82, 0, 0.57 | 8" | 150 |
| `outlet` | Outlet | -3.560, 0.800, -5.084 | -0.57, 0, -0.82 | 8" | 150 |
| `drain` | Drain | 0.538, 0.550, 6.151 | 0.09, 0, 1 | 3" | 150 |

## P&ID

Flat-bottomed vertical rectangle on grade with a shallow cone (triangle) or dome roof, inlet near the top, outlet near the bottom; floating-roof tanks show the roof as a line inside the shell. Breather / PVRV and emergency vents sit on the roof.

tag T · tag TK · ISO 10628-2 / PIP PIC001

Flat bottom on grade = atmospheric tank (API 650); a capsule with elliptical heads = pressure vessel. A circle on legs is a sphere.

API 650 storage tank datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Roof type | `roof` |
| Diameter | `diameter` |
| Shell height | `height` |
| Specific gravity | `gravity` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Drain size | `drainNps` |
| Tag number | `tag` |

## Typical suppliers

Superior Tank · Angus Fire (foam / spray systems). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
