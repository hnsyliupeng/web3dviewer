# Swivel-ring flange

Pipeline and riser swivel-ring flange. A forged weld hub with a bevelled weld end carries the gasket face, RTJ with the B16.5 octagonal groove for the class or RF. A loose drilled ring sits on a tapered seat behind the hub head. `swivel` turns the ring so the bolt holes can be aligned with the mating flange without rolling the pipeline. Drilling and OD follow ASME B16.5, so the flange mates a standard flange; the head, seat and neck proportions are typical.

- **Standards:** ASME B16.5 (drilling), MSS SP-44, ASME B16.20, ASME B16.25
- **Model size:** 0.23 × 0.56 × 0.56 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 12, Class 600
- **P&ID tag:** SRF
- **Page:** https://decktwin.com/components/swivel-ring-flange

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "swivel-ring-flange",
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
| `nps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `facing` | `"RTJ" \| "RF"` | `"RTJ"` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"80"` |  |
| `swivel` | `number (°)` | `0` | 0 to 45 |
| `stub` | `number (m)` | `0` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Hub face | 0.000, 0.000, 0.000 | -1, 0, 0 | 12" | 600 |

## P&ID

In section: a weld hub carrying the gasket face with a separate loose ring that can rotate around it to align bolt holes; drawn with a curved arrow on some pipeline tie-in details. On P&IDs a flange bar, often at a riser or spool tie-in.

tag SRF · ASME B16.5 flange types drawn in half-section (GA / isometric detail convention); on P&IDs every flange is a short bar; MSS SP-44 / pipeline convention

Found at subsea and riser tie-ins where bolt-hole alignment is hard. On P&IDs it is indistinguishable from other flanges; read the tie-in detail.

Pipeline flange datasheet (ASME B16.5 drilling, MSS SP-44) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Facing | `facing` |
| Pipe schedule | `schedule` |
| Tag number | `tag` |

## Typical suppliers

Oil States. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
