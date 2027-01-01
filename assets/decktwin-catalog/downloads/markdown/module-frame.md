# Equipment module frame

Lift-installed topsides equipment module frame with an HEB base frame, HEB columns, a roof frame and four lift padeyes. The base frame has IPE secondaries on fin plates, a 12 mm deck plate, a 150 mm drip coaming and set-down stools. HEB columns with stiffeners carry a roof frame with an optional plated roof and guard rail. CHS X-bracing is fitted on the end faces and end bays, and the four lift padeyes have cheek plates on the corner columns. The stools stand on y = 0, the floor (walking surface) is at y = 0.15 + base depth + 0.012 (0.662 m with HEB 500), and the roof top of steel is `height` above the floor.

- **Standards:** ISO 19901-6 (lifting), DNV-ST-N001, NORSOK N-004, EN 10365
- **Model size:** 12.30 × 6.20 × 6.80 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/module-frame

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "module-frame",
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
| `length` | `number (m)` | `12` | 3 to 40 |
| `width` | `number (m)` | `6` | 2.5 to 20 |
| `height` | `number (m)` | `5` | 2.5 to 12 |
| `base` | `"HEB 300" \| "HEB 400" \| "HEB 500" \| "HEB 600" \| "HEB 800"` | `"HEB 500"` |  |
| `post` | `"HEB 240" \| "HEB 300" \| "HEB 400"` | `"HEB 300"` |  |
| `roofBeam` | `"HEB 240" \| "HEB 300" \| "HEB 400"` | `"HEB 300"` |  |
| `roofDeck` | `boolean` | `true` |  |
| `bracing` | `boolean` | `true` |  |
| `padeyes` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: a rectangular frame with intermediate floor and X-bracing on the faces, padeyes at the top corners; on plot plans a module boundary rectangle with its tag and weight.

Layout plan convention (structural / plot plan drawings) (structural elevation); ISO 19901-6 lifting

On P&IDs a module or package boundary is a dash-dot rectangle around the equipment it carries.

Module structural drawing / weight report (ISO 19901-6, DNV-ST-N001) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Width | `width` |
| Height | `height` |
| Base frame section | `base` |
| Column section | `post` |
| Roof beam section | `roofBeam` |
| Roof deck | `roofDeck` |
| Bracing | `bracing` |
| Padeyes | `padeyes` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
