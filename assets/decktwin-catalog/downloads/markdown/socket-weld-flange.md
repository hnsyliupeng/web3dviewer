# Socket-weld flange

Small-bore ASME B16.5 socket-weld flange (NPS 1/2–3, to 2-1/2 in Class 900 / 1500). The socket bore and depth come from B16.5, the pipe-stop shoulder steps down to the schedule bore, and the inserted pipe stands 1.6 mm off the shoulder as an expansion gap before the outside fillet weld. RF / FF / RTJ facing, real bolt holes.

- **Standards:** ASME B16.5, ASME B31.3, ASME B16.11
- **Model size:** 0.20 × 0.17 × 0.17 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 2, Class 600
- **P&ID tag:** SW
- **Page:** https://decktwin.com/components/socket-weld-flange

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "socket-weld-flange",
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
| `nps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `facing` | `"RF" \| "FF" \| "RTJ"` | `"RF"` |  |
| `schedule` | `"40" \| "80" \| "160" \| "XXS" \| "40S" \| "80S"` | `"80"` |  |
| `stub` | `number (m)` | `0.15` | 0 to 0.6 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Flange face | 0.000, 0.000, 0.000 | -1, 0, 0 | 2" | 600 |

## P&ID

In section: a small-bore flange with a socket the pipe slides into against a shoulder (small gap at the bottom), and one fillet weld at the hub. On P&IDs a short bar on a small-bore (≤ 2") line.

tag SW · ASME B16.5 flange types drawn in half-section (GA / isometric detail convention); on P&IDs every flange is a short bar; ASME B16.11 socket

Socket-weld is small-bore only (NPS ½–3). Threaded flanges show thread hatching in the bore instead of a weld.

Piping class / flange bill of materials (ASME B16.5, B16.11) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Facing | `facing` |
| Pipe schedule | `schedule` |
| Tag number | `tag` |

## Typical suppliers

All Metals & Forge Group. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
