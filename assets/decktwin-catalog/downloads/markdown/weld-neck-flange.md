# Weld-neck flange

Single forged weld-neck flange: tapered hub from the B16.5 / B16.47 hub diameter down to the pipe OD, B16.25 37.5° weld bevel with root land, bore matched to the pipe schedule and real drilled bolt holes. Raised face with a serrated finish, flat face, or ring-type joint with the B16.5 octagonal groove for the class. Optional butt-welded pipe stub; the rim carries a stamped marking.

- **Standards:** ASME B16.5, ASME B16.47 Series A, ASME B16.25, ASME B16.20, MSS SP-25
- **Model size:** 0.10 × 0.32 × 0.32 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 6, Class 300
- **P&ID tag:** WN
- **Page:** https://decktwin.com/components/weld-neck-flange

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "weld-neck-flange",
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
| `facing` | `"RF" \| "FF" \| "RTJ"` | `"RF"` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `stub` | `number (m)` | `0` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Flange face | 0.000, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |

## P&ID

In section: a flange disc with a long tapered hub narrowing to the pipe wall and a butt weld at the hub end. On P&IDs only a short bar across the line; on isometrics a bar with a weld dot.

tag WN · ASME B16.5 flange types drawn in half-section (GA / isometric detail convention); on P&IDs every flange is a short bar

The flange type comes from the piping class, not the P&ID. The long taper identifies weld-neck; slip-on and socket-weld have short hubs; lap-joint has a loose ring on a stub end.

Piping class / flange bill of materials (ASME B16.5 / B16.47) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Facing | `facing` |
| Bore (schedule) | `schedule` |
| Tag number | `tag` |

## Typical suppliers

All Metals & Forge Group. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
