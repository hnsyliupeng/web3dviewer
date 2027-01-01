# Cooling tower (induced draft, counterflow)

Onshore mechanical-draft counterflow cooling tower in a row of cells, with a concrete cold-water basin and outlet sump, an FRP-clad casing on a column frame, and louvred air inlets on the long sides. The fan deck has handrails and velocity-recovery fan stacks, with axial fans on right-angle gearboxes driven through a drive shaft by motors outside the stacks, vibration switches and oil-level lines. It also has a hot-water riser and distribution header with a valve per cell, make-up and overflow, and caged ladders with a rest platform. The fans turn when `running`.

- **Standards:** CTI STD-201, CTI ATC-105, ASME B16.5, ISO 14122
- **Model size:** 22.58 × 10.53 × 11.95 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 20 to 24, Class 150
- **P&ID tag:** CT, E
- **Page:** https://decktwin.com/components/cooling-tower

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "cooling-tower",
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
| `cells` | `number` | `2` | 1 to 8 |
| `cellSize` | `number (m)` | `9` | 4 to 18 |
| `deckHeight` | `number (m)` | `10` | 6 to 18 |
| `inletHeight` | `number (m)` | `3.2` | 1.5 to 6 |
| `kw` | `number (kW)` | `110` | 15 to 250 |
| `inletNps` | `number (NPS, in)` | `20` |  |
| `outletNps` | `number (NPS, in)` | `24` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"CT-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Hot water inlet | -11.500, 1.200, 0.000 | -1, 0, 0 | 20" | 150 |
| `outlet` | Cold water outlet | 11.000, 0.555, 0.000 | 1, 0, 0 | 24" | 150 |

## P&ID

A box (or tapering hyperbolic outline for natural draft) with a fan stack on top (propeller in a short cylinder), the hot-water distribution near the top, crossed lines for the fill, air inlets low on the sides and the cold-water basin at the bottom.

tag CT · tag E · ISO 10628-2 / PIP PIC001

The fan on top plus fill and basin distinguish it from an air-cooled exchanger (tube bundle, no water basin). Onshore only.

Cooling tower datasheet (CTI STD-201 / ATC-105) fields and the props they set:

| Field | Prop |
| --- | --- |
| Cells | `cells` |
| Cell size | `cellSize` |
| Fan deck height | `deckHeight` |
| Hot-water inlet height | `inletHeight` |
| Fan motor power | `kw` |
| Inlet size | `inletNps` |
| Outlet size | `outletNps` |
| Tag number | `tag` |

## Typical suppliers

SPX Cooling Tech (Marley) · Hamon · Enexio · EVAPCO · Baltimore Aircoil. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
