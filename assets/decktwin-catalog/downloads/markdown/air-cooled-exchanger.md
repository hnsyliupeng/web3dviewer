# Air-cooled exchanger (fin-fan)

API 661 air-cooled heat exchanger with finned-tube bundles, plug-type or bolted cover-plate box headers, galvanised plenums and fan rings, forced- or induced-draft fans with V-belt drives, vertical TEFC motors, belt guards and vibration switches, and optional top louvres. The column structure has bracing, header walkways with handrails and caged ladders, and inlet and outlet manifolds run across the bays. The fans turn when `running`.

- **Standards:** API 661 / ISO 13706, ASME B16.5, ISO 14122, IEC 60072
- **Model size:** 11.84 × 8.22 × 5.93 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 8 to 10, Class 300
- **P&ID tag:** E, EA, AC
- **Page:** https://decktwin.com/components/air-cooled-exchanger

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "air-cooled-exchanger",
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
| `bays` | `number` | `2` | 1 to 6 |
| `fansPerBay` | `1 \| 2 \| 3` | `2` |  |
| `tubeLength` | `number (m)` | `9.1` | 4 to 15 |
| `bayWidth` | `number (m)` | `3` | 1.5 to 4.5 |
| `rows` | `number` | `6` | 3 to 10 |
| `draft` | `"forced" \| "induced"` | `"forced"` |  |
| `height` | `number (m)` | `4.5` | 3 to 10 |
| `passes` | `1 \| 2` | `2` |  |
| `louvres` | `boolean` | `true` |  |
| `header` | `"plug" \| "cover-plate"` | `"plug"` |  |
| `inletNps` | `number (NPS, in)` | `10` |  |
| `outletNps` | `number (NPS, in)` | `8` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `kw` | `number (kW)` | `30` | 7.5 to 75 |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"E-200"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet manifold | -4.710, 5.712, 3.700 | 0, 0, 1 | 10" | 300 |
| `outlet` | Outlet manifold | -4.710, 3.817, 3.700 | 0, 0, 1 | 8" | 300 |

## P&ID

Rectangle (the finned-tube bundle, often with a zig-zag tube line inside) with a fan below it (forced draft) or above it (induced draft), drawn as a propeller or bow-tie on a shaft to a motor (circle with M); louvres as a row of slanted lines over the bundle.

tag E · tag EA · tag AC · ISO 10628-2 / PIP PIC001; API 661

The fan with its motor distinguishes it from a shell-and-tube exchanger. The number of bays and fans is written beside it (e.g. 2 bays × 2 fans).

API 661 / ISO 13706 air-cooled heat exchanger datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of bays | `bays` |
| Fans per bay | `fansPerBay` |
| Tube length | `tubeLength` |
| Bay width | `bayWidth` |
| Tube rows | `rows` |
| Draft type | `draft` |
| Tube passes | `passes` |
| Louvres | `louvres` |
| Header type | `header` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Flange rating | `rating` |
| Fan motor power | `kw` |
| Tag number | `tag` |

## Typical suppliers

Chart Industries (Hudson Products, Smithco, Air-X-Changers). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
