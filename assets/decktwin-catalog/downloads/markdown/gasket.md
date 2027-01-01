# Gasket

Flange gasket in spiral-wound, ring-type joint and compressed-fibre sheet types, sized for the NPS and class. The spiral-wound gasket follows ASME B16.20, with a stainless inner ring, alternating metal and filler winding, and a centring ring sized to the bolt circle that carries the winding colour on its rim and filler stripes. The ring-type joint is octagonal or oval in section on the R-ring pitch diameter. The B16.21 compressed-fibre sheet gasket is a ring inside the bolts with an identification tab. The plane of the gasket is YZ.

- **Standards:** ASME B16.20, ASME B16.21, API 6A, ASME B16.5
- **Model size:** 0.00 × 0.25 × 0.25 m (length × width × height) at the starting settings
- **P&ID tag:** GSK
- **Page:** https://decktwin.com/components/gasket

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "gasket",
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
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `type` | `"spiral-wound" \| "rtj" \| "sheet"` | `"spiral-wound"` |  |
| `winding` | `"316L" \| "304" \| "321" \| "alloy-625" \| "monel"` | `"316L"` |  |
| `filler` | `"graphite" \| "ptfe" \| "mica"` | `"graphite"` |  |
| `ring` | `"octagonal" \| "oval"` | `"octagonal"` |  |
| `thickness` | `0.0015 \| 0.003` | `0.003` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Not drawn on P&IDs; on isometrics and joint details it is the thin element between two flange faces (a filled strip in section), called up in the bill of materials by type (SW, RTJ, sheet).

tag GSK · Piping class item (ASME B16.20 / B16.21); not drawn on P&IDs

Type follows the piping class: spiral-wound for RF flanges, RTJ ring for ring-joint flanges (high pressure), sheet for FF / low-pressure utility.

Piping class / gasket specification (ASME B16.20 / B16.21) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Gasket type | `type` |
| Winding material | `winding` |
| Filler | `filler` |
| Ring type (RTJ) | `ring` |
| Thickness | `thickness` |

## Typical suppliers

Flexitallic. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
