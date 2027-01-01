# ISO shipping container

ISO 668 series 1 freight container in 10, 20, 40 ft or 40 ft high-cube. It has trapezoidal corrugated side, end and roof panels, ISO 1161 corner castings with apertures, corner posts and rails, and a door end with two corrugated leaves, four locking bars with cam keepers, handles and hinges. A CSC plate on the left leaf and ISO 6346 marking are included. 10 and 20 ft units have forklift pockets, the side walls carry labyrinth vents and the leaves have EPDM gaskets. `doorsOpen` swings the leaves back 250° to show the plywood-floored interior. The optional offshore lifting set adds padeyes, shackles and a 4-leg sling to a master link. Length runs along X with the doors at +X.

- **Standards:** ISO 668, ISO 1161, ISO 1496-1, ISO 6346, DNV 2.7-1 (lifting set)
- **Model size:** 6.16 × 2.47 × 2.59 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/shipping-container

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "shipping-container",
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
| `size` | `"10ft" \| "20ft" \| "40ft" \| "40ft-hc"` | `"20ft"` |  |
| `color` | `string` | `"#c4561c"` |  |
| `marking` | `string` | `"DTKU 220516 4"` |  |
| `liftingSet` | `boolean` | `false` |  |
| `doorsOpen` | `boolean` | `false` |  |
| `tag` | `string` | `"CT-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a rectangle at the ISO footprint (10, 20 or 40 ft) in a laydown area, often with a diagonal cross meaning "laydown / temporary", the door end marked by a thicker line, and its size written inside.

Layout plan convention (lifting / materials-handling study)

Laydown areas are rectangles with a cross or hatch; a container is a rectangle sized to an ISO footprint. Baskets are open and smaller; tote tanks are near-square.

Offshore container certificate / specification (DNV 2.7-1, ISO 668) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `size` |
| Marking | `marking` |
| Lifting set | `liftingSet` |
| Tag number | `tag` |

## Typical suppliers

CIMC · Sea Box · Bullbox · HZ Containers. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
