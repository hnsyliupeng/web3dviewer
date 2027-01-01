# Compact piston prover

Small-volume (compact) piston prover on a skid, with a honed flow tube between bolted inlet and outlet housings. It has a nitrogen spring plenum with charge panel, an optical switch housing with detector blocks, duplicate flow-tube TTs and housing PTs, and a hydraulic piston-return pack. A motor-operated 4-way diverter valve with seal-check bleed sends meter flow through the prover in either direction. A prover controller, cable tray, supports and shackled padeyes are included.

- **Standards:** API MPMS Ch. 4.2, ASME B16.5, ASME B31.3
- **Model size:** 5.30 × 2.13 × 2.43 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **P&ID tag:** X, A, ZS, PT, TT
- **Page:** https://decktwin.com/components/compact-prover

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "compact-prover",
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
| `tubeLength` | `number (m)` | `2` | 1.2 to 4 |
| `tag` | `string` | `"X-R155"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet (from meter) | -2.625, 0.628, 0.300 | -1, 0, 0 | 6" | 300 |
| `outlet` | Outlet (to line) | 2.625, 0.628, 0.300 | 1, 0, 0 | 6" | 300 |

## P&ID

A horizontal flow tube with a piston (displacer) drawn inside and two detector switches on top marking the calibrated volume, connected by a prover loop with valves to the metering skid; often only a box labelled "prover".

tag X · tag A · ISA ZS · ISA PT · ISA TT · ISO 10628-2 / PIP PIC001 / API MPMS Ch. 4.2 prover convention

Piston in a tube with detector marks = compact prover; a long U-shaped pipe loop with spheres is a conventional ball prover. ISA codes here: ZS = detector.

Meter prover datasheet (API MPMS Ch. 4.2) fields and the props they set:

| Field | Prop |
| --- | --- |
| Connection size | `nps` |
| Flange rating | `rating` |
| Flow tube length | `tubeLength` |
| Tag number | `tag` |

## Questions

### What is a compact prover?

A compact prover, also called a small volume prover, checks the accuracy of a liquid flow meter while it is in service. A piston travels through a precisely honed flow tube between two optical switches, displacing a known volume. That volume is compared with the meter's pulses to give the meter factor. Design and use follow API MPMS Chapter 4.2.

### Who makes compact provers?

Well-known makers include Brodie International (the Brodie Compact Prover, built in Statesboro, Georgia), Emerson (Brooks and Daniel), Welker and Ergil. The model is generic and sized to public practice. It is not any maker's CAD.

### Compact prover or pipe prover?

A conventional pipe prover uses a long loop of pipe and a sphere, and needs enough volume to collect at least 10,000 meter pulses. A compact prover has a much smaller volume and uses pulse interpolation (API MPMS Chapter 4.6) to reach the same resolution, so it fits on a skid next to a [metering skid](https://decktwin.com/components/metering-skid).

### How is the prover itself calibrated?

The base volume between the switches is set by a water draw: the displaced water is collected in certified test measures. It is repeated at the interval set by the metering contract or regulator.

## Typical suppliers

Brodie International · Emerson (Brooks / Daniel) · Welker · Ergil. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
