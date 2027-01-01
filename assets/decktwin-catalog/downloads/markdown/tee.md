# Tee

Butt-welding equal or reducing tee with a forged crotch radius. Run centre-to-end C and outlet M follow ASME B16.9 (reducing outlet M approximated), with B16.25 weld bevels or welded weld-neck flanges. The origin is at the run and branch centreline intersection, and the outlet points up, down or sideways.

- **Standards:** ASME B16.9, ASME B16.25, ASME B16.5, MSS SP-75
- **Model size:** 0.28 × 0.17 × 0.23 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 6
- **Page:** https://decktwin.com/components/tee

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "tee",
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
| `branchNps` | `number (NPS, in)` | `6` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `ends` | `"butt-weld" \| "flanged"` | `"butt-weld"` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `branch` | `"up" \| "down" \| "side"` | `"up"` |  |
| `service` | `"none" \| "oil" \| "gas" \| "multiphase" \| "water" \| "seawater" \| "firewater" \| "steam" \| "air" \| "nitrogen" \| "chemical" \| "flare" \| "drain" \| "fuel-gas" \| "diesel" \| "potable" \| "cooling"` | `"none"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `run-a` | Run A | -0.143, 0.000, 0.000 | -1, 0, 0 | 6" |  |
| `run-b` | Run B | 0.143, 0.000, 0.000 | 1, 0, 0 | 6" |  |
| `branch` | Branch | 0.000, 0.143, 0.000 | 0, 1, 0 | 6" |  |

## P&ID

A branch line meeting a run line; a dot at the junction confirms a connection (lines crossing without a dot or with a gap / hop are not connected).

ISO 10628-2 / PIP PIC001 (piping)

Reducing tees are shown by the different line sizes of run and branch. Crossing lines without a dot are not a tee. On isometrics the tee is drawn with weld ticks.

Piping class / isometric bill of materials (ASME B16.9) fields and the props they set:

| Field | Prop |
| --- | --- |
| Run size | `nps` |
| Branch size | `branchNps` |
| Wall schedule | `schedule` |
| End connection | `ends` |
| Flange rating | `rating` |
| Service code | `service` |

## Typical suppliers

Weldbend. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
