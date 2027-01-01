# Vertical inline pump (OH3)

Overhung vertical inline pump with its own bearing bracket and a compact footprint. The horizontal volute casing has suction and discharge flanges on one centreline (X axis) and a casing foot on an anchored soleplate. It has casing vent and drain valves, a cartridge seal with Plan 11 flush, a grease-lubricated bearing housing with nipples and RTD, a spacer coupling in a guarded motor stool and a vertical 2-pole IEC motor with drip canopy (cable entry to the back). Nozzle sizes and kW drive the geometry.

- **Standards:** API 610 (OH3), API 682 Plan 11, IEC 60034 / 60072, ASME B16.5
- **Model size:** 0.84 × 0.78 × 2.35 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 300
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/vertical-inline-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "vertical-inline-pump",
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
| `suctionNps` | `number (NPS, in)` | `4` |  |
| `dischargeNps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `kw` | `number (kW)` | `55` | 2.2 to 400 |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | -0.402, 0.420, 0.000 | -1, 0, 0 | 4" | 300 |
| `discharge` | Discharge | 0.402, 0.420, 0.000 | 1, 0, 0 | 4" | 300 |

## P&ID

Pump circle with suction and discharge on the same straight centreline through the casing (in-line), and the motor drawn above it on a vertical shaft.

tag P · ISO 10628-2 / PIP PIC001

Many legends draw it as the normal centrifugal pump circle; the in-line nozzles and vertical motor identify it when shown. Confirm OH3 / "vertical in-line" on the datasheet.

API 610 centrifugal pump datasheet (OH3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Driver rated power | `kw` |
| Tag number | `tag` |

## Questions

### What is an OH3 vertical inline pump?

It is an overhung vertical inline centrifugal pump with its own bearing bracket, the OH3 type in [API 610](https://decktwin.com/standards/api-610). The suction and discharge flanges sit on one centreline, so the pump fits in a pipe run with a small footprint.

## Typical suppliers

ITT Goulds. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
