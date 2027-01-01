# Steel column

Structural column of any EN / AISC section (H, I, SHS or CHS) with a base plate and a welded cap plate. The base plate has anchor bolts, washers and nuts on a non-shrink grout bed and an optional concrete pedestal, with base stiffeners. The footprint centre is at the origin, the pedestal (or base plate) bottom is on y = 0 and the cap plate top is at y = `height`, so a steel-beam with `topOfSteel` = height + its depth rests on it.

- **Standards:** EN 10365, EN 10210, AISC 360, EN 1993-1-8, AISC Design Guide 1
- **Model size:** 0.80 × 0.80 × 4.00 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/steel-column

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "steel-column",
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
| `section` | `"HEB 200" \| "HEB 300" \| "HEB 400" \| "HEA 300" \| "IPE 300" \| "W12x65" \| "W14x90" \| "SHS 200x200x10" \| "SHS 300x300x12.5" \| "CHS 323.9x12.5" \| "CHS 406.4x16"` | `"HEB 300"` |  |
| `height` | `number (m)` | `4` | 0.5 to 20 |
| `web` | `"x" \| "z"` | `"x"` |  |
| `pedestal` | `number (m)` | `0.3` | 0 to 1.5 |
| `plate` | `number (m)` | `0.03` | 0.015 to 0.08 |
| `finish` | `"painted" \| "galvanised"` | `"painted"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view at a grid intersection: the column section (an H or I shape, a square for SHS, a circle for CHS) on a square base plate with anchor bolt circles, tagged with its section size.

Layout plan convention (structural / plot plan drawings) (structural plan / section)

Not on P&IDs. On framing plans columns sit on the dash-dot grid; a beam is drawn as a single line between them with its section written along it.

Structural member schedule (EN 10365 / AISC 360) fields and the props they set:

| Field | Prop |
| --- | --- |
| Section | `section` |
| Height | `height` |
| Web orientation | `web` |
| Pedestal height | `pedestal` |
| Base plate size | `plate` |
| Finish | `finish` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
