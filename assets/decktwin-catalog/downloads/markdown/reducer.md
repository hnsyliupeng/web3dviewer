# Reducer

Butt-welding concentric or eccentric reducer (flat on top or bottom) with a smooth cone between short straight ends. End-to-end length follows ASME B16.9 for the large end, with B16.25 weld bevels or welded weld-neck flanges. Port A is the large end on the axis, and on eccentric reducers port B is offset by the radius difference.

- **Standards:** ASME B16.9, ASME B16.25, ASME B16.5
- **Model size:** 0.14 × 0.17 × 0.17 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4 to 6
- **Page:** https://decktwin.com/components/reducer

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "reducer",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `smallNps` | `number (NPS, in)` | `4` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `kind` | `"concentric" \| "eccentric"` | `"concentric"` |  |
| `flat` | `"top" \| "bottom"` | `"top"` |  |
| `ends` | `"butt-weld" \| "flanged"` | `"butt-weld"` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `service` | `"none" \| "oil" \| "gas" \| "multiphase" \| "water" \| "seawater" \| "firewater" \| "steam" \| "air" \| "nitrogen" \| "chemical" \| "flare" \| "drain" \| "fuel-gas" \| "diesel" \| "potable" \| "cooling"` | `"none"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Large end | -0.070, 0.000, 0.000 | -1, 0, 0 | 6" |  |
| `B` | Small end | 0.070, 0.000, 0.000 | 1, 0, 0 | 4" |  |

## P&ID

A trapezoid in the line, the large end facing the larger pipe, with the two sizes written beside it (e.g. 8"×6"). Eccentric reducers have one flat side, noted FOT (flat on top) or FOB (flat on bottom).

ISO 10628-2 / PIP PIC001 (piping)

A size change at a valve or pump nozzle is often shown only by the size note. Eccentric FOT reducers sit on pump suctions.

Piping class / isometric bill of materials (ASME B16.9) fields and the props they set:

| Field | Prop |
| --- | --- |
| Large end size | `nps` |
| Small end size | `smallNps` |
| Wall schedule | `schedule` |
| Type (concentric / eccentric) | `kind` |
| Flat side | `flat` |
| End connection | `ends` |
| Flange rating | `rating` |
| Service code | `service` |

## Typical suppliers

Weldbend. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
