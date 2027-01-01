# De-oiling hydrocyclone package

Produced-water de-oiling hydrocyclone skid with horizontal multi-liner vessels on saddles. Each vessel has a bolted reject-end cover showing the liner end caps and a cover lifting eye. The inlet header has gate-valved top branches, underflow gate valves lead into an outlet header with a level control valve, and reject ball valves lead into a reject header with a PDR (pressure-differential-ratio) control valve. DP transmitters, an OIW monitor with sample line, gauges, drains, vents and a JB with cable tray are included. `vessels` sets the count, and the reject end is kept clear for liner withdrawal.

- **Standards:** ASME BPVC VIII-1, ASME B16.5, ASME B16.10
- **Model size:** 7.81 × 4.15 × 3.02 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 2 to 8, Class 300
- **P&ID tag:** X, A, HC, PDV, PDIC, PDT
- **Page:** https://decktwin.com/components/hydrocyclone-package

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "hydrocyclone-package",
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
| `vessels` | `number` | `2` | 1 to 4 |
| `vesselDiameter` | `number (m)` | `0.6` | 0.4 to 1.2 |
| `vesselLength` | `number (m)` | `3` | 2 to 5 |
| `pressure` | `number (barg)` | `30` | 10 to 100 |
| `inletNps` | `number (NPS, in)` | `8` |  |
| `outletNps` | `number (NPS, in)` | `8` |  |
| `rejectNps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `tag` | `string` | `"X-4200"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Produced water in | -3.879, 2.688, -1.520 | -1, 0, 0 | 8" | 300 |
| `outlet` | Treated water out | -3.879, 1.168, 1.520 | -1, 0, 0 | 8" | 300 |
| `reject` | Oily reject | 3.879, 1.168, 1.520 | 1, 0, 0 | 2" | 300 |

## P&ID

Horizontal vessel(s) with cyclone liners drawn as long cones (or a single inverted cone, the generic cyclone symbol), produced water in at the inlet header, clean water out, and the oily reject to the reject header controlled by a PDV / PDIC ratio loop.

tag X · tag A · tag HC · ISA PDV · ISA PDIC · ISA PDT · ISO 10628-2 / PIP PIC001 (package boundary with contents); cyclone convention

Cones inside a vessel = hydrocyclones (or a desander if on the well stream with a sand accumulator). Reject-ratio control is the PDIC loop between inlet, outlet and reject.

Hydrocyclone package datasheet (ASME VIII-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of vessels | `vessels` |
| Vessel diameter | `vesselDiameter` |
| Vessel length | `vesselLength` |
| Design pressure | `pressure` |
| Inlet size | `inletNps` |
| Outlet size | `outletNps` |
| Reject size | `rejectNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Typical suppliers

SLB (Vortoil) · CECO Environmental (Peerless) · FLSmidth (Krebs). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
