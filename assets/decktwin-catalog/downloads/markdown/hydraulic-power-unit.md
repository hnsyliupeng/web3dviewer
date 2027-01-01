# Hydraulic power unit (HPU)

Wellhead-control hydraulic power unit on a bunded skid. The stainless reservoir has a level / temperature gauge, low-level switch, desiccant breather, inspection covers and tank-top return filter. Duty / standby motor-pump sets on the reservoir have bellhousings, HP filters with clogging indicators, check and needle valves, a header PSV back to tank and a pressure transmitter. A framed bank of nitrogen-precharged bladder accumulators has isolation and bleed valves. A stainless gauge panel and an LCP with cable tray are included. `pumps`, `accumulators` and `reservoir` size the skid.

- **Standards:** ISO 4413, API 6A, ISO 10945, ASME B16.5
- **Model size:** 4.51 × 2.01 × 2.17 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3/4 to 1-1/2, Class 150 to 2500
- **P&ID tag:** X, HPU, A, PT, LSL, PSL
- **Page:** https://decktwin.com/components/hydraulic-power-unit

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "hydraulic-power-unit",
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
| `reservoir` | `number (L)` | `400` | 150 to 1500 |
| `pumps` | `number` | `2` | 1 to 3 |
| `kw` | `number (kW)` | `5.5` | 1.5 to 22 |
| `accumulators` | `number` | `6` | 2 to 12 |
| `supplyNps` | `number (NPS, in)` | `0.75` |  |
| `supplyRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `2500` |  |
| `returnNps` | `number (NPS, in)` | `1.5` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"X-1900"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `supply` | HP hydraulic supply | 2.175, 0.788, -0.200 | 1, 0, 0 | 3/4" | 2500 |
| `return` | Hydraulic return | 2.175, 0.488, 0.250 | 1, 0, 0 | 1-1/2" | 150 |

## P&ID

Dash-dot package boundary with an open reservoir (U-shaped tank), hydraulic pumps (circle with a filled triangle pointing outward on the outlet), filters, accumulators (vertical capsules with a dividing line) and the HP / LP supply headers leaving as hydraulic lines.

tag X · tag HPU · tag A · ISA PT · ISA LSL · ISA PSL · ISO 1219-1 fluid power symbols in a package boundary

ISO 1219 symbols (filled triangle in a circle = hydraulic pump; capsule with a line = accumulator) identify a hydraulic system. The WHCP sits downstream with one line per actuator.

Hydraulic power unit datasheet (ISO 4413 / API 6A control systems) fields and the props they set:

| Field | Prop |
| --- | --- |
| Reservoir volume | `reservoir` |
| Number of pumps | `pumps` |
| Pump motor power | `kw` |
| Accumulators | `accumulators` |
| Supply connection size | `supplyNps` |
| Supply rating | `supplyRating` |
| Return connection size | `returnNps` |
| Tag number | `tag` |

## Typical suppliers

Semco Maritime · Johnson Controls · HYDAC. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
