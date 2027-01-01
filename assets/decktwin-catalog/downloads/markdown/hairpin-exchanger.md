# Hairpin (double-pipe) exchanger

Double-pipe hairpin exchanger with two shell legs stacked one above the other and a bolted return-bend housing enclosing the inner U-bend. It has front nozzle heads carrying the shell-side nozzles, closure blinds with packed glands where the inner pipe leaves, tube-side flanged ends, shell inlet and outlet nozzles, vent and drain, and clamp stands with U-bolts.

- **Standards:** ASME BPVC VIII-1, TEMA, ASME B16.5
- **Model size:** 6.80 × 0.48 × 1.51 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 3 to 6, Class 300
- **P&ID tag:** E, HX
- **Page:** https://decktwin.com/components/hairpin-exchanger

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "hairpin-exchanger",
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
| `shellNps` | `number (NPS, in)` | `6` |  |
| `tubeNps` | `number (NPS, in)` | `3` |  |
| `length` | `number (m)` | `6` | 2 to 12 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `elevation` | `number (m)` | `0.7` | 0.4 to 2 |
| `tag` | `string` | `"E-400"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `shell-in` | Shell inlet | -2.672, 1.490, 0.000 | 0, 1, 0 | 6" | 300 |
| `shell-out` | Shell outlet | -2.672, 0.456, 0.000 | 0, -1, 0 | 6" | 300 |
| `tube-in` | Tube inlet | -3.422, 0.784, 0.000 | -1, 0, 0 | 3" | 300 |
| `tube-out` | Tube outlet | -3.422, 1.162, 0.000 | -1, 0, 0 | 3" | 300 |

## P&ID

Two parallel horizontal pipes (the legs) joined by a return bend at one end, an inner pipe shown running through both, tube-side connections at the open ends and shell-side nozzles on each leg.

tag E · tag HX · ISO 10628-2 / PIP PIC001

The U-shaped double-pipe outline distinguishes it from a shell-and-tube (single shell with a channel). Stacked hairpins in series are drawn as several hairpins joined by short lines.

Double-pipe exchanger datasheet (TEMA / ASME VIII-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Outer pipe size | `shellNps` |
| Inner pipe size | `tubeNps` |
| Leg length | `length` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Typical suppliers

Koch Heat Transfer (Brown Fintube). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
