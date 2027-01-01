# Monorail with chain hoist

Monorail with an electric chain hoist on a runway beam hung from HEB goalpost supports. The runway beam is IPE or HEB, sized by SWL, and the supports are at ≤ 6 m with base plates, anchor bolts and knee braces. End stops have rubber buffers, and SWL marking is included. A push trolley with four flanged wheels on the bottom flange carries the hoist, which has a motor, gearbox, chain bag and push-button pendant, with round-link load chain to the bottom hook. `trolley` (0 to 1) moves it along X and `hook` sets the chain drop.

- **Standards:** EN 14492-2, FEM 9.511, ISO 4301-1, EN 818-7
- **Model size:** 8.00 × 2.44 × 5.06 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/monorail-hoist

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "monorail-hoist",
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
| `length` | `number (m)` | `8` | 3 to 30 |
| `height` | `number (m)` | `4.5` | 2.5 to 10 |
| `swl` | `number (t)` | `5` | 0.5 to 20 |
| `trolley` | `number` | `0.4` | 0 to 1 |
| `hook` | `number (m)` | `2.2` | 0.3 to 8 |
| `tag` | `string` | `"HM-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a dash-dot or thick line along the runway beam labelled "monorail, SWL x t" from the equipment it serves to the drop or laydown zone; in elevation a beam with a trolley, hoist block and hook.

Layout plan convention (lifting / materials-handling study)

Shown on mechanical handling and layout drawings over pumps, compressors and exchangers that need lifting. Not on P&IDs.

Hoist and runway datasheet (EN 14492-2 / FEM 9.511) fields and the props they set:

| Field | Prop |
| --- | --- |
| Runway length | `length` |
| Beam height | `height` |
| Safe working load | `swl` |
| Tag number | `tag` |

## Typical suppliers

J D Neuhaus · Tiger Lifting. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
