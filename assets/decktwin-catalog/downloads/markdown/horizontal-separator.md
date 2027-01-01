# Horizontal separator

Horizontal 3-phase or 2-phase separator, or knock-out drum, on Zick saddles (one sliding), with 2:1 ellipsoidal heads, nozzle openings and a water boot. Internals comprise an inlet deflector, calming baffle, weir plate, mesh pad and vortex breaker. It also has a level bridle with magnetic gauge and GWR transmitter, blinded vent and drain, davit manway, earth boss and a top access platform with a ladder. The shell wall follows ASME VIII-1 UG-27 for the design pressure.

- **Standards:** ASME BPVC VIII-1, API 12J, ASME B16.5, ISO 14122
- **Model size:** 10.11 × 3.02 × 5.55 m (length × width × height) at the starting settings
- **Connections:** 5 ports, NPS 3 to 10, Class 600
- **P&ID tag:** V, D, VA, VD
- **Page:** https://decktwin.com/components/horizontal-separator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "horizontal-separator",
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
| `service` | `"3-phase" \| "2-phase" \| "ko-drum"` | `"3-phase"` |  |
| `diameter` | `number (m)` | `2.4` | 0.8 to 5 |
| `length` | `number (m)` | `8` | 3 to 24 |
| `elevation` | `number (m)` | `1.8` | 0.8 to 4 |
| `pressure` | `number (barg)` | `40` | 3 to 150 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `inletNps` | `number (NPS, in)` | `10` |  |
| `gasNps` | `number (NPS, in)` | `8` |  |
| `liquidNps` | `number (NPS, in)` | `6` |  |
| `insulated` | `boolean` | `false` |  |
| `platform` | `boolean` | `true` |  |
| `tag` | `string` | `"V-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -4.899, 3.040, 0.000 | -1, 0, 0 | 10" | 600 |
| `gas` | Gas outlet | 3.200, 4.520, 0.000 | 0, 1, 0 | 8" | 600 |
| `liquid` | Oil outlet | 3.200, 1.576, 0.000 | 0, -1, 0 | 6" | 600 |
| `water` | Water outlet | 2.400, 1.305, -0.568 | 0, 0, -1 | 4" | 600 |
| `psv` | PSV | -0.800, 4.469, 0.000 | 0, 1, 0 | 3" | 600 |

## P&ID

Horizontal capsule (rectangle with semi-elliptical ends). A 3-phase separator shows a weir plate inside and a water boot below; a 2-phase separator a mesh pad at the gas outlet; a KO drum is plain.

tag V · tag D · tag VA · tag VD · ISO 10628-2 / PIP PIC001

Vertical capsule = vertical-separator. Long capsule with closure door at one end = pig-launcher. A horizontal capsule with filter elements and a lower sump barrel = filter-separator.

Pressure vessel datasheet (ASME VIII-1; API 12J) fields and the props they set:

| Field | Prop |
| --- | --- |
| Service | `service` |
| Inside diameter | `diameter` |
| Length T/T | `length` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Inlet nozzle size | `inletNps` |
| Gas outlet size | `gasNps` |
| Liquid outlet size | `liquidNps` |
| Insulation | `insulated` |
| Tag number | `tag` |

## Typical suppliers

SLB (Cameron) · Cimarron. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
