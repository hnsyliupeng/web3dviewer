# Steel beam

Structural beam of any EN / AISC section or welded plate girder (PG <depth>), running along X from −length/2 to +length/2. The ends have bolted extended end plates or fin plates with bearing stiffeners, and a stiffener pair sits at mid-span. The top flange (top of steel) is at y = `topOfSteel`, and the default sits the beam on the ground.

- **Standards:** EN 10365, AISC 360, EN 1993-1-8
- **Model size:** 6.05 × 0.17 × 0.33 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/steel-beam

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "steel-beam",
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
| `section` | `"IPE 200" \| "IPE 300" \| "IPE 400" \| "IPE 600" \| "HEA 300" \| "HEB 300" \| "HEB 600" \| "W16x67" \| "W24x146" \| "UPN 300" \| "PG 1200"` | `"IPE 300"` |  |
| `length` | `number (m)` | `6` | 0.5 to 30 |
| `topOfSteel` | `number (m)` | `0.3` | 0 to 30 |
| `connection` | `"end-plate" \| "fin-plate" \| "none"` | `"end-plate"` |  |
| `stiffeners` | `boolean` | `true` |  |
| `finish` | `"painted" \| "galvanised"` | `"painted"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: two parallel flange lines with end plates (or fin plates) at each end; on framing plans a single thick line between columns with the section (e.g. IPE 300, TOS EL +28.000) written along it.

Layout plan convention (structural / plot plan drawings) (structural elevation / framing plan)

Not on P&IDs. A beam drawn thicker on a plan is usually a primary girder.

Structural member schedule (EN 10365 / AISC 360) fields and the props they set:

| Field | Prop |
| --- | --- |
| Section | `section` |
| Length | `length` |
| Top of steel | `topOfSteel` |
| Connection | `connection` |
| Stiffeners | `stiffeners` |
| Finish | `finish` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
