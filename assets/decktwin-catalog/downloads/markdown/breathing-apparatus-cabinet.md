# Breathing apparatus cabinet

GRP storage cabinet for self-contained breathing apparatus, hollow with a gel-coat lining, moulded front flange, door seal, left-hand piano hinge, toggle latches and pull handle; the door carries a blue mandatory respiratory-protection sign and the tag. open swings the door to show the SCBA set: composite cylinder strapped to the backplate (valve down), harness and waist belt, pressure reducer, gauge hose and gauge, full-face mask with visor and demand valve. sets 2 widens it for a spare cylinder in a cradle. On wall cleats or a galvanised stand. Sizes follow typical single-set (≈548 × 816 × 344 mm) and set-plus-spare (≈835 × 937 × 347 mm) cabinets.

- **Standards:** EN 137, ISO 7010, SOLAS FSS Code ch. 3
- **Model size:** 0.59 × 0.90 × 0.82 m (length × width × height) at the starting settings
- **P&ID tag:** BA, SCBA
- **Page:** https://decktwin.com/components/breathing-apparatus-cabinet

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "breathing-apparatus-cabinet",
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
| `sets` | `number` | `1` | 1 to 2 |
| `open` | `number` | `0.8` | 0 to 1 |
| `mount` | `"wall" \| "stand"` | `"wall"` |  |
| `colour` | `"red" \| "orange"` | `"red"` |  |
| `sign` | `boolean` | `true` |  |
| `tag` | `string` | `"BA-0301"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Safety equipment layouts: a cabinet rectangle with a BA mark or a cylinder outline, located at muster points, the CCR and H2S-risk areas, with the number of sets noted.

tag BA · tag SCBA · Safety equipment layout convention; ISO 7010 sign

Only on safety equipment plans. A cabinet with a cross is a first-aid station; a cabinet with FE is an extinguisher.

Safety equipment schedule (EN 137 / SOLAS FSS Code ch. 3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of sets | `sets` |
| Mounting | `mount` |
| Colour | `colour` |
| ISO 7010 sign | `sign` |
| Tag number | `tag` |

## Typical suppliers

Survitec · Viking Life-Saving Equipment. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
