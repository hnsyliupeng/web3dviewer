# Blind flange

Raised-face blind flange for closing a line end or a spare branch, with bleed plug and eyebolt, spiral-wound gasket, stud bolts with two nuts and the mating weld-neck flange on a bevelled stub. Port A is the blind face, so a line ending here bolts directly onto it.

- **Standards:** ASME B16.5, ASME B16.47, ASME B16.20, ASME PCC-1
- **Model size:** 0.36 × 0.32 × 0.38 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 6, Class 300
- **Page:** https://decktwin.com/components/blind-flange

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "blind-flange",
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
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `mating` | `boolean` | `true` |  |
| `stub` | `number (m)` | `0.2` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Blind face | 0.002, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |

## P&ID

A line ending in a flange bar followed by a thicker solid bar (or a filled half-circle cap): a blinded end or spare connection.

ISO 10628-2 / PIP PIC001 (piping)

A single solid bar across the line between two flange bars is a spade / blind in the line; a figure-8 is a spectacle blind. A line ending with a plain dome is a pipe cap (welded), not a blind.

Piping class (ASME B16.5 / B16.47) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Wall schedule | `schedule` |
| Tag number | `tag` |

## Typical suppliers

Weldbend · Texas Flange. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
