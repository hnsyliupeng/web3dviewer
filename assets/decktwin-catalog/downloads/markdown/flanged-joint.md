# Flanged joint

Complete bolted flange joint with two weld-neck raised-face flanges, a spiral-wound gasket with inner ring and colour-coded centring ring, Xylan-coated B7 stud bolts with two 2H nuts each, short bevelled pipe stubs and a joint-integrity tag. Available in any ASME B16.5 / B16.47 Series A size and class.

- **Standards:** ASME B16.5, ASME B16.47, ASME B16.20, ASME PCC-1, ASTM A193 B7
- **Model size:** 0.50 × 0.32 × 0.32 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6
- **Page:** https://decktwin.com/components/flanged-joint

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "flanged-joint",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `stub` | `number (m)` | `0.15` | 0 to 1 |
| `tag` | `string` | `"J-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A (weld end) | -0.251, 0.000, 0.000 | -1, 0, 0 | 6" |  |
| `B` | End B (weld end) | 0.251, 0.000, 0.000 | 1, 0, 0 | 6" |  |

## P&ID

Two short parallel bars across the line (a flange pair), sometimes with a gap between them; at a nozzle only one bar is drawn against the equipment.

ISO 10628-2 / PIP PIC001 (piping)

Two bars with a filled or open paddle between them, or with a figure-8 drawn beside them on a short stem, is a spectacle blind or spade (not a plain joint); two bars with taps and an FE tag is an orifice flange pair. Spec breaks (class changes) are marked at a flange with the two class codes.

Piping class (ASME B16.5 / B16.47 flanges, B16.20 gaskets) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Wall schedule | `schedule` |
| Tag number | `tag` |

## Typical suppliers

Weldbend · Flexitallic. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
